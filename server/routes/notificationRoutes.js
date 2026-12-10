const express = require('express');
const { param } = require('express-validator');
const notificationController = require('../controllers/notificationController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { sendNotificationValidator } = require('../validators/userValidator');

const router = express.Router();

router.use(protect);

router.get('/', notificationController.getNotifications);
router.patch('/read-all', notificationController.markAllAsRead);
router.patch(
  '/:id/read',
  param('id').isMongoId().withMessage('Invalid notification ID'),
  validateRequest,
  notificationController.markAsRead
);
router.post(
  '/',
  authorize('recruiter', 'admin'),
  sendNotificationValidator,
  validateRequest,
  notificationController.sendNotification
);

module.exports = router;
