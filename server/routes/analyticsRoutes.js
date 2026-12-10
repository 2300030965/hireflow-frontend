const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/public', analyticsController.getPublicAnalytics);

router.use(protect);

router.get('/applicant', authorize('applicant'), analyticsController.getApplicantAnalytics);
router.get('/recruiter', authorize('recruiter', 'admin'), analyticsController.getRecruiterAnalytics);
router.get('/admin', authorize('admin'), analyticsController.getAdminAnalytics);

module.exports = router;
