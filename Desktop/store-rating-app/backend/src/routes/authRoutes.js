const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { register, login, updatePassword } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');

router.post('/register', [
  body('name').isLength({ min: 20, max: 60 }).withMessage('Name must be 20-60 characters'),
  body('email').isEmail().withMessage('Invalid email'),
  body('password')
    .isLength({ min: 8, max: 16 })
    .matches(/[A-Z]/).withMessage('Password must have uppercase letter')
    .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('Password must have special character'),
  body('address').optional().isLength({ max: 400 }).withMessage('Address max 400 characters')
], register);

router.post('/login', [
  body('email').isEmail().withMessage('Invalid email'),
  body('password').notEmpty().withMessage('Password required')
], login);

router.put('/update-password', authenticate, [
  body('currentPassword').notEmpty().withMessage('Current password required'),
  body('newPassword')
    .isLength({ min: 8, max: 16 })
    .matches(/[A-Z]/).withMessage('Password must have uppercase letter')
    .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('Password must have special character')
], updatePassword);

module.exports = router;
