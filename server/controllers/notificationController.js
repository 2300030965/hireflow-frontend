const notificationService = require('../services/notificationService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const getNotifications = asyncHandler(async (req, res) => {
  const data = await notificationService.getNotifications(req.user._id, req.query);
  return sendSuccess(res, 200, 'Notifications retrieved successfully.', data);
});

const markAsRead = asyncHandler(async (req, res) => {
  const notification = await notificationService.markAsRead(req.params.id, req.user._id);
  return sendSuccess(res, 200, 'Notification marked as read.', { notification });
});

const markAllAsRead = asyncHandler(async (req, res) => {
  const result = await notificationService.markAllAsRead(req.user._id);
  return sendSuccess(res, 200, 'All notifications marked as read.', result);
});

const sendNotification = asyncHandler(async (req, res) => {
  const notification = await notificationService.sendCandidateNotification(req.user, req.body);
  return sendSuccess(res, 201, 'Notification sent successfully.', { notification });
});

module.exports = {
  getNotifications,
  markAsRead,
  markAllAsRead,
  sendNotification,
};
