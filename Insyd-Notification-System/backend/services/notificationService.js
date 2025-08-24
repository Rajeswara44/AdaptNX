const { v4: uuidv4 } = require('uuid');
const Notification = require('../models/Notification');
const User = require('../models/User');

class NotificationService {
  constructor() {
    this.eventHandlers = {
      'like': this.handleLikeEvent.bind(this),
      'comment': this.handleCommentEvent.bind(this),
      'follow': this.handleFollowEvent.bind(this),
      'post_created': this.handlePostCreatedEvent.bind(this)
    };
  }

  // Process an event and generate notifications
  async processEvent(event) {
    try {
      const handler = this.eventHandlers[event.type];
      if (!handler) {
        throw new Error(`Unsupported event type: ${event.type}`);
      }

      return await handler(event);
    } catch (error) {
      console.error('Error processing event:', error);
      throw error;
    }
  }

  // Handle like event
  async handleLikeEvent(event) {
    const { sourceUserId, targetUserId, data } = event;
    
    // Check if user wants to receive like notifications
    const user = await User.findOne({ userId: targetUserId });
    if (!user || !user.preferences.notifications.likes) {
      return null;
    }

    const notification = new Notification({
      notificationId: uuidv4(),
      userId: targetUserId,
      type: 'like',
      content: `${sourceUserId} liked your ${data.entityType}`,
      metadata: {
        sourceUserId,
        targetEntityId: data.entityId,
        entityType: data.entityType
      }
    });

    return await notification.save();
  }

  // Handle comment event
  async handleCommentEvent(event) {
    const { sourceUserId, targetUserId, data } = event;
    
    // Check if user wants to receive comment notifications
    const user = await User.findOne({ userId: targetUserId });
    if (!user || !user.preferences.notifications.comments) {
      return null;
    }

    const notification = new Notification({
      notificationId: uuidv4(),
      userId: targetUserId,
      type: 'comment',
      content: `${sourceUserId} commented on your ${data.entityType}`,
      metadata: {
        sourceUserId,
        targetEntityId: data.entityId,
        entityType: data.entityType
      }
    });

    return await notification.save();
  }

  // Handle follow event
  async handleFollowEvent(event) {
    const { sourceUserId, targetUserId } = event;
    
    // Check if user wants to receive follow notifications
    const user = await User.findOne({ userId: targetUserId });
    if (!user || !user.preferences.notifications.follows) {
      return null;
    }

    const notification = new Notification({
      notificationId: uuidv4(),
      userId: targetUserId,
      type: 'follow',
      content: `${sourceUserId} started following you`,
      metadata: {
        sourceUserId
      }
    });

    return await notification.save();
  }

  // Handle post created event
  async handlePostCreatedEvent(event) {
    const { sourceUserId, data } = event;
    
    // For post created events, we might notify followers
    // For POC simplicity, we'll just log this event
    console.log(`User ${sourceUserId} created a new post: ${data.postId}`);
    
    // In a real implementation, we would:
    // 1. Get all followers of sourceUserId
    // 2. Create notifications for each follower who wants post notifications
    // 3. Store notifications in database
    
    return null; // No immediate notification for post creation in POC
  }

  // Get notifications for a user
  async getUserNotifications(userId, limit = 50, skip = 0) {
    try {
      const notifications = await Notification.find({ userId })
        .sort({ timestamp: -1 })
        .skip(skip)
        .limit(limit)
        .lean();

      return notifications;
    } catch (error) {
      console.error('Error fetching notifications:', error);
      throw error;
    }
  }

  // Mark notification as read
  async markAsRead(notificationId) {
    try {
      const notification = await Notification.findOneAndUpdate(
        { notificationId },
        { status: 'read' },
        { new: true }
      );

      return notification;
    } catch (error) {
      console.error('Error marking notification as read:', error);
      throw error;
    }
  }

  // Get unread notification count for user
  async getUnreadCount(userId) {
    try {
      const count = await Notification.countDocuments({
        userId,
        status: 'unread'
      });

      return count;
    } catch (error) {
      console.error('Error counting unread notifications:', error);
      throw error;
    }
  }
}

module.exports = new NotificationService();
