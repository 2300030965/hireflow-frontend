const Application = require('../models/Application');
const SavedJob = require('../models/SavedJob');
const Interview = require('../models/Interview');
const Notification = require('../models/Notification');
const Job = require('../models/Job');
const FollowUp = require('../models/FollowUp');
const User = require('../models/User');

const getApplicantAnalytics = async (applicantId) => {
  const [totalApplications, statusBreakdown, savedJobsCount, upcomingInterviews, unreadNotifications] =
    await Promise.all([
      Application.countDocuments({ applicantId }),
      Application.aggregate([
        { $match: { applicantId } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      SavedJob.countDocuments({ applicantId }),
      Interview.countDocuments({
        applicantId,
        status: { $in: ['scheduled', 'rescheduled'] },
      }),
      Notification.countDocuments({ recipientId: applicantId, isRead: false }),
    ]);

  const byStatus = statusBreakdown.reduce((acc, item) => {
    acc[item._id] = item.count;
    return acc;
  }, {});

  return {
    totalApplications,
    savedJobsCount,
    upcomingInterviews,
    unreadNotifications,
    shortlistedCount: (byStatus.Shortlisted || 0) + (byStatus['Interview Scheduled'] || 0) + (byStatus.Selected || 0),
    byStatus,
  };
};

const getRecruiterAnalytics = async (recruiterId) => {
  const now = new Date();
  const [
    totalJobs,
    openJobs,
    totalApplications,
    statusBreakdown,
    scheduledInterviews,
    pendingFollowUps,
    overdueFollowUps,
    unreadNotifications,
  ] = await Promise.all([
    Job.countDocuments({ recruiterId }),
    Job.countDocuments({ recruiterId, status: 'open' }),
    Application.countDocuments({ recruiterId }),
    Application.aggregate([
      { $match: { recruiterId } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Interview.countDocuments({
      recruiterId,
      status: { $in: ['scheduled', 'rescheduled'] },
    }),
    FollowUp.countDocuments({ recruiterId, completionStatus: 'pending' }),
    FollowUp.countDocuments({ recruiterId, completionStatus: 'pending', dueDate: { $lt: now } }),
    Notification.countDocuments({ recipientId: recruiterId, isRead: false }),
  ]);

  const byStatus = statusBreakdown.reduce((acc, item) => {
    acc[item._id] = item.count;
    return acc;
  }, {});

  return {
    totalJobs,
    openJobs,
    totalApplications,
    scheduledInterviews,
    pendingFollowUps,
    overdueFollowUps,
    unreadNotifications,
    byStatus,
  };
};

const getAdminAnalytics = async () => {
  const [usersByRole, jobsByType, applicationsByStatus, totalUsers, totalJobs, totalApplications, totalInterviews] =
    await Promise.all([
      User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }]),
      Job.aggregate([{ $group: { _id: '$jobType', count: { $sum: 1 } } }]),
      Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      User.countDocuments(),
      Job.countDocuments(),
      Application.countDocuments(),
      Interview.countDocuments(),
    ]);

  return {
    totals: {
      totalUsers,
      totalJobs,
      totalApplications,
      totalInterviews,
    },
    usersByRole: usersByRole.reduce((acc, item) => ({ ...acc, [item._id]: item.count }), {}),
    jobsByType: jobsByType.reduce((acc, item) => ({ ...acc, [item._id]: item.count }), {}),
    applicationsByStatus: applicationsByStatus.reduce((acc, item) => ({ ...acc, [item._id]: item.count }), {}),
  };
};

const getPublicAnalytics = async () => {
  const [openJobs, openInternships, registeredCandidates, totalApplications] = await Promise.all([
    Job.countDocuments({ status: 'open' }),
    Job.countDocuments({ status: 'open', jobType: 'internship' }),
    User.countDocuments({ role: 'applicant', accountStatus: 'active' }),
    Application.countDocuments({ status: { $ne: 'Withdrawn' } }),
  ]);

  return {
    openJobs,
    openInternships,
    registeredCandidates,
    totalApplications,
  };
};

module.exports = {
  getPublicAnalytics,
  getApplicantAnalytics,
  getRecruiterAnalytics,
  getAdminAnalytics,
};
