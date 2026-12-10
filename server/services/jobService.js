const Job = require('../models/Job');
const SavedJob = require('../models/SavedJob');
const AppError = require('../utils/AppError');

const createJob = async (recruiterId, jobData) => {
  const job = await Job.create({
    ...jobData,
    recruiterId,
  });
  return job;
};

const getJobs = async (query, requestingUser = null) => {
  const {
    search,
    jobType,
    workMode,
    location,
    skill,
    experience,
    category,
    status,
    recruiterId,
    mine,
    sort = 'newest',
    page = 1,
    limit = 10,
  } = query;

  const filter = {};

  if (mine === 'true' && requestingUser) {
    filter.recruiterId = requestingUser._id;
    if (status && status !== 'all') {
      filter.status = status;
    }
  } else if (recruiterId) {
    filter.recruiterId = recruiterId;
    if (status && status !== 'all') {
      filter.status = status;
    }
  } else if (requestingUser && requestingUser.role === 'admin' && status) {
    if (status !== 'all') filter.status = status;
  } else {
    // Public browsing shows open jobs by default
    filter.status = status && ['open', 'closed'].includes(status) ? status : 'open';
  }

  if (jobType && jobType !== 'all') {
    filter.jobType = jobType;
  }

  if (workMode && workMode !== 'all') {
    filter.workMode = workMode;
  }

  if (location) {
    filter.location = { $regex: location.trim(), $options: 'i' };
  }

  if (skill) {
    filter.skills = { $regex: skill.trim(), $options: 'i' };
  }

  if (experience && experience !== 'all') {
    filter.experience = { $regex: experience.trim(), $options: 'i' };
  }

  if (category && category !== 'all') {
    const catRegex = new RegExp(category.trim(), 'i');
    filter.$and = filter.$and || [];
    filter.$and.push({
      $or: [{ title: catRegex }, { description: catRegex }, { skills: catRegex }],
    });
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [
      { title: regex },
      { company: regex },
      { description: regex },
      { location: regex },
      { skills: regex },
    ];
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 10));
  const skip = (pageNum - 1) * limitNum;

  const sortOption =
    sort === 'oldest'
      ? { createdAt: 1 }
      : sort === 'deadline'
      ? { applicationDeadline: 1 }
      : sort === 'popular'
      ? { applicantsCount: -1, createdAt: -1 }
      : { createdAt: -1 };

  const [jobs, total] = await Promise.all([
    Job.find(filter)
      .populate('recruiterId', 'fullName email profile.companyName profile.designation')
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum),
    Job.countDocuments(filter),
  ]);

  return {
    jobs,
    meta: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum) || 1,
    },
  };
};

const getJobById = async (jobId) => {
  const job = await Job.findById(jobId).populate(
    'recruiterId',
    'fullName email profile.companyName profile.companyWebsite profile.companyDescription profile.designation'
  );
  if (!job) {
    throw new AppError('Job posting not found.', 404);
  }
  return job;
};

const updateJob = async (jobId, requestingUser, updates) => {
  const job = await Job.findById(jobId);
  if (!job) {
    throw new AppError('Job posting not found.', 404);
  }

  if (requestingUser.role !== 'admin' && job.recruiterId.toString() !== requestingUser._id.toString()) {
    throw new AppError('You are not authorized to edit this job posting.', 403);
  }

  const allowedFields = [
    'title',
    'company',
    'description',
    'requirements',
    'skills',
    'location',
    'workMode',
    'jobType',
    'salaryOrStipend',
    'experience',
    'applicationDeadline',
    'status',
  ];

  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      job[field] = updates[field];
    }
  }

  await job.save();
  return job;
};

const deleteJob = async (jobId, requestingUser) => {
  const job = await Job.findById(jobId);
  if (!job) {
    throw new AppError('Job posting not found.', 404);
  }

  if (requestingUser.role !== 'admin' && job.recruiterId.toString() !== requestingUser._id.toString()) {
    throw new AppError('You are not authorized to delete this job posting.', 403);
  }

  await SavedJob.deleteMany({ jobId: job._id });
  await job.deleteOne();
  return { deletedJobId: job._id };
};

module.exports = {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
};
