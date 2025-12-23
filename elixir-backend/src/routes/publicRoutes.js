const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const inquiryController = require('../controllers/inquiryController');

// @route   POST /api/inquiries/inquiry
router.post('/inquiry', [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('phone').matches(/^[6-9]\d{9}$/).withMessage('Invalid phone number'),
    body('email').optional().isEmail().withMessage('Invalid email'),
    body('course').notEmpty().withMessage('Course is required'),
    body('brand').isIn(['institute', 'school']).withMessage('Invalid brand')
], inquiryController.createInquiry);

module.exports = router;