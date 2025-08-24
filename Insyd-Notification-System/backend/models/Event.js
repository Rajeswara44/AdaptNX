const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  eventId: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    required: true,
    enum: ['like', 'comment', 'follow', 'post_created']
  },
  sourceUserId: {
    type: String,
    required: true
  },
  targetUserId: {
    type: String,
    required: function() {
      return this.type !== 'post_created';
    }
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

// Create indexes for faster queries
eventSchema.index({ timestamp: -1 });
eventSchema.index({ sourceUserId: 1 });
eventSchema.index({ targetUserId: 1 });

module.exports = mongoose.model('Event', eventSchema);
