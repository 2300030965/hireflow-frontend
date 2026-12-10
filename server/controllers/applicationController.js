const applicationService = require('../services/applicationService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const applyToJob = asyncHandler(async (req, res) => {
  const application = await applicationService.applyToJob(req.user, req.body);
  return sendSuccess(res, 201, 'Application submitted successfully.', { application });
});

const getMyApplications = asyncHandler(async (req, res) => {
  const { applications, meta } = await applicationService.getMyApplications(req.user._id, req.query);
  return sendSuccess(res, 200, 'Applications retrieved successfully.', { applications }, meta);
});

const getRecruiterApplications = asyncHandler(async (req, res) => {
  const { applications, meta } = await applicationService.getRecruiterApplications(
    req.user._id,
    req.query
  );
  return sendSuccess(res, 200, 'Recruiter applications retrieved successfully.', { applications }, meta);
});

const getApplicationById = asyncHandler(async (req, res) => {
  const application = await applicationService.getApplicationById(req.params.id, req.user);
  return sendSuccess(res, 200, 'Application retrieved successfully.', { application });
});

const updateApplication = asyncHandler(async (req, res) => {
  const application = await applicationService.updateApplication(req.params.id, req.user._id, req.body);
  return sendSuccess(res, 200, 'Application updated successfully.', { application });
});

const updateApplicationStatus = asyncHandler(async (req, res) => {
  const application = await applicationService.updateApplicationStatus(
    req.params.id,
    req.user,
    req.body
  );
  return sendSuccess(res, 200, 'Application status updated successfully.', { application });
});

const withdrawApplication = asyncHandler(async (req, res) => {
  const application = await applicationService.withdrawApplication(req.params.id, req.user);
  return sendSuccess(res, 200, 'Application withdrawn successfully.', { application });
});

module.exports = {
  applyToJob,
  getMyApplications,
  getRecruiterApplications,
  getApplicationById,
  updateApplication,
  updateApplicationStatus,
  withdrawApplication,
};
