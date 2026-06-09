const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { authenticate, authorize } = require('../middleware/auth');
const {
  getDashboardStats, getUsers, getUserById,
  createUser, getStores, createStore
} = require('../controllers/adminController');

router.use(authenticate, authorize('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.post('/users', [
  body('name').isLength({ min: 20, max: 60 }).withMessage('Name must be 20-60 characters'),
  body('email').isEmail().withMessage('Invalid email'),
  body('password')
    .isLength({ min: 8, max: 16 })
    .matches(/[A-Z]/).withMessage('Password must have uppercase letter')
    .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('Password must have special character'),
  body('address').optional().isLength({ max: 400 }).withMessage('Address max 400 characters'),
  body('role').notEmpty().withMessage('Role required')
], createUser);
router.get('/stores', getStores);
router.post('/stores', [
  body('name').isLength({ min: 20, max: 60 }).withMessage('Name must be 20-60 characters'),
  body('email').isEmail().withMessage('Invalid email'),
  body('address').optional().isLength({ max: 400 }).withMessage('Address max 400 characters')
], createStore);

module.exports = router;
