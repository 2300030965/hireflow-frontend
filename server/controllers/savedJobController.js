const savedJobService = require('../services/savedJobService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const saveJob = asyncHandler(async (req, res) => {
  const savedJob = await savedJobService.saveJob(req.user._id, req.params.jobId);
  return sendSuccess(res, 201, 'Job saved successfully.', { savedJob });
});

const getSavedJobs = asyncHandler(async (req, res) => {
  const savedJobs = await savedJobService.getSavedJobs(req.user._id);
  return sendSuccess(res, 200, 'Saved jobs retrieved successfully.', { savedJobs });
});

const removeSavedJob = asyncHandler(async (req, res) => {
  const result = await savedJobService.removeSavedJob(req.user._id, req.params.jobId);
  return sendSuccess(res, 200, 'Job removed from saved list.', result);
});

module.exports = {
  saveJob,
  getSavedJobs,
  removeSavedJob,
};
