const jobService = require('../services/jobService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const createJob = asyncHandler(async (req, res) => {
  const job = await jobService.createJob(req.user._id, req.body);
  return sendSuccess(res, 201, 'Job posting created successfully.', { job });
});

const getJobs = asyncHandler(async (req, res) => {
  const { jobs, meta } = await jobService.getJobs(req.query, req.user || null);
  return sendSuccess(res, 200, 'Jobs retrieved successfully.', { jobs }, meta);
});

const getJobById = asyncHandler(async (req, res) => {
  const job = await jobService.getJobById(req.params.id);
  return sendSuccess(res, 200, 'Job details retrieved successfully.', { job });
});

const updateJob = asyncHandler(async (req, res) => {
  const job = await jobService.updateJob(req.params.id, req.user, req.body);
  return sendSuccess(res, 200, 'Job posting updated successfully.', { job });
});

const deleteJob = asyncHandler(async (req, res) => {
  const result = await jobService.deleteJob(req.params.id, req.user);
  return sendSuccess(res, 200, 'Job posting deleted successfully.', result);
});

module.exports = {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
};
