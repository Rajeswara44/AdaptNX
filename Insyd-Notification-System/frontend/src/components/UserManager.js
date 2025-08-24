import React, { useState, useEffect } from 'react';
import { userAPI } from '../services/api';

const UserManager = ({ selectedUserId, onUserSelect }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newUser, setNewUser] = useState({
    username: '',
    email: '',
    preferences: {
      notifications: {
        likes: true,
        comments: true,
        follows: true,
        posts: true
      }
    }
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await userAPI.getUsers(100, 0);
      setUsers(result.users || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    
    if (!newUser.username || !newUser.email) {
      setError('Username and email are required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await userAPI.createUser(newUser);
      setNewUser({
        username: '',
        email: '',
        preferences: {
          notifications: {
            likes: true,
            comments: true,
            follows: true,
            posts: true
          }
        }
      });
      await fetchUsers(); // Refresh the list
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith('preferences.')) {
      const prefPath = name.split('.');
      const prefKey = prefPath[2];
      
      setNewUser(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          notifications: {
            ...prev.preferences.notifications,
            [prefKey]: type === 'checkbox' ? checked : value
          }
        }
      }));
    } else {
      setNewUser(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      await userAPI.deleteUser(userId);
      await fetchUsers(); // Refresh the list
      
      if (selectedUserId === userId) {
        onUserSelect('');
      }
    } catch (error) {
      setError(error.message);
    }
  };

  const handleUpdatePreferences = async (userId, newPreferences) => {
    try {
      await userAPI.updateUserPreferences(userId, newPreferences);
      await fetchUsers(); // Refresh the list
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="section">
      <h2>User Management</h2>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {/* Create User Form */}
      <div style={{ marginBottom: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
        <h3>Create New User</h3>
        <form onSubmit={handleCreateUser}>
          <div className="form-group">
            <label>Username:</label>
            <input
              type="text"
              name="username"
              value={newUser.username}
              onChange={handleInputChange}
              placeholder="Enter username"
              required
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={newUser.email}
              onChange={handleInputChange}
              placeholder="Enter email"
              required
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Notification Preferences:
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.5rem' }}>
              {Object.entries(newUser.preferences.notifications).map(([key, value]) => (
                <label key={key} style={{ display: 'flex', alignItems: 'center' }}>
                  <input
                    type="checkbox"
                    name={`preferences.notifications.${key}`}
                    checked={value}
                    onChange={handleInputChange}
                    style={{ marginRight: '0.5rem' }}
                  />
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </label>
              ))}
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-success"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create User'}
          </button>
        </form>
      </div>

      {/* Users List */}
      <div>
        <h3>Existing Users</h3>
        
        {loading && users.length === 0 ? (
          <div className="loading">Loading users...</div>
        ) : users.length === 0 ? (
          <p>No users found. Create a user to get started.</p>
        ) : (
          <ul className="user-list">
            {users.map((user) => (
              <li key={user.userId} className="user-item">
                <div style={{ marginBottom: '0.5rem' }}>
                  <strong>{user.username}</strong> ({user.email})
                  <br />
                  <small>ID: {user.userId}</small>
                </div>

                <div style={{ marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  <strong>Preferences:</strong>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '0.25rem', marginTop: '0.25rem' }}>
                    {Object.entries(user.preferences.notifications).map(([key, value]) => (
                      <span 
                        key={key} 
                        style={{ 
                          color: value ? '#27ae60' : '#e74c3c',
                          fontSize: '0.8rem'
                        }}
                      >
                        {key}: {value ? '✓' : '✗'}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <button
                    className="btn"
                    onClick={() => onUserSelect(user.userId)}
                    style={{ 
                      backgroundColor: selectedUserId === user.userId ? '#27ae60' : '',
                      color: selectedUserId === user.userId ? 'white' : ''
                    }}
                  >
                    {selectedUserId === user.userId ? 'Selected' : 'Select'}
                  </button>
                  
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleUpdatePreferences(user.userId, {
                      notifications: {
                        ...user.preferences.notifications,
                        likes: !user.preferences.notifications.likes
                      }
                    })}
                    style={{ marginLeft: '0.5rem' }}
                  >
                    Toggle Likes
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => handleDeleteUser(user.userId)}
                    style={{ marginLeft: '0.5rem' }}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
        <h4>Instructions:</h4>
        <ol style={{ fontSize: '0.9rem', marginLeft: '1.5rem' }}>
          <li>Create users with different notification preferences</li>
          <li>Select a user to use as the "source" for events</li>
          <li>Toggle preferences to test notification filtering</li>
          <li>Switch to Events tab to create events and generate notifications</li>
        </ol>
      </div>
    </div>
  );
};

export default UserManager;
