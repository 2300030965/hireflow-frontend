const { body, param } = require('express-validator');

const createJobValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Job title is required')
    .isLength({ min: 3, max: 150 })
    .withMessage('Job title must be between 3 and 150 characters'),
  body('company')
    .trim()
    .notEmpty()
    .withMessage('Company name is required')
    .isLength({ max: 150 })
    .withMessage('Company name cannot exceed 150 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Job description is required')
    .isLength({ min: 20, max: 5000 })
    .withMessage('Job description must be between 20 and 5000 characters'),
  body('location')
    .trim()
    .notEmpty()
    .withMessage('Location is required'),
  body('workMode')
    .optional()
    .isIn(['onsite', 'remote', 'hybrid'])
    .withMessage('Work mode must be onsite, remote, or hybrid'),
  body('jobType')
    .notEmpty()
    .withMessage('Job type is required')
    .isIn(['full-time', 'part-time', 'internship', 'contract'])
    .withMessage('Job type must be full-time, part-time, internship, or contract'),
  body('salaryOrStipend')
    .trim()
    .notEmpty()
    .withMessage('Salary or stipend is required'),
  body('experience')
    .trim()
    .notEmpty()
    .withMessage('Experience requirement is required'),
  body('applicationDeadline')
    .notEmpty()
    .withMessage('Application deadline is required')
    .isISO8601()
    .withMessage('Application deadline must be a valid date'),
  body('requirements')
    .optional()
    .isArray()
    .withMessage('Requirements must be a list'),
  body('skills')
    .optional()
    .isArray()
    .withMessage('Skills must be a list'),
  body('status')
    .optional()
    .isIn(['open', 'closed', 'draft'])
    .withMessage('Job status must be open, closed, or draft'),
];

const updateJobValidator = [
  param('id').isMongoId().withMessage('Invalid job ID'),
  body('title')
    .optional()
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage('Job title must be between 3 and 150 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 20, max: 5000 })
    .withMessage('Job description must be between 20 and 5000 characters'),
  body('workMode')
    .optional()
    .isIn(['onsite', 'remote', 'hybrid'])
    .withMessage('Invalid work mode'),
  body('jobType')
    .optional()
    .isIn(['full-time', 'part-time', 'internship', 'contract'])
    .withMessage('Invalid job type'),
  body('applicationDeadline')
    .optional()
    .isISO8601()
    .withMessage('Application deadline must be a valid date'),
  body('status')
    .optional()
    .isIn(['open', 'closed', 'draft'])
    .withMessage('Invalid job status'),
];

module.exports = { createJobValidator, updateJobValidator };
