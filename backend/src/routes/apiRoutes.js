const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const queryController = require('../controllers/queryController');
const userController = require('../controllers/userController');
const adminController = require('../controllers/adminController');
const checkAuth = require('../middlewares/authMiddleware');

// Auth Routes
router.post('/auth/signup', authController.signup);
router.post('/auth/login', authController.login);
router.post('/auth/verify-otp', authController.verifyOTP);
router.post('/auth/resend-otp', authController.resendOTP);

// Query Routes (Protected)
router.post('/query/submit', checkAuth, queryController.submitQuery);
router.get('/query/my-queries', checkAuth, queryController.getUserQueries);
router.get('/user/profile', checkAuth, userController.getProfile);

// Admin Routes
router.post('/admin/signup', adminController.signup);
router.post('/admin/login', adminController.login);
router.get('/admin/queries', adminController.getAllQueries); // Should protect this later
router.put('/admin/query/:id/status', adminController.updateQueryStatus); // Should protect this later

module.exports = router;
