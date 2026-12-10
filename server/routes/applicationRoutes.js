const express = require('express');
const { param } = require('express-validator');
const applicationController = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const {
  createApplicationValidator,
  updateApplicationValidator,
  updateStatusValidator,
} = require('../validators/applicationValidator');

const router = express.Router();

router.use(protect);

router.post(
  '/',
  authorize('applicant'),
  createApplicationValidator,
  validateRequest,
  applicationController.applyToJob
);
router.get('/my', authorize('applicant'), applicationController.getMyApplications);
router.get('/recruiter', authorize('recruiter', 'admin'), applicationController.getRecruiterApplications);

router.get(
  '/:id',
  param('id').isMongoId().withMessage('Invalid application ID'),
  validateRequest,
  applicationController.getApplicationById
);
router.put(
  '/:id',
  authorize('applicant'),
  updateApplicationValidator,
  validateRequest,
  applicationController.updateApplication
);
router.patch(
  '/:id/status',
  authorize('recruiter', 'admin'),
  updateStatusValidator,
  validateRequest,
  applicationController.updateApplicationStatus
);
router.delete(
  '/:id',
  authorize('applicant', 'admin'),
  param('id').isMongoId().withMessage('Invalid application ID'),
  validateRequest,
  applicationController.withdrawApplication
);

module.exports = router;
