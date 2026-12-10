const { body, param } = require('express-validator');

const createFollowUpValidator = [
  body('applicationId')
    .notEmpty()
    .withMessage('Application ID is required')
    .isMongoId()
    .withMessage('Invalid application ID'),
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Follow-up title is required')
    .isLength({ max: 180 })
    .withMessage('Title cannot exceed 180 characters'),
  body('description')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 1500 })
    .withMessage('Description cannot exceed 1500 characters'),
  body('dueDate')
    .notEmpty()
    .withMessage('Due date is required')
    .isISO8601()
    .withMessage('Due date must be a valid date'),
  body('reminderStatus')
    .optional()
    .isIn(['none', 'pending', 'sent'])
    .withMessage('Invalid reminder status'),
];

const updateFollowUpValidator = [
  param('id').isMongoId().withMessage('Invalid follow-up ID'),
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ max: 180 }),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid date'),
  body('completionStatus')
    .optional()
    .isIn(['pending', 'completed'])
    .withMessage('Completion status must be pending or completed'),
  body('reminderStatus')
    .optional()
    .isIn(['none', 'pending', 'sent'])
    .withMessage('Invalid reminder status'),
];

module.exports = { createFollowUpValidator, updateFollowUpValidator };
