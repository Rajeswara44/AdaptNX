# Insyd Notification System - Frontend

React frontend application for the Insyd notification system POC.

## Features

- User management interface
- Event creation form
- Real-time notification display with polling
- User preference management
- Responsive design

## Components

### App
Main application component with tab navigation and API status monitoring.

### EventForm
Form for creating different types of events (like, comment, follow, post creation).

### NotificationList
Displays notifications for selected user with real-time polling and mark-as-read functionality.

### UserManager
Interface for creating, managing, and selecting users with preference controls.

### EventList
Shows recent events with color-coded event types.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. The application will open at `http://localhost:3000`

## Environment Variables

Create a `.env` file in the frontend directory if needed:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Usage Flow

1. **Create Users**: Go to the Users tab and create test users
2. **Set Preferences**: Configure notification preferences for each user
3. **Select User**: Choose a user to act as the event source
4. **Create Events**: Use the Events tab to simulate user actions
5. **View Notifications**: Check the Notifications tab to see generated notifications

## API Integration

The frontend uses Axios to communicate with the backend API. All API calls are handled through the `src/services/api.js` service.

### Key API Functions

- `eventAPI.createEvent()` - Create new events
- `notificationAPI.getUserNotifications()` - Fetch user notifications
- `userAPI.createUser()` - Create new users
- `healthCheck()` - Verify backend connectivity

## Real-time Features

- **Polling**: Notifications are automatically refreshed every 5 seconds
- **Status Indicators**: Unread notification counts and API status are displayed
- **Interactive UI**: Mark notifications as read, toggle user preferences

## Testing

The application is designed for testing the notification system:

1. Create multiple users with different preferences
2. Simulate various social interactions (likes, comments, follows)
3. Observe how notifications are filtered based on preferences
4. Test real-time updates with the polling feature

## Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.
