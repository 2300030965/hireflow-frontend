const Application = require('../models/Application');
const Job = require('../models/Job');
const Notification = require('../models/Notification');
const AppError = require('../utils/AppError');

const applyToJob = async (applicant, { jobId, resumeInfo, coverLetter }) => {
  const job = await Job.findById(jobId);
  if (!job) {
    throw new AppError('Job posting not found.', 404);
  }

  if (job.status !== 'open') {
    throw new AppError('This job posting is no longer accepting applications.', 400);
  }

  if (job.applicationDeadline && new Date(job.applicationDeadline) < new Date()) {
    throw new AppError('The application deadline for this job has passed.', 400);
  }

  const existingApplication = await Application.findOne({
    applicantId: applicant._id,
    jobId: job._id,
  });

  if (existingApplication) {
    throw new AppError('You have already applied for this job.', 409);
  }

  const application = await Application.create({
    applicantId: applicant._id,
    jobId: job._id,
    recruiterId: job.recruiterId,
    resumeInfo,
    coverLetter: coverLetter || '',
    status: 'Submitted',
    statusHistory: [
      {
        status: 'Submitted',
        changedBy: applicant._id,
        note: 'Application submitted by applicant',
      },
    ],
  });

  await Job.findByIdAndUpdate(job._id, { $inc: { applicantsCount: 1 } });

  await Notification.create({
    recipientId: job.recruiterId,
    senderId: applicant._id,
    title: 'New Application Received',
    message: `${applicant.fullName} applied for "${job.title}" at ${job.company}.`,
    type: 'application',
    relatedId: application._id,
  });

  return application.populate([
    { path: 'jobId', select: 'title company location jobType salaryOrStipend status' },
    { path: 'applicantId', select: 'fullName email phone profile' },
  ]);
};

const getMyApplications = async (applicantId, query) => {
  const { status, search, page = 1, limit = 10 } = query;
  const filter = { applicantId };
  if (status && status !== 'all') {
    filter.status = status;
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 10));

  let applications = await Application.find(filter)
    .populate('jobId', 'title company location jobType workMode salaryOrStipend applicationDeadline status')
    .populate('recruiterId', 'fullName email profile.companyName')
    .sort({ createdAt: -1 });

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    applications = applications.filter(
      (app) =>
        app.jobId?.title?.toLowerCase().includes(q) ||
        app.jobId?.company?.toLowerCase().includes(q) ||
        app.jobId?.location?.toLowerCase().includes(q)
    );
  }

  const total = applications.length;
  const paginated = applications.slice((pageNum - 1) * limitNum, pageNum * limitNum);

  return {
    applications: paginated,
    meta: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum) || 1,
    },
  };
};

const getRecruiterApplications = async (recruiterId, query) => {
  const { jobId, status, search, skill, page = 1, limit = 10 } = query;
  const filter = { recruiterId };

  if (jobId && jobId !== 'all') {
    filter.jobId = jobId;
  }
  if (status && status !== 'all') {
    filter.status = status;
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 10));

  let applications = await Application.find(filter)
    .populate('jobId', 'title company location jobType status')
    .populate('applicantId', 'fullName email phone profile')
    .sort({ createdAt: -1 });

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    applications = applications.filter(
      (app) =>
        app.applicantId?.fullName?.toLowerCase().includes(q) ||
        app.applicantId?.email?.toLowerCase().includes(q) ||
        app.applicantId?.profile?.headline?.toLowerCase().includes(q) ||
        app.jobId?.title?.toLowerCase().includes(q) ||
        app.applicantId?.profile?.skills?.some((s) => s.toLowerCase().includes(q))
    );
  }

  if (skill && skill.trim()) {
    const sk = skill.trim().toLowerCase();
    applications = applications.filter((app) =>
      app.applicantId?.profile?.skills?.some((s) => s.toLowerCase().includes(sk))
    );
  }

  const total = applications.length;
  const paginated = applications.slice((pageNum - 1) * limitNum, pageNum * limitNum);

  return {
    applications: paginated,
    meta: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum) || 1,
    },
  };
};

