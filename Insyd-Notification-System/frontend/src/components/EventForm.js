import React, { useState } from 'react';
import { eventAPI } from '../services/api';

const EventForm = ({ selectedUserId }) => {
  const [eventData, setEventData] = useState({
    type: 'like',
    sourceUserId: '',
    targetUserId: '',
    data: {
      entityType: 'post',
      entityId: ''
    }
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('data.')) {
      const dataField = name.split('.')[1];
      setEventData(prev => ({
        ...prev,
        data: {
          ...prev.data,
          [dataField]: value
        }
      }));
    } else {
      setEventData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedUserId) {
      setMessage('Please select a user first');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const finalEventData = {
        ...eventData,
        sourceUserId: selectedUserId,
        targetUserId: eventData.type === 'post_created' ? undefined : eventData.targetUserId
      };

      const result = await eventAPI.createEvent(finalEventData);
      setMessage(`✅ Event created successfully! ${result.notification ? 'Notification generated.' : 'No notification (user preferences).'}`);
      
      // Reset form
      setEventData({
        type: 'like',
        sourceUserId: '',
        targetUserId: '',
        data: {
          entityType: 'post',
          entityId: ''
        }
      });

    } catch (error) {
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section">
      <h2>Create Event</h2>
      
      {message && (
        <div className={message.includes('✅') ? 'success' : 'error'}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Event Type:</label>
          <select
            name="type"
            value={eventData.type}
            onChange={handleInputChange}
            required
          >
            <option value="like">Like</option>
            <option value="comment">Comment</option>
            <option value="follow">Follow</option>
            <option value="post_created">Post Created</option>
          </select>
        </div>

        {eventData.type !== 'post_created' && (
          <div className="form-group">
            <label>Target User ID:</label>
            <input
              type="text"
              name="targetUserId"
              value={eventData.targetUserId}
              onChange={handleInputChange}
              placeholder="Enter target user ID"
              required={eventData.type !== 'post_created'}
            />
          </div>
        )}

        {eventData.type !== 'follow' && eventData.type !== 'post_created' && (
          <>
            <div className="form-group">
              <label>Entity Type:</label>
              <select
                name="data.entityType"
                value={eventData.data.entityType}
                onChange={handleInputChange}
                required
              >
                <option value="post">Post</option>
                <option value="comment">Comment</option>
              </select>
            </div>

            <div className="form-group">
              <label>Entity ID:</label>
              <input
                type="text"
                name="data.entityId"
                value={eventData.data.entityId}
                onChange={handleInputChange}
                placeholder="Enter entity ID"
                required
              />
            </div>
          </>
        )}

        <div className="form-group">
          <label>Source User ID (auto-filled):</label>
          <input
            type="text"
            value={selectedUserId || 'Please select a user'}
            disabled
            style={{ backgroundColor: '#f0f0f0' }}
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-success"
          disabled={loading || !selectedUserId}
        >
          {loading ? 'Creating Event...' : 'Create Event'}
        </button>
      </form>

      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
        <h4>Event Examples:</h4>
        <ul style={{ fontSize: '0.9rem', marginLeft: '1.5rem' }}>
          <li><strong>Like:</strong> User A likes User B's post/comment</li>
          <li><strong>Comment:</strong> User A comments on User B's post</li>
          <li><strong>Follow:</strong> User A follows User B</li>
          <li><strong>Post Created:</strong> User A creates a new post (notifies followers)</li>
        </ul>
      </div>
    </div>
  );
};

export default EventForm;
