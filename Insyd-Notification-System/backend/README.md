# Insyd Notification System - Backend

Node.js backend service for the Insyd notification system, built with Express and MongoDB.

## Features

- Event-driven notification system
- RESTful API endpoints
- MongoDB integration with Mongoose
- Real-time event processing
- User preference-based notification filtering

## API Endpoints

### Events
- `POST /api/events` - Create a new event
- `GET /api/events` - Get all events
- `GET /api/events/user/:userId` - Get events by user

### Notifications
- `GET /api/notifications/user/:userId` - Get user notifications
- `PATCH /api/notifications/:notificationId/read` - Mark notification as read
- `GET /api/notifications/user/:userId/unread-count` - Get unread count
- `POST /api/notifications/test` - Create test notification

### Users
- `POST /api/users` - Create new user
- `GET /api/users` - Get all users
- `GET /api/users/:userId` - Get user by ID
- `PATCH /api/users/:userId/preferences` - Update user preferences
- `DELETE /api/users/:userId` - Delete user

### Health
- `GET /health` - Health check endpoint

## Database Schema

### Users Collection
```javascript
{
  userId: String,
  username: String,
  email: String,
  preferences: {
    notifications: {
      likes: Boolean,
      comments: Boolean,
      follows: Boolean,
      posts: Boolean
    }
  }
}
```

### Notifications Collection
```javascript
{
  notificationId: String,
  userId: String,
  type: String, // 'like', 'comment', 'follow', 'post'
  content: String,
  status: String, // 'unread', 'read'
  metadata: {
    sourceUserId: String,
    targetEntityId: String,
    entityType: String
  }
}
```

### Events Collection
```javascript
{
  eventId: String,
  type: String, // 'like', 'comment', 'follow', 'post_created'
  sourceUserId: String,
  targetUserId: String,
  data: Object
}
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/insyd-notifications
NODE_ENV=development
```

3. Make sure MongoDB is running locally or update `MONGODB_URI` to your MongoDB instance.

4. Start the server:
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

## Event Types

- **like**: User likes a post or comment
- **comment**: User comments on a post
- **follow**: User follows another user
- **post_created**: User creates a new post

## Notification Generation

Notifications are generated based on:
1. Event type and data
2. Target user's notification preferences
3. User relationships (followers, etc.)

## Testing

Use the frontend application or tools like Postman to test the API endpoints. The frontend provides a complete testing interface for creating users, events, and viewing notifications.
