const { body } = require('express-validator');

const updateProfileValidator = [
  body('fullName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters'),
  body('phone')
    .optional()
    .trim()
    .isLength({ max: 30 })
    .withMessage('Phone number cannot exceed 30 characters'),
  body('profile.headline')
    .optional()
    .trim()
    .isLength({ max: 160 })
    .withMessage('Headline cannot exceed 160 characters'),
  body('profile.bio')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Bio cannot exceed 2000 characters'),
  body('profile.skills')
    .optional()
    .isArray()
    .withMessage('Skills must be an array of strings'),
  body('profile.experienceYears')
    .optional()
    .isFloat({ min: 0, max: 60 })
    .withMessage('Experience years must be between 0 and 60'),
];

const sendNotificationValidator = [
  body('recipientId')
    .notEmpty()
    .withMessage('Recipient ID is required')
    .isMongoId()
    .withMessage('Invalid recipient ID'),
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Notification title is required')
    .isLength({ max: 160 }),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Notification message is required')
    .isLength({ max: 1000 }),
  body('type')
    .optional()
    .isIn(['application', 'status_update', 'interview', 'followup', 'system', 'message'])
    .withMessage('Invalid notification type'),
];

module.exports = { updateProfileValidator, sendNotificationValidator };
