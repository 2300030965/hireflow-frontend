const { body, param } = require('express-validator');
const Application = require('../models/Application');

const createApplicationValidator = [
  body('jobId')
    .notEmpty()
    .withMessage('Job ID is required')
    .isMongoId()
    .withMessage('Invalid job ID'),
  body('resumeInfo.resumeUrl')
    .trim()
    .notEmpty()
    .withMessage('Resume URL is required')
    .isLength({ max: 500 })
    .withMessage('Resume URL cannot exceed 500 characters'),
  body('resumeInfo.resumeName')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 150 })
    .withMessage('Resume name cannot exceed 150 characters'),
  body('resumeInfo.portfolioUrl')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage('Portfolio URL cannot exceed 500 characters'),
  body('coverLetter')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 3000 })
    .withMessage('Cover letter cannot exceed 3000 characters'),
];

const updateApplicationValidator = [
  param('id').isMongoId().withMessage('Invalid application ID'),
  body('resumeInfo.resumeUrl')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Resume URL cannot be empty')
    .isLength({ max: 500 })
    .withMessage('Resume URL cannot exceed 500 characters'),
  body('coverLetter')
    .optional()
    .trim()
    .isLength({ max: 3000 })
    .withMessage('Cover letter cannot exceed 3000 characters'),
];

const updateStatusValidator = [
  param('id').isMongoId().withMessage('Invalid application ID'),
  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(Application.STATUSES)
    .withMessage(`Status must be one of: ${Application.STATUSES.join(', ')}`),
  body('recruiterNotes')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Recruiter notes cannot exceed 2000 characters'),
];

module.exports = {
  createApplicationValidator,
  updateApplicationValidator,
  updateStatusValidator,
};
