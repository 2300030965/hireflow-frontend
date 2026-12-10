const adminService = require('../services/adminService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const getDashboard = asyncHandler(async (_req, res) => {
  const data = await adminService.getDashboardData();
  return sendSuccess(res, 200, 'Admin dashboard data retrieved.', data);
});

const getUsers = asyncHandler(async (req, res) => {
  const { users, meta } = await adminService.getUsers(req.query);
  return sendSuccess(res, 200, 'Users retrieved successfully.', { users }, meta);
});

const updateUserStatus = asyncHandler(async (req, res) => {
  const user = await adminService.updateUserStatus(req.user, req.params.id, req.body.accountStatus);
  return sendSuccess(res, 200, 'User account status updated.', { user });
});

const getJobs = asyncHandler(async (req, res) => {
  const { jobs, meta } = await adminService.getAllJobs(req.query);
  return sendSuccess(res, 200, 'All jobs retrieved successfully.', { jobs }, meta);
});

const updateJobStatus = asyncHandler(async (req, res) => {
  const job = await adminService.updateJobStatusByAdmin(req.user, req.params.id, req.body.status);
  return sendSuccess(res, 200, 'Job status updated by administrator.', { job });
});

const getApplications = asyncHandler(async (req, res) => {
  const { applications, meta } = await adminService.getAllApplications(req.query);
  return sendSuccess(res, 200, 'All applications retrieved successfully.', { applications }, meta);
});

const getLogs = asyncHandler(async (req, res) => {
  const { logs, meta } = await adminService.getAdminLogs(req.query);
  return sendSuccess(res, 200, 'Admin logs retrieved successfully.', { logs }, meta);
});

module.exports = {
  getDashboard,
  getUsers,
  updateUserStatus,
  getJobs,
  updateJobStatus,
  getApplications,
  getLogs,
};
