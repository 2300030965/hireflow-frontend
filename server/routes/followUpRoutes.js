const express = require('express');
const { param } = require('express-validator');
const followUpController = require('../controllers/followUpController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { createFollowUpValidator, updateFollowUpValidator } = require('../validators/followUpValidator');

const router = express.Router();

router.use(protect, authorize('recruiter', 'admin'));

router.get('/', followUpController.getFollowUps);
router.post('/', createFollowUpValidator, validateRequest, followUpController.createFollowUp);
router.put('/:id', updateFollowUpValidator, validateRequest, followUpController.updateFollowUp);
router.delete(
  '/:id',
  param('id').isMongoId().withMessage('Invalid follow-up ID'),
  validateRequest,
  followUpController.deleteFollowUp
);

module.exports = router;
