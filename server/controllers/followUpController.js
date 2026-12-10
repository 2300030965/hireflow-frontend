const followUpService = require('../services/followUpService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const createFollowUp = asyncHandler(async (req, res) => {
  const followUp = await followUpService.createFollowUp(req.user, req.body);
  return sendSuccess(res, 201, 'Follow-up task created successfully.', { followUp });
});

const getFollowUps = asyncHandler(async (req, res) => {
  const followUps = await followUpService.getFollowUps(req.user, req.query);
  return sendSuccess(res, 200, 'Follow-up tasks retrieved successfully.', { followUps });
});

const updateFollowUp = asyncHandler(async (req, res) => {
  const followUp = await followUpService.updateFollowUp(req.params.id, req.user, req.body);
  return sendSuccess(res, 200, 'Follow-up task updated successfully.', { followUp });
});

const deleteFollowUp = asyncHandler(async (req, res) => {
  const result = await followUpService.deleteFollowUp(req.params.id, req.user);
  return sendSuccess(res, 200, 'Follow-up task deleted successfully.', result);
});

module.exports = {
  createFollowUp,
  getFollowUps,
  updateFollowUp,
  deleteFollowUp,
};
