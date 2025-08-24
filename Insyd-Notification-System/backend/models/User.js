const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true
  },
  username: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  preferences: {
    notifications: {
      likes: {
        type: Boolean,
        default: true
      },
      comments: {
        type: Boolean,
        default: true
      },
      follows: {
        type: Boolean,
        default: true
      },
      posts: {
        type: Boolean,
        default: true
      }
    }
  }
}, {
  timestamps: true
});

// Create index for faster queries
userSchema.index({ userId: 1 });

module.exports = mongoose.model('User', userSchema);
