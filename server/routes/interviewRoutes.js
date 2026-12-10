const express = require('express');
const { param } = require('express-validator');
const interviewController = require('../controllers/interviewController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { createInterviewValidator, updateInterviewValidator } = require('../validators/interviewValidator');

const router = express.Router();

router.use(protect);

router.get('/', interviewController.getInterviews);
router.post(
  '/',
  authorize('recruiter', 'admin'),
  createInterviewValidator,
  validateRequest,
  interviewController.scheduleInterview
);
router.put(
  '/:id',
  authorize('recruiter', 'admin'),
  updateInterviewValidator,
  validateRequest,
  interviewController.updateInterview
);
router.delete(
  '/:id',
  authorize('recruiter', 'admin'),
  param('id').isMongoId().withMessage('Invalid interview ID'),
  validateRequest,
  interviewController.cancelInterview
);

module.exports = router;
