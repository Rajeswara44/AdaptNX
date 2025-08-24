# Insyd Notification System

A proof-of-concept (POC) notification system for Insyd, a social web platform for the Architecture Industry. This system demonstrates core notification functionality with a React frontend and Node.js backend, designed to handle 100 daily active users with scalability considerations for 1 million DAUs.

## 📋 Project Overview

This assignment includes two main deliverables:

1. **System Design Document**: Comprehensive architecture design explaining components, execution flow, scalability considerations, performance, and limitations.
2. **POC Application**: Functional implementation with React frontend and Node.js backend demonstrating the notification system.

## 🏗️ System Architecture

### Components
- **Event Source**: User actions that trigger notifications
- **Notification Service**: Processes events and generates notifications
- **Database**: MongoDB for storing users, notifications, and events
- **Frontend Client**: React application for user interaction
- **API Gateway**: Express.js server handling HTTP requests

### Flow of Execution
1. User performs action → Event created
2. Event processed → Notification generated (if user preferences allow)
3. Notification stored → Frontend polls for updates
4. Notification displayed to user

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
# Set up .env file with MongoDB connection
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## 📊 Features Demonstrated

### Core Functionality
- ✅ User management with notification preferences
- ✅ Event creation (like, comment, follow, post creation)
- ✅ Notification generation based on user preferences
- ✅ Real-time notification polling
- ✅ Mark notifications as read

### User Preferences
- Like notifications
- Comment notifications  
- Follow notifications
- Post notifications

### Event Types
- **Like**: User likes a post/comment
- **Comment**: User comments on content
- **Follow**: User follows another user
- **Post Created**: User creates new content

## 🗂️ Project Structure

```
Insyd-Notification-System/
├── docs/
│   └── system-design.md          # Comprehensive system design document
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── controllers/
│   │   ├── eventController.js    # Event handling logic
│   │   ├── notificationController.js # Notification operations
│   │   └── userController.js     # User management
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Notification.js       # Notification schema
│   │   └── Event.js              # Event schema
│   ├── routes/
│   │   ├── eventRoutes.js        # Event API routes
│   │   ├── notificationRoutes.js # Notification API routes
│   │   └── userRoutes.js         # User API routes
│   ├── services/
│   │   └── notificationService.js # Notification processing logic
│   ├── .env                      # Environment variables
│   ├── package.json              # Backend dependencies
│   ├── server.js                 # Express server
│   └── README.md                 # Backend documentation
├── frontend/
│   ├── public/
│   │   └── index.html            # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── EventForm.js      # Event creation form
│   │   │   ├── EventList.js      # Event display component
│   │   │   ├── NotificationList.js # Notification display
│   │   │   └── UserManager.js    # User management interface
│   │   ├── services/
│   │   │   └── api.js            # API service functions
│   │   ├── App.js                # Main application component
│   │   ├── index.js              # React entry point
│   │   └── index.css             # Application styles
│   ├── package.json              # Frontend dependencies
│   └── README.md                 # Frontend documentation
└── README.md                     # This file
```

## 🎯 Testing the POC

1. **Create Users**: Use the Users tab to create test users
2. **Set Preferences**: Configure notification preferences for each user
3. **Select User**: Choose a user to simulate actions from
4. **Create Events**: Use the Events tab to simulate social interactions
5. **View Notifications**: Check the Notifications tab to see results

### Example Test Scenario
1. Create User A and User B
2. Set User B to receive like notifications
3. Select User A as the source
4. Create a "like" event targeting User B
5. View User B's notifications to see the like notification

## ⚙️ Configuration

### Environment Variables (Backend)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/insyd-notifications
NODE_ENV=development
```

### API Base URL (Frontend)
The frontend automatically uses `http://localhost:5000/api` but can be configured via environment variable:
```env
REACT_APP_API_URL=http://your-api-url:port/api
```

## 📈 Scalability Considerations

### Current Scale (100 DAUs)
- Single MongoDB instance
- Single Node.js server
- In-memory event processing
- Basic polling for real-time updates

### Future Scale (1 Million DAUs)
- MongoDB sharding with replica sets
- Horizontal scaling with load balancers
- Dedicated message queue (Kafka/RabbitMQ)
- Redis caching layer
- WebSocket connections instead of polling
- Rate limiting implementation

## 🔧 Technical Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Built-in with middleware
- **Queue**: Bull (for future scale)

### Frontend
- **Framework**: React 18
- **HTTP Client**: Axios
- **Styling**: CSS3 with responsive design
- **Build Tool**: Create React App

## 📄 API Documentation

### Events
- `POST /api/events` - Create new event
- `GET /api/events` - List all events
- `GET /api/events/user/:userId` - Get user events

### Notifications
- `GET /api/notifications/user/:userId` - Get user notifications
- `PATCH /api/notifications/:id/read` - Mark as read
- `GET /api/notifications/user/:userId/unread-count` - Unread count

### Users
- `POST /api/users` - Create user
- `GET /api/users` - List users
- `GET /api/users/:userId` - Get user
- `PATCH /api/users/:userId/preferences` - Update preferences
- `DELETE /api/users/:userId` - Delete user

## 🚨 Limitations (POC)

- No user authentication
- No caching layer
- Basic error handling
- Polling instead of WebSockets
- Single server architecture
- No advanced security measures
- Limited notification history
- Basic preference system

## 🎓 Learning Objectives

This POC demonstrates:
- Event-driven architecture patterns
- Notification system design principles
- User preference-based filtering
- Real-time update strategies
- Scalability considerations
- API design best practices
- Full-stack development with React and Node.js

## 📝 Next Steps

For production readiness:
1. Implement user authentication
2. Add Redis caching
3. Implement WebSocket connections
4. Add comprehensive error handling
5. Implement rate limiting
6. Add monitoring and logging
7. Implement database migrations
8. Add comprehensive testing suite

## 🤝 Contributing

This is a proof-of-concept implementation. For production use, consider:
- Adding proper authentication
- Implementing comprehensive testing
- Adding monitoring and analytics
- Improving error handling
- Adding database migrations

## 📄 License

This project is created as part of an assignment and is for demonstration purposes.

---

**Note**: This is a proof-of-concept implementation focusing on core functionality without production-ready features like authentication, caching, or advanced security measures.
