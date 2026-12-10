const express = require('express');
const adminController = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { updateUserStatusValidator, updateAdminJobStatusValidator } = require('../validators/adminValidator');

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/dashboard', adminController.getDashboard);
router.get('/users', adminController.getUsers);
router.patch(
  '/users/:id/status',
  updateUserStatusValidator,
  validateRequest,
  adminController.updateUserStatus
);
router.get('/jobs', adminController.getJobs);
router.patch(
  '/jobs/:id/status',
  updateAdminJobStatusValidator,
  validateRequest,
  adminController.updateJobStatus
);
router.get('/applications', adminController.getApplications);
router.get('/logs', adminController.getLogs);

module.exports = router;
