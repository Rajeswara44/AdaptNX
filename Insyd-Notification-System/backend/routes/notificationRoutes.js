const express = require('express');
const {
  getUserNotifications,
  markAsRead,
  getUnreadCount,
  createTestNotification
} = require('../controllers/notificationController');

const router = express.Router();

// Route to get notifications for a user
router.get('/user/:userId', getUserNotifications);

// Route to mark notification as read
router.patch('/:notificationId/read', markAsRead);

// Route to get unread notification count for user
router.get('/user/:userId/unread-count', getUnreadCount);

// Route to create a test notification (for testing purposes)
router.post('/test', createTestNotification);

module.exports = router;
