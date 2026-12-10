const express = require('express');
const { param } = require('express-validator');
const userController = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { updateProfileValidator } = require('../validators/userValidator');

const router = express.Router();

router.use(protect);

router.get('/profile', userController.getProfile);
router.put('/profile', updateProfileValidator, validateRequest, userController.updateProfile);
router.get('/:id', param('id').isMongoId().withMessage('Invalid user ID'), validateRequest, userController.getUserById);

module.exports = router;
