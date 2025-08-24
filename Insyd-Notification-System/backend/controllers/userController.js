const { v4: uuidv4 } = require('uuid');
const User = require('../models/User');

// Create a new user
const createUser = async (req, res) => {
  try {
    const { username, email, preferences } = req.body;

    if (!username || !email) {
      return res.status(400).json({
        error: 'Username and email are required'
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return res.status(409).json({
        error: 'User with this email or username already exists'
      });
    }

    const user = new User({
      userId: uuidv4(),
      username,
      email,
      preferences: preferences || {
        notifications: {
          likes: true,
          comments: true,
          follows: true,
          posts: true
        }
      }
    });

    await user.save();

    res.status(201).json({
      message: 'User created successfully',
      user: {
        userId: user.userId,
        username: user.username,
        email: user.email,
        preferences: user.preferences
      }
    });

  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};

// Get all users
const getUsers = async (req, res) => {
  try {
    const { limit = 50, skip = 0 } = req.query;

    const users = await User.find()
      .select('-__v')
      .skip(parseInt(skip))
      .limit(parseInt(limit))
      .lean();

    res.json({
      users,
      total: users.length
    });

  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
};

// Get user by ID
const getUserById = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findOne({ userId }).select('-__v').lean();

    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    res.json({ user });

  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
};

// Update user preferences
const updateUserPreferences = async (req, res) => {
  try {
    const { userId } = req.params;
    const { preferences } = req.body;

    if (!preferences || !preferences.notifications) {
      return res.status(400).json({
        error: 'Preferences with notifications are required'
      });
    }

    const user = await User.findOneAndUpdate(
      { userId },
      { preferences },
      { new: true, runValidators: true }
    ).select('-__v');

    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    res.json({
      message: 'User preferences updated successfully',
      user: {
        userId: user.userId,
        username: user.username,
        email: user.email,
        preferences: user.preferences
      }
    });

  } catch (error) {
    console.error('Error updating user preferences:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};

// Delete user
const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findOneAndDelete({ userId });

    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    res.json({
      message: 'User deleted successfully',
      user: {
        userId: user.userId,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUserPreferences,
  deleteUser
};
