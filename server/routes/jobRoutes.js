const express = require('express');
const { param } = require('express-validator');
const jobController = require('../controllers/jobController');
const { protect, optionalAuth, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { createJobValidator, updateJobValidator } = require('../validators/jobValidator');

const router = express.Router();

router.get('/', optionalAuth, jobController.getJobs);
router.get('/:id', param('id').isMongoId().withMessage('Invalid job ID'), validateRequest, jobController.getJobById);

router.post(
  '/',
  protect,
  authorize('recruiter', 'admin'),
  createJobValidator,
  validateRequest,
  jobController.createJob
);
router.put(
  '/:id',
  protect,
  authorize('recruiter', 'admin'),
  updateJobValidator,
  validateRequest,
  jobController.updateJob
);
router.delete(
  '/:id',
  protect,
  authorize('recruiter', 'admin'),
  param('id').isMongoId().withMessage('Invalid job ID'),
  validateRequest,
  jobController.deleteJob
);

module.exports = router;
