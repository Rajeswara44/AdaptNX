import React, { useState, useEffect } from 'react';
import { notificationAPI } from '../services/api';

const NotificationList = ({ userId }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [polling, setPolling] = useState(false);

  useEffect(() => {
    if (userId) {
      fetchNotifications();
      startPolling();
    } else {
      setNotifications([]);
    }

    return () => {
      stopPolling();
    };
  }, [userId]);

  const fetchNotifications = async () => {
    if (!userId) return;

    setLoading(true);
    setError('');

    try {
      const result = await notificationAPI.getUserNotifications(userId, 50, 0);
      setNotifications(result.notifications || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const startPolling = () => {
    if (polling) return;
    
    setPolling(true);
    const interval = setInterval(fetchNotifications, 5000); // Poll every 5 seconds
    
    return () => {
      clearInterval(interval);
      setPolling(false);
    };
  };

  const stopPolling = () => {
    setPolling(false);
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      await notificationAPI.markAsRead(notificationId);
      // Update local state
      setNotifications(prev => prev.map(notif =>
        notif.notificationId === notificationId
          ? { ...notif, status: 'read' }
          : notif
      ));
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const getUnreadCount = () => {
    return notifications.filter(notif => notif.status === 'unread').length;
  };

  if (!userId) {
    return (
      <div className="section">
        <h2>Notifications</h2>
        <p>Please select a user to view notifications.</p>
      </div>
    );
  }

  return (
    <div className="section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Notifications for User: {userId}</h2>
        <div>
          <span style={{ 
            backgroundColor: getUnreadCount() > 0 ? '#e74c3c' : '#27ae60',
            color: 'white',
            padding: '0.25rem 0.5rem',
            borderRadius: '12px',
            fontSize: '0.9rem'
          }}>
            {getUnreadCount()} unread
          </span>
        </div>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <button 
          className="btn btn-secondary" 
          onClick={fetchNotifications}
          disabled={loading}
        >
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
        <button 
          className="btn" 
          onClick={polling ? stopPolling : startPolling}
          style={{ marginLeft: '0.5rem' }}
        >
          {polling ? 'Stop Polling' : 'Start Polling'}
        </button>
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {loading && notifications.length === 0 ? (
        <div className="loading">Loading notifications...</div>
      ) : notifications.length === 0 ? (
        <p>No notifications found for this user.</p>
      ) : (
        <ul className="notification-list">
          {notifications.map((notification) => (
            <li 
              key={notification.notificationId} 
              className={`notification-item ${notification.status === 'unread' ? 'unread' : ''}`}
            >
              <div className="content">
                <strong>{notification.content}</strong>
              </div>
              <div className="meta">
                Type: {notification.type} | 
                Status: {notification.status} | 
                Time: {new Date(notification.timestamp).toLocaleString()}
              </div>
              {notification.status === 'unread' && (
                <button
                  className="btn btn-success"
                  style={{ marginTop: '0.5rem', fontSize: '0.8rem', padding: '0.25rem 0.5rem' }}
                  onClick={() => handleMarkAsRead(notification.notificationId)}
                >
                  Mark as Read
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
        <h4>Notification Types:</h4>
        <ul style={{ fontSize: '0.9rem', marginLeft: '1.5rem' }}>
          <li><strong>Like:</strong> User liked your post/comment</li>
          <li><strong>Comment:</strong> User commented on your post</li>
          <li><strong>Follow:</strong> User started following you</li>
          <li><strong>Post:</strong> User you follow created a new post</li>
        </ul>
        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#666' }}>
          Polling is enabled to simulate real-time updates. Notifications are generated based on user preferences.
        </p>
      </div>
    </div>
  );
};

export default NotificationList;
