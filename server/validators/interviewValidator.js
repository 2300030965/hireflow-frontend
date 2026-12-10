const { body, param } = require('express-validator');

const createInterviewValidator = [
  body('applicationId')
    .notEmpty()
    .withMessage('Application ID is required')
    .isMongoId()
    .withMessage('Invalid application ID'),
  body('interviewDate')
    .notEmpty()
    .withMessage('Interview date is required')
    .isISO8601()
    .withMessage('Interview date must be a valid date'),
  body('interviewTime')
    .trim()
    .notEmpty()
    .withMessage('Interview time is required')
    .isLength({ max: 40 })
    .withMessage('Interview time cannot exceed 40 characters'),
  body('interviewMode')
    .notEmpty()
    .withMessage('Interview mode is required')
    .isIn(['video', 'phone', 'in-person'])
    .withMessage('Interview mode must be video, phone, or in-person'),
  body('meetingDetails')
    .trim()
    .notEmpty()
    .withMessage('Meeting link or location details are required')
    .isLength({ max: 500 })
    .withMessage('Meeting details cannot exceed 500 characters'),
  body('notes')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Notes cannot exceed 1000 characters'),
];

const updateInterviewValidator = [
  param('id').isMongoId().withMessage('Invalid interview ID'),
  body('interviewDate')
    .optional()
    .isISO8601()
    .withMessage('Interview date must be a valid date'),
  body('interviewMode')
    .optional()
    .isIn(['video', 'phone', 'in-person'])
    .withMessage('Interview mode must be video, phone, or in-person'),
  body('status')
    .optional()
    .isIn(['scheduled', 'completed', 'cancelled', 'rescheduled'])
    .withMessage('Invalid interview status'),
];

module.exports = { createInterviewValidator, updateInterviewValidator };
