const Notification = require('../models/Notification');
const Application = require('../models/Application');
const User = require('../models/User');
const AppError = require('../utils/AppError');

const getNotifications = async (userId, query = {}) => {
  const filter = { recipientId: userId };
  if (query.unreadOnly === 'true') {
    filter.isRead = false;
  }

  const [notifications, unreadCount] = await Promise.all([
    Notification.find(filter)
      .populate('senderId', 'fullName role profile.companyName')
      .sort({ createdAt: -1 })
      .limit(50),
    Notification.countDocuments({ recipientId: userId, isRead: false }),
  ]);

  return { notifications, unreadCount };
};

const markAsRead = async (notificationId, userId) => {
  const notification = await Notification.findById(notificationId);
  if (!notification) {
    throw new AppError('Notification not found.', 404);
  }

  if (notification.recipientId.toString() !== userId.toString()) {
    throw new AppError('You are not authorized to update this notification.', 403);
  }

  notification.isRead = true;
  await notification.save();
  return notification;
};

const markAllAsRead = async (userId) => {
  await Notification.updateMany({ recipientId: userId, isRead: false }, { isRead: true });
  return { unreadCount: 0 };
};

const sendCandidateNotification = async (sender, { recipientId, title, message, type }) => {
  const recipient = await User.findById(recipientId);
  if (!recipient) {
    throw new AppError('Recipient user not found.', 404);
  }

  if (sender.role === 'recruiter') {
    const hasRelationship = await Application.exists({
      applicantId: recipientId,
      recruiterId: sender._id,
    });
    if (!hasRelationship) {
      throw new AppError('You can only notify candidates who have applied to your job postings.', 403);
    }
  }

  const notification = await Notification.create({
    recipientId,
    senderId: sender._id,
    title,
    message,
    type: type || 'message',
  });

  return notification;
};

module.exports = {
  getNotifications,
  markAsRead,
  markAllAsRead,
  sendCandidateNotification,
};
