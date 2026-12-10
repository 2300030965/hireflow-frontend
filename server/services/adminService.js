const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Interview = require('../models/Interview');
const AdminLog = require('../models/AdminLog');
const AppError = require('../utils/AppError');

const getDashboardData = async () => {
  const [
    totalUsers,
    totalApplicants,
    totalRecruiters,
    activeUsers,
    totalJobs,
    openJobs,
    totalApplications,
    totalInterviews,
    recentLogs,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: 'applicant' }),
    User.countDocuments({ role: 'recruiter' }),
    User.countDocuments({ accountStatus: 'active' }),
    Job.countDocuments(),
    Job.countDocuments({ status: 'open' }),
    Application.countDocuments(),
    Interview.countDocuments(),
    AdminLog.find().populate('adminId', 'fullName email').sort({ createdAt: -1 }).limit(10),
  ]);

  return {
    stats: {
      totalUsers,
      totalApplicants,
      totalRecruiters,
      activeUsers,
      inactiveUsers: totalUsers - activeUsers,
      totalJobs,
      openJobs,
      totalApplications,
      totalInterviews,
    },
    recentLogs,
  };
};

const getUsers = async (query) => {
  const { role, status, search, page = 1, limit = 15 } = query;
  const filter = {};

  if (role && role !== 'all') filter.role = role;
  if (status && status !== 'all') filter.accountStatus = status;
  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [{ fullName: regex }, { email: regex }, { 'profile.companyName': regex }];
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 15));

  const [users, total] = await Promise.all([
    User.find(filter)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    User.countDocuments(filter),
  ]);

  return {
    users,
    meta: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum) || 1,
    },
  };
};

const updateUserStatus = async (adminUser, targetUserId, accountStatus) => {
  if (adminUser._id.toString() === targetUserId) {
    throw new AppError('Administrators cannot deactivate or suspend their own account.', 400);
  }

  const targetUser = await User.findById(targetUserId);
  if (!targetUser) {
    throw new AppError('Target user not found.', 404);
  }

  const previousStatus = targetUser.accountStatus;
  targetUser.accountStatus = accountStatus;
  await targetUser.save();

  await AdminLog.create({
    adminId: adminUser._id,
    action: 'USER_STATUS_UPDATED',
    targetType: 'User',
    targetId: targetUser._id,
    description: `Changed ${targetUser.email} (${targetUser.role}) status from "${previousStatus}" to "${accountStatus}"`,
    metadata: { previousStatus, newStatus: accountStatus },
  });

  return targetUser;
};

const getAllJobs = async (query) => {
  const { status, jobType, search, page = 1, limit = 15 } = query;
  const filter = {};
  if (status && status !== 'all') filter.status = status;
  if (jobType && jobType !== 'all') filter.jobType = jobType;
  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [{ title: regex }, { company: regex }, { location: regex }];
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 15));

  const [jobs, total] = await Promise.all([
    Job.find(filter)
      .populate('recruiterId', 'fullName email profile.companyName')
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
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

const updateJobStatusByAdmin = async (adminUser, jobId, status) => {
  const job = await Job.findById(jobId);
  if (!job) {
    throw new AppError('Job not found.', 404);
  }

  const previousStatus = job.status;
  job.status = status;
  await job.save();

  await AdminLog.create({
    adminId: adminUser._id,
    action: 'JOB_STATUS_UPDATED',
    targetType: 'Job',
    targetId: job._id,
    description: `Updated job "${job.title}" status from "${previousStatus}" to "${status}"`,
    metadata: { previousStatus, newStatus: status },
  });

  return job;
};

const getAllApplications = async (query) => {
  const { status, page = 1, limit = 15 } = query;
  const filter = {};
  if (status && status !== 'all') filter.status = status;

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 15));

  const [applications, total] = await Promise.all([
    Application.find(filter)
      .populate('applicantId', 'fullName email')
      .populate('jobId', 'title company jobType')
      .populate('recruiterId', 'fullName email')
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Application.countDocuments(filter),
  ]);

  return {
    applications,
    meta: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum) || 1,
    },
  };
};

const getAdminLogs = async (query) => {
  const { action, page = 1, limit = 20 } = query;
  const filter = {};
  if (action && action !== 'all') filter.action = action;

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));

  const [logs, total] = await Promise.all([
    AdminLog.find(filter)
      .populate('adminId', 'fullName email')
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    AdminLog.countDocuments(filter),
  ]);

  return {
    logs,
    meta: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum) || 1,
    },
  };
};

module.exports = {
  getDashboardData,
  getUsers,
  updateUserStatus,
  getAllJobs,
  updateJobStatusByAdmin,
  getAllApplications,
  getAdminLogs,
};
