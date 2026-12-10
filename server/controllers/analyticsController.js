const analyticsService = require('../services/analyticsService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const getApplicantAnalytics = asyncHandler(async (req, res) => {
  const analytics = await analyticsService.getApplicantAnalytics(req.user._id);
  return sendSuccess(res, 200, 'Applicant analytics retrieved.', { analytics });
});

const getRecruiterAnalytics = asyncHandler(async (req, res) => {
  const analytics = await analyticsService.getRecruiterAnalytics(req.user._id);
  return sendSuccess(res, 200, 'Recruiter analytics retrieved.', { analytics });
});

const getAdminAnalytics = asyncHandler(async (_req, res) => {
  const analytics = await analyticsService.getAdminAnalytics();
  return sendSuccess(res, 200, 'Admin analytics retrieved.', { analytics });
});

const getPublicAnalytics = asyncHandler(async (_req, res) => {
  const analytics = await analyticsService.getPublicAnalytics();
  return sendSuccess(res, 200, 'Public platform analytics retrieved.', { analytics });
});

module.exports = {
  getPublicAnalytics,
  getApplicantAnalytics,
  getRecruiterAnalytics,
  getAdminAnalytics,
};
