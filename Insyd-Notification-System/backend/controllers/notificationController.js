const notificationService = require('../services/notificationService');

// Get notifications for a user
const getUserNotifications = async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 50, skip = 0 } = req.query;

    if (!userId) {
      return res.status(400).json({
        error: 'User ID is required'
      });
    }

    const notifications = await notificationService.getUserNotifications(
      userId,
      parseInt(limit),
      parseInt(skip)
    );

    res.json({
      notifications,
      total: notifications.length
    });

  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};

// Mark notification as read
const markAsRead = async (req, res) => {
  try {
    const { notificationId } = req.params;

    if (!notificationId) {
      return res.status(400).json({
        error: 'Notification ID is required'
      });
    }

    const notification = await notificationService.markAsRead(notificationId);

    if (!notification) {
      return res.status(404).json({
        error: 'Notification not found'
      });
    }

    res.json({
      message: 'Notification marked as read',
      notification
    });

  } catch (error) {
    console.error('Error marking notification as read:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};

// Get unread notification count for user
const getUnreadCount = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        error: 'User ID is required'
      });
    }

    const count = await notificationService.getUnreadCount(userId);

    res.json({
      userId,
      unreadCount: count
    });

  } catch (error) {
    console.error('Error counting unread notifications:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};

// Create a test notification (for testing purposes)
const createTestNotification = async (req, res) => {
  try {
    const { userId, type, content, sourceUserId } = req.body;

    if (!userId || !type || !content || !sourceUserId) {
      return res.status(400).json({
        error: 'userId, type, content, and sourceUserId are required'
      });
    }

    const { v4: uuidv4 } = require('uuid');
    const Notification = require('../models/Notification');

    const notification = new Notification({
      notificationId: uuidv4(),
      userId,
      type,
      content,
      status: 'unread',
      metadata: {
        sourceUserId
      }
    });

    await notification.save();

    res.status(201).json({
      message: 'Test notification created',
      notification
    });

  } catch (error) {
    console.error('Error creating test notification:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};

module.exports = {
  getUserNotifications,
  markAsRead,
  getUnreadCount,
  createTestNotification
};
