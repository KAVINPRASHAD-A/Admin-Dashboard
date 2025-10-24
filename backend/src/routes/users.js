const express = require('express');
const router = express.Router();
const { 
  getAllUsers, 
  getUserById, 
  createUser, 
  updateUser, 
  deleteUser, 
  getUserStats 
} = require('../controllers/usersController');
const { auth, adminAuth, moderatorAuth } = require('../middleware/auth');
const { validateUser, validateUserUpdate } = require('../middleware/validation');

// @route   GET /api/users
// @desc    Get all users (with pagination and search)
// @access  Private (Moderator/Admin)
router.get('/', moderatorAuth, getAllUsers);

// @route   GET /api/users/stats
// @desc    Get user statistics
// @access  Private (Moderator/Admin)
router.get('/stats', moderatorAuth, getUserStats);

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private (Moderator/Admin)
router.get('/:id', moderatorAuth, getUserById);

// @route   POST /api/users
// @desc    Create a new user
// @access  Private (Admin)
router.post('/', adminAuth, validateUser, createUser);

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private (Admin)
router.put('/:id', adminAuth, validateUserUpdate, updateUser);

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private (Admin)
router.delete('/:id', adminAuth, deleteUser);

module.exports = router;
