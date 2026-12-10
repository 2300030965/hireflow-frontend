const Interview = require('../models/Interview');
const Application = require('../models/Application');
const Notification = require('../models/Notification');
const AppError = require('../utils/AppError');

const scheduleInterview = async (recruiter, payload) => {
  const { applicationId, interviewDate, interviewTime, interviewMode, meetingDetails, notes } = payload;

  const application = await Application.findById(applicationId).populate('jobId', 'title company');
  if (!application) {
    throw new AppError('Application not found.', 404);
  }

  if (recruiter.role !== 'admin' && application.recruiterId.toString() !== recruiter._id.toString()) {
    throw new AppError('You are not authorized to schedule an interview for this application.', 403);
  }

  if (application.status === 'Withdrawn' || application.status === 'Rejected') {
    throw new AppError(`Cannot schedule an interview for a "${application.status}" application.`, 400);
  }

  const interview = await Interview.create({
    applicationId: application._id,
    jobId: application.jobId._id,
    applicantId: application.applicantId,
    recruiterId: application.recruiterId,
    interviewDate,
    interviewTime,
    interviewMode,
    meetingDetails,
    notes: notes || '',
    status: 'scheduled',
  });

  if (!['Selected', 'Interview Scheduled'].includes(application.status)) {
    application.status = 'Interview Scheduled';
    application.statusHistory.push({
      status: 'Interview Scheduled',
      changedBy: recruiter._id,
      note: `Interview scheduled for ${new Date(interviewDate).toISOString().slice(0, 10)} at ${interviewTime}`,
    });
    await application.save();
  }

  await Notification.create({
    recipientId: application.applicantId,
    senderId: recruiter._id,
    title: 'Interview Scheduled',
    message: `Your ${interviewMode} interview for "${application.jobId.title}" is scheduled on ${new Date(
      interviewDate
    ).toLocaleDateString()} at ${interviewTime}. Details: ${meetingDetails}`,
    type: 'interview',
    relatedId: interview._id,
  });

  return interview.populate([
    { path: 'jobId', select: 'title company location' },
    { path: 'applicantId', select: 'fullName email phone' },
    { path: 'recruiterId', select: 'fullName email profile.companyName' },
    { path: 'applicationId', select: 'status' },
  ]);
};

const getInterviews = async (user, query) => {
  const filter = {};
  if (user.role === 'applicant') {
    filter.applicantId = user._id;
  } else if (user.role === 'recruiter') {
    filter.recruiterId = user._id;
  }

  if (query.status && query.status !== 'all') {
    filter.status = query.status;
  }

  const interviews = await Interview.find(filter)
    .populate('jobId', 'title company location jobType')
    .populate('applicantId', 'fullName email phone profile.headline')
    .populate('recruiterId', 'fullName email profile.companyName')
    .populate('applicationId', 'status')
    .sort({ interviewDate: 1 });

  return interviews;
};

const updateInterview = async (interviewId, requestingUser, updates) => {
  const interview = await Interview.findById(interviewId).populate('jobId', 'title');
  if (!interview) {
    throw new AppError('Interview not found.', 404);
  }

  if (
    requestingUser.role !== 'admin' &&
    interview.recruiterId.toString() !== requestingUser._id.toString()
  ) {
    throw new AppError('You are not authorized to update this interview.', 403);
  }

  const allowedFields = ['interviewDate', 'interviewTime', 'interviewMode', 'meetingDetails', 'notes', 'status'];
  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      interview[field] = updates[field];
    }
  }

  await interview.save();

  await Notification.create({
    recipientId: interview.applicantId,
    senderId: requestingUser._id,
    title: `Interview ${interview.status === 'cancelled' ? 'Cancelled' : 'Updated'}`,
    message: `Your interview for "${interview.jobId?.title || 'a job'}" has been marked "${interview.status}" (${new Date(
      interview.interviewDate
    ).toLocaleDateString()} at ${interview.interviewTime}).`,
    type: 'interview',
    relatedId: interview._id,
  });

  return interview.populate([
    { path: 'jobId', select: 'title company location' },
    { path: 'applicantId', select: 'fullName email phone' },
    { path: 'recruiterId', select: 'fullName email profile.companyName' },
  ]);
};

const cancelOrDeleteInterview = async (interviewId, requestingUser) => {
  const interview = await Interview.findById(interviewId).populate('jobId', 'title');
  if (!interview) {
    throw new AppError('Interview not found.', 404);
  }

  if (
    requestingUser.role !== 'admin' &&
    interview.recruiterId.toString() !== requestingUser._id.toString()
  ) {
    throw new AppError('You are not authorized to cancel this interview.', 403);
  }

  interview.status = 'cancelled';
  await interview.save();

  await Notification.create({
    recipientId: interview.applicantId,
    senderId: requestingUser._id,
    title: 'Interview Cancelled',
    message: `The interview for "${interview.jobId?.title || 'a job'}" scheduled on ${new Date(
      interview.interviewDate
    ).toLocaleDateString()} has been cancelled.`,
    type: 'interview',
    relatedId: interview._id,
  });

  return interview;
};

module.exports = {
  scheduleInterview,
  getInterviews,
  updateInterview,
  cancelOrDeleteInterview,
};
