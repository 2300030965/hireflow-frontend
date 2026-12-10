const interviewService = require('../services/interviewService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const scheduleInterview = asyncHandler(async (req, res) => {
  const interview = await interviewService.scheduleInterview(req.user, req.body);
  return sendSuccess(res, 201, 'Interview scheduled successfully.', { interview });
});

const getInterviews = asyncHandler(async (req, res) => {
  const interviews = await interviewService.getInterviews(req.user, req.query);
  return sendSuccess(res, 200, 'Interviews retrieved successfully.', { interviews });
});

const updateInterview = asyncHandler(async (req, res) => {
  const interview = await interviewService.updateInterview(req.params.id, req.user, req.body);
  return sendSuccess(res, 200, 'Interview updated successfully.', { interview });
});

const cancelInterview = asyncHandler(async (req, res) => {
  const interview = await interviewService.cancelOrDeleteInterview(req.params.id, req.user);
  return sendSuccess(res, 200, 'Interview cancelled successfully.', { interview });
});

module.exports = {
  scheduleInterview,
  getInterviews,
  updateInterview,
  cancelInterview,
};
