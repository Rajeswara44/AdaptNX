import React, { useState, useEffect } from 'react';
import { healthCheck } from './services/api';
import EventForm from './components/EventForm';
import NotificationList from './components/NotificationList';
import UserManager from './components/UserManager';
import EventList from './components/EventList';

function App() {
  const [activeTab, setActiveTab] = useState('events');
  const [apiStatus, setApiStatus] = useState('checking');
  const [selectedUserId, setSelectedUserId] = useState('');

  useEffect(() => {
    checkApiStatus();
  }, []);

  const checkApiStatus = async () => {
    try {
      await healthCheck();
      setApiStatus('online');
    } catch (error) {
      setApiStatus('offline');
      console.error('API is offline:', error);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'events':
        return (
          <div className="grid">
            <EventForm selectedUserId={selectedUserId} />
            <EventList />
          </div>
        );
      case 'notifications':
        return <NotificationList userId={selectedUserId} />;
      case 'users':
        return (
          <UserManager 
            selectedUserId={selectedUserId}
            onUserSelect={setSelectedUserId}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Insyd Notification System</h1>
        <p>Social platform for Architecture Industry - POC Demo</p>
        <div style={{ marginTop: '0.5rem' }}>
          API Status: 
          <span style={{ 
            color: apiStatus === 'online' ? '#27ae60' : '#e74c3c',
            fontWeight: 'bold',
            marginLeft: '0.5rem'
          }}>
            {apiStatus.toUpperCase()}
          </span>
        </div>
        {selectedUserId && (
          <div style={{ marginTop: '0.5rem' }}>
            Selected User: <strong>{selectedUserId}</strong>
          </div>
        )}
      </header>

      <div className="container">
        <nav style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <button 
            className={`btn ${activeTab === 'events' ? 'btn-success' : 'btn-secondary'}`}
            onClick={() => setActiveTab('events')}
          >
            Events
          </button>
          <button 
            className={`btn ${activeTab === 'notifications' ? 'btn-success' : 'btn-secondary'}`}
            onClick={() => setActiveTab('notifications')}
          >
            Notifications
          </button>
          <button 
            className={`btn ${activeTab === 'users' ? 'btn-success' : 'btn-secondary'}`}
            onClick={() => setActiveTab('users')}
          >
            Users
          </button>
        </nav>

        {apiStatus === 'offline' && (
          <div className="error">
            ⚠️ Backend API is offline. Please make sure the server is running on port 5000.
          </div>
        )}

        {!selectedUserId && activeTab !== 'users' && (
          <div className="error">
            ⚠️ Please select a user from the Users tab first to test events and notifications.
          </div>
        )}

        {renderTabContent()}
      </div>
    </div>
  );
}

export default App;
