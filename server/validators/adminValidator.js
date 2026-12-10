const { body, param } = require('express-validator');

const updateUserStatusValidator = [
  param('id').isMongoId().withMessage('Invalid user ID'),
  body('accountStatus')
    .notEmpty()
    .withMessage('Account status is required')
    .isIn(['active', 'inactive', 'suspended'])
    .withMessage('Account status must be active, inactive, or suspended'),
];

const updateAdminJobStatusValidator = [
  param('id').isMongoId().withMessage('Invalid job ID'),
  body('status')
    .notEmpty()
    .withMessage('Job status is required')
    .isIn(['open', 'closed', 'draft'])
    .withMessage('Job status must be open, closed, or draft'),
];

module.exports = { updateUserStatusValidator, updateAdminJobStatusValidator };
