import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Event API calls
export const eventAPI = {
  // Create a new event
  createEvent: async (eventData) => {
    try {
      const response = await api.post('/events', eventData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to create event');
    }
  },

  // Get all events
  getEvents: async (limit = 50, skip = 0) => {
    try {
      const response = await api.get(`/events?limit=${limit}&skip=${skip}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch events');
    }
  },

  // Get events by user
  getEventsByUser: async (userId, limit = 50, skip = 0, type = null) => {
    try {
      let url = `/events/user/${userId}?limit=${limit}&skip=${skip}`;
      if (type) {
        url += `&type=${type}`;
      }
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch user events');
    }
  }
};

// Notification API calls
export const notificationAPI = {
  // Get notifications for a user
  getUserNotifications: async (userId, limit = 50, skip = 0) => {
    try {
      const response = await api.get(`/notifications/user/${userId}?limit=${limit}&skip=${skip}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch notifications');
    }
  },

  // Mark notification as read
  markAsRead: async (notificationId) => {
    try {
      const response = await api.patch(`/notifications/${notificationId}/read`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to mark notification as read');
    }
  },

  // Get unread notification count
  getUnreadCount: async (userId) => {
    try {
      const response = await api.get(`/notifications/user/${userId}/unread-count`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to get unread count');
    }
  },

  // Create test notification
  createTestNotification: async (notificationData) => {
    try {
      const response = await api.post('/notifications/test', notificationData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to create test notification');
    }
  }
};

// User API calls
export const userAPI = {
  // Create a new user
  createUser: async (userData) => {
    try {
      const response = await api.post('/users', userData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to create user');
    }
  },

  // Get all users
  getUsers: async (limit = 50, skip = 0) => {
    try {
      const response = await api.get(`/users?limit=${limit}&skip=${skip}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch users');
    }
  },

  // Get user by ID
  getUserById: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to fetch user');
    }
  },

  // Update user preferences
  updateUserPreferences: async (userId, preferences) => {
    try {
      const response = await api.patch(`/users/${userId}/preferences`, { preferences });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to update preferences');
    }
  },

  // Delete user
  deleteUser: async (userId) => {
    try {
      const response = await api.delete(`/users/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to delete user');
    }
  }
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    throw new Error('API server is not responding');
  }
};

export default api;
