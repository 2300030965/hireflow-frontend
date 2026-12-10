const authService = require('../services/authService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const register = asyncHandler(async (req, res) => {
  const result = await authService.registerUser(req.body);
  return sendSuccess(res, 201, 'Registration successful.', result);
});

const login = asyncHandler(async (req, res) => {
  const result = await authService.loginUser(req.body);
  return sendSuccess(res, 200, 'Login successful.', result);
});

const logout = asyncHandler(async (_req, res) => {
  return sendSuccess(res, 200, 'Logged out successfully.', null);
});

const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user._id);
  return sendSuccess(res, 200, 'Authenticated user retrieved.', { user });
});

const forgotPassword = asyncHandler(async (req, res) => {
  const result = await authService.createPasswordReset(req.body.email);
  return sendSuccess(res, 200, result.message, { resetToken: result.resetToken });
});

const resetPassword = asyncHandler(async (req, res) => {
  const result = await authService.resetPassword(req.body);
  return sendSuccess(res, 200, result.message, null);
});

module.exports = {
  register,
  login,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
};
