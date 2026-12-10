const userService = require('../services/userService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const getProfile = asyncHandler(async (req, res) => {
  const user = await userService.getProfile(req.user._id);
  return sendSuccess(res, 200, 'Profile retrieved successfully.', { user });
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await userService.updateProfile(req.user._id, req.body);
  return sendSuccess(res, 200, 'Profile updated successfully.', { user });
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getAuthorizedUserDetails(req.params.id, req.user);
  return sendSuccess(res, 200, 'User details retrieved.', { user });
});

module.exports = {
  getProfile,
  updateProfile,
  getUserById,
};
