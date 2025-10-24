const express = require('express');
const router = express.Router();
const { 
  getDashboardStats, 
  getAnalytics, 
  getSystemHealth 
} = require('../controllers/dashboardController');
const { auth, moderatorAuth } = require('../middleware/auth');

// @route   GET /api/dashboard/stats
// @desc    Get dashboard statistics
// @access  Private (Moderator/Admin)
router.get('/stats', moderatorAuth, getDashboardStats);

// @route   GET /api/dashboard/analytics
// @desc    Get analytics data
// @access  Private (Moderator/Admin)
router.get('/analytics', moderatorAuth, getAnalytics);

// @route   GET /api/dashboard/health
// @desc    Get system health metrics
// @access  Private (Moderator/Admin)
router.get('/health', moderatorAuth, getSystemHealth);

module.exports = router;
