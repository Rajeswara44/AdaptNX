const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  notificationId: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: String,
    required: true,
    index: true
  },
  type: {
    type: String,
    required: true,
    enum: ['like', 'comment', 'follow', 'post']
  },
  content: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['unread', 'read'],
    default: 'unread'
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  metadata: {
    sourceUserId: {
      type: String,
      required: true
    },
    targetEntityId: String,
    entityType: {
      type: String,
      enum: ['post', 'comment', null],
      default: null
    }
  }
});

// Create indexes for faster queries
notificationSchema.index({ userId: 1, timestamp: -1 });
notificationSchema.index({ status: 1 });
notificationSchema.index({ timestamp: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
