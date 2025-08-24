import React, { useState, useEffect } from 'react';
import { eventAPI } from '../services/api';

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await eventAPI.getEvents(50, 0);
      setEvents(result.events || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const formatEventData = (event) => {
    switch (event.type) {
      case 'like':
        return `Liked ${event.data?.entityType || 'item'} ${event.data?.entityId || ''}`;
      case 'comment':
        return `Commented on ${event.data?.entityType || 'item'} ${event.data?.entityId || ''}`;
      case 'follow':
        return `Started following user`;
      case 'post_created':
        return `Created post ${event.data?.postId || ''}`;
      default:
        return JSON.stringify(event.data);
    }
  };

  const getEventColor = (type) => {
    const colors = {
      like: '#27ae60',
      comment: '#3498db',
      follow: '#9b59b6',
      post_created: '#e67e22'
    };
    return colors[type] || '#95a5a6';
  };

  return (
    <div className="section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Recent Events</h2>
        <button 
          className="btn btn-secondary" 
          onClick={fetchEvents}
          disabled={loading}
        >
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {loading && events.length === 0 ? (
        <div className="loading">Loading events...</div>
      ) : events.length === 0 ? (
        <p>No events found. Create some events to see them here.</p>
      ) : (
        <ul className="event-list">
          {events.map((event) => (
            <li key={event.eventId} className="event-item">
              <div style={{ 
                borderLeft: `4px solid ${getEventColor(event.type)}`,
                paddingLeft: '1rem'
              }}>
                <div style={{ marginBottom: '0.5rem' }}>
                  <strong style={{ color: getEventColor(event.type) }}>
                    {event.type.toUpperCase()}
                  </strong>
                </div>
                
                <div style={{ marginBottom: '0.25rem' }}>
                  <strong>From:</strong> {event.sourceUserId}
                </div>
                
                {event.targetUserId && (
                  <div style={{ marginBottom: '0.25rem' }}>
                    <strong>To:</strong> {event.targetUserId}
                  </div>
                )}
                
                {event.data && Object.keys(event.data).length > 0 && (
                  <div style={{ marginBottom: '0.25rem' }}>
                    <strong>Data:</strong> {formatEventData(event)}
                  </div>
                )}
                
                <div style={{ fontSize: '0.9rem', color: '#666' }}>
                  {new Date(event.timestamp).toLocaleString()}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
        <h4>Event Types Legend:</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              width: '12px', 
              height: '12px', 
              backgroundColor: '#27ae60', 
              marginRight: '0.5rem',
              borderRadius: '2px'
            }}></div>
            <span>Like</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              width: '12px', 
              height: '12px', 
              backgroundColor: '#3498db', 
              marginRight: '0.5rem',
              borderRadius: '2px'
            }}></div>
            <span>Comment</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              width: '12px', 
              height: '12px', 
              backgroundColor: '#9b59b6', 
              marginRight: '0.5rem',
              borderRadius: '2px'
            }}></div>
            <span>Follow</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              width: '12px', 
              height: '12px', 
              backgroundColor: '#e67e22', 
              marginRight: '0.5rem',
              borderRadius: '2px'
            }}></div>
            <span>Post Created</span>
          </div>
        </div>
        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#666' }}>
          Events are the triggers that generate notifications based on user preferences.
        </p>
      </div>
    </div>
  );
};

export default EventList;
