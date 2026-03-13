import express from 'express';
import { body, validationResult } from 'express-validator';
import { register, login, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Validation middleware to handle validation errors
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  }
  next();
};

// Register validation rules
const registerValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters')
    .isLength({ max: 100 }).withMessage('Name must not exceed 100 characters'),
  
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .matches(/^\+?[1-9]\d{1,14}$/).withMessage('Invalid phone number format'),
  
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .isLength({ max: 128 }).withMessage('Password must not exceed 128 characters'),
  
  body('userType')
    .notEmpty().withMessage('User type is required')
    .isIn(['resident', 'collector']).withMessage('User type must be either "resident" or "collector"'),
  
  body('address')
    .if((value, { req }) => req.body.userType === 'resident')
    .trim()
    .notEmpty().withMessage('Address is required for residents')
    .isLength({ min: 5 }).withMessage('Address must be at least 5 characters'),
  
  body('vehicleType')
    .if((value, { req }) => req.body.userType === 'collector')
    .notEmpty().withMessage('Vehicle type is required for collectors')
    .isIn(['tricycle', 'truck', 'cart']).withMessage('Vehicle type must be tricycle, truck, or cart'),
  
  body('workingArea')
    .if((value, { req }) => req.body.userType === 'collector')
    .trim()
    .notEmpty().withMessage('Working area is required for collectors')
    .isLength({ min: 3 }).withMessage('Working area must be at least 3 characters')
];

// Login validation rules
const loginValidation = [
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .matches(/^\+?[1-9]\d{1,14}$/).withMessage('Invalid phone number format'),
  
  body('password')
    .notEmpty().withMessage('Password is required')
];

// Routes with validation
router.post('/register', registerValidation, validate, register);
router.post('/login', loginValidation, validate, login);
router.get('/me', protect, getMe);

export default router;
