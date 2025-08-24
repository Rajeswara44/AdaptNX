const express = require('express');
const {
  createUser,
  getUsers,
  getUserById,
  updateUserPreferences,
  deleteUser
} = require('../controllers/userController');

const router = express.Router();

// Route to create a new user
router.post('/', createUser);

// Route to get all users
router.get('/', getUsers);

// Route to get user by ID
router.get('/:userId', getUserById);

// Route to update user preferences
router.patch('/:userId/preferences', updateUserPreferences);

// Route to delete user
router.delete('/:userId', deleteUser);

module.exports = router;
