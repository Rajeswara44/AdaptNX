# Insyd Notification System - System Design Document

## 1. Introduction

### 1.1 Overview
This document outlines the design of a notification system for Insyd, a social web platform for the Architecture Industry. The system is designed to keep users engaged by sending timely updates about activities from followed users, followers, or organic content discovery.

### 1.2 Objectives
- Provide real-time notifications for user activities (likes, comments, follows, new posts)
- Support initial scale of 100 daily active users (DAUs) with scalability to 1 million DAUs
- Focus on core functionality without unnecessary features like authentication or caching for POC
- Prioritize in-app notifications for simplicity in the POC phase

## 2. System Overview

The notification system is designed as an event-driven architecture that processes user activities and delivers relevant notifications to users. The system consists of several key components that work together to provide a seamless notification experience.

## 3. Architecture

### 3.1 High-Level Architecture Diagram
```
┌─────────────────┐    ┌─────────────────────┐    ┌─────────────────┐
│   Event Source  │───▶│   Message Queue     │───▶│ Notification    │
│ (User Actions)  │    │   (RabbitMQ/Kafka)  │    │   Service       │
└─────────────────┘    └─────────────────────┘    └─────────────────┘
                                                          │
                                                          ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │◀───│   API Gateway   │◀───│   Database      │
│   (ReactJS)     │    │   (ExpressJS)   │    │   (MongoDB)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 3.2 Components Description

#### 3.2.1 Event Source
- **Purpose**: Triggers notifications based on user actions
- **Examples**: User likes a post, comments on content, follows another user, creates new post
- **Implementation**: Frontend sends events to backend API

#### 3.2.2 Message Queue (Future Scale)
- **Purpose**: Handles asynchronous event processing for scalability
- **Technology**: RabbitMQ or Kafka (for production scale)
- **POC Implementation**: In-memory queue using simple array or Bull library

#### 3.2.3 Notification Service
- **Purpose**: Processes events, generates notifications, and stores them
- **Responsibilities**:
  - Consume events from queue
  - Generate appropriate notification messages
  - Store notifications in database
  - Handle user notification preferences

#### 3.2.4 Database
- **Purpose**: Stores user data, notification logs, and event metadata
- **Technology**: MongoDB (flexible schema, good for notifications)
- **Collections**:
  - `users`: User information and preferences
  - `notifications`: Notification records
  - `events`: Event logs for auditing

#### 3.2.5 Frontend Client
- **Purpose**: Displays notifications to users
- **Technology**: ReactJS
- **Features**:
  - Real-time notification display
  - Polling mechanism for notification updates
  - Simple UI for testing event triggering

#### 3.2.6 API Gateway
- **Purpose**: Handles HTTP requests and responses
- **Technology**: Node.js with Express
- **Endpoints**:
  - `POST /events`: Create new events
  - `GET /notifications/:userId`: Retrieve user notifications
  - `POST /notifications`: Create notifications (for testing)

### 3.3 Flow of Execution

1. **Event Generation**: User performs an action (like, comment, follow) in the frontend
2. **Event Publishing**: Frontend sends event to `/events` endpoint
3. **Event Processing**: Notification service processes the event:
   - Validates the event
   - Determines affected users
   - Generates appropriate notification message
4. **Notification Storage**: Notification is stored in database
5. **Notification Delivery**: Frontend polls `/notifications/:userId` to retrieve new notifications
6. **Notification Display**: Frontend displays notifications to user

## 4. Data Design

### 4.1 Database Schema

#### Users Collection
```javascript
{
  _id: ObjectId,
  userId: String, // Unique user identifier
  username: String,
  email: String,
  preferences: {
    notifications: {
      likes: Boolean,
      comments: Boolean,
      follows: Boolean,
      posts: Boolean
    }
  },
  createdAt: Date,
  updatedAt: Date
}
```

#### Notifications Collection
```javascript
{
  _id: ObjectId,
  notificationId: String, // Unique notification identifier
  userId: String, // Target user ID
  type: String, // 'like', 'comment', 'follow', 'post'
  content: String, // Notification message
  status: String, // 'unread', 'read'
  timestamp: Date,
  metadata: {
    sourceUserId: String, // User who triggered the notification
    targetEntityId: String, // ID of the post/comment being acted upon
    entityType: String // 'post', 'comment'
  }
}
```

#### Events Collection
```javascript
{
  _id: ObjectId,
  eventId: String, // Unique event identifier
  type: String, // 'like', 'comment', 'follow', 'post_created'
  sourceUserId: String, // User who performed the action
  targetUserId: String, // User who receives the notification (if applicable)
  data: Object, // Additional event data
  timestamp: Date
}
```

## 5. Scalability and Performance

### 5.1 Current Scale (100 DAUs)
- **Database**: Single MongoDB instance
- **Server**: Single Node.js server
- **Queue**: In-memory processing (no external queue needed)
- **Performance**: Adequate for 100 users with simple polling

### 5.2 Future Scale (1 Million DAUs)
- **Database**: MongoDB sharding with replica sets
- **Server**: Horizontal scaling with load balancer
- **Queue**: Dedicated message queue (Kafka/RabbitMQ)
- **Caching**: Redis for frequently accessed data
- **Delivery**: WebSocket connections instead of polling
- **Rate Limiting**: Implement to prevent notification spam

### 5.3 Performance Optimizations
- **Database Indexing**: Index on userId and timestamp for notifications
- **Batch Processing**: Process events in batches for efficiency
- **Asynchronous Processing**: Non-blocking event handling
- **Connection Pooling**: Efficient database connections

### 5.4 Monitoring and Metrics
- **Key Metrics**: Notification delivery latency, event processing rate, error rates
- **Monitoring**: Prometheus/Grafana for performance monitoring
- **Logging**: Structured logging for debugging and analytics

## 6. Limitations

### 6.1 POC Limitations
- **Authentication**: No user authentication implemented
- **Caching**: No caching layer for performance optimization
- **Real-time**: Uses polling instead of WebSockets for simplicity
- **Scalability**: Single server architecture not suitable for production scale
- **Error Handling**: Basic error handling without retry mechanisms
- **Security**: No input validation or security measures

### 6.2 Technical Limitations
- **Single Point of Failure**: Single server and database instance
- **Performance Bottlenecks**: Database may become bottleneck under heavy load
- **Latency**: Polling introduces notification delivery latency
- **Data Consistency**: Eventual consistency model

### 6.3 Feature Limitations
- **Notification Channels**: Only in-app notifications (no email/push)
- **User Preferences**: Basic preference system without granular controls
- **Notification History**: Limited history retention
- **Analytics**: No advanced analytics or reporting

## 7. Conclusion

The designed notification system provides a solid foundation for Insyd's notification requirements. The POC implementation focuses on core functionality while maintaining simplicity and ease of development. The architecture is designed with scalability in mind, allowing for future expansion to handle 1 million DAUs through appropriate infrastructure upgrades.

The system successfully addresses the key requirements:
- ✅ Core notification functionality for social interactions
- ✅ Scalability considerations for future growth
- ✅ Simple implementation for POC phase
- ✅ Focus on essential features without unnecessary complexity

This design provides a roadmap for both the immediate POC implementation and future production-ready development.