const getApplicationById = async (applicationId, requestingUser) => {
  const application = await Application.findById(applicationId)
    .populate('jobId')
    .populate('applicantId', 'fullName email phone profile')
    .populate('recruiterId', 'fullName email profile.companyName');

  if (!application) {
    throw new AppError('Application not found.', 404);
  }

  const isApplicant = application.applicantId?._id?.toString() === requestingUser._id.toString();
  const isRecruiter = application.recruiterId?._id?.toString() === requestingUser._id.toString();

  if (requestingUser.role !== 'admin' && !isApplicant && !isRecruiter) {
    throw new AppError('You are not authorized to view this application.', 403);
  }

  return application;
};

const updateApplication = async (applicationId, applicantId, updates) => {
  const application = await Application.findById(applicationId);
  if (!application) {
    throw new AppError('Application not found.', 404);
  }

  if (application.applicantId.toString() !== applicantId.toString()) {
    throw new AppError('You are not authorized to modify this application.', 403);
  }

  if (!['Submitted', 'Under Review'].includes(application.status)) {
    throw new AppError(
      `Application cannot be edited once it has reached "${application.status}" status.`,
      400
    );
  }

  if (updates.resumeInfo) {
    application.resumeInfo = {
      ...application.resumeInfo.toObject(),
      ...updates.resumeInfo,
    };
  }
  if (updates.coverLetter !== undefined) {
    application.coverLetter = updates.coverLetter;
  }

  await application.save();
  return application.populate([
    { path: 'jobId', select: 'title company location jobType salaryOrStipend status' },
    { path: 'applicantId', select: 'fullName email phone profile' },
  ]);
};

const updateApplicationStatus = async (applicationId, requestingUser, { status, recruiterNotes }) => {
  const application = await Application.findById(applicationId).populate('jobId', 'title company');
  if (!application) {
    throw new AppError('Application not found.', 404);
  }

  const isRecruiterOwner = application.recruiterId.toString() === requestingUser._id.toString();
  if (requestingUser.role !== 'admin' && !isRecruiterOwner) {
    throw new AppError('You are not authorized to update this application status.', 403);
  }

  if (application.status === 'Withdrawn') {
    throw new AppError('Cannot update an application that was withdrawn by the applicant.', 400);
  }

  application.status = status;
  if (recruiterNotes !== undefined) {
    application.recruiterNotes = recruiterNotes;
  }

  application.statusHistory.push({
    status,
    changedBy: requestingUser._id,
    note: recruiterNotes || `Status updated to ${status}`,
  });

  await application.save();

  await Notification.create({
    recipientId: application.applicantId,
    senderId: requestingUser._id,
    title: 'Application Status Updated',
    message: `Your application for "${application.jobId?.title || 'a job'}" is now "${status}".`,
    type: 'status_update',
    relatedId: application._id,
  });

  return application.populate('applicantId', 'fullName email phone profile');
};

const withdrawApplication = async (applicationId, applicant) => {
  const application = await Application.findById(applicationId).populate('jobId', 'title');
  if (!application) {
    throw new AppError('Application not found.', 404);
  }

  if (
    applicant.role !== 'admin' &&
    application.applicantId.toString() !== applicant._id.toString()
  ) {
    throw new AppError('You are not authorized to withdraw this application.', 403);
  }

  if (application.status === 'Withdrawn') {
    throw new AppError('This application is already withdrawn.', 400);
  }

  application.status = 'Withdrawn';
  application.statusHistory.push({
    status: 'Withdrawn',
    changedBy: applicant._id,
    note: 'Withdrawn by applicant',
  });

  await application.save();

  await Notification.create({
    recipientId: application.recruiterId,
    senderId: applicant._id,
    title: 'Application Withdrawn',
    message: `${applicant.fullName} withdrew their application for "${application.jobId?.title || 'a job'}".`,
    type: 'application',
    relatedId: application._id,
  });

  return application;
};

module.exports = {
  applyToJob,
  getMyApplications,
  getRecruiterApplications,
  getApplicationById,
  updateApplication,
  updateApplicationStatus,
  withdrawApplication,
};
