const express = require('express');
const { param } = require('express-validator');
const savedJobController = require('../controllers/savedJobController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');

const router = express.Router();

router.use(protect, authorize('applicant'));

router.get('/', savedJobController.getSavedJobs);
router.post(
  '/:jobId',
  param('jobId').isMongoId().withMessage('Invalid job ID'),
  validateRequest,
  savedJobController.saveJob
);
router.delete(
  '/:jobId',
  param('jobId').isMongoId().withMessage('Invalid job ID'),
  validateRequest,
  savedJobController.removeSavedJob
);

module.exports = router;
