// src/pages/Settings.jsx
import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const Settings = () => {
  const { user, logout } = useContext(AuthContext);
  const [emailToDelete, setEmailToDelete] = useState('');
  const [deleteMessage, setDeleteMessage] = useState('');

  const handleDelete = async () => {
    try {
      const res = await fetch('/api/delete-user', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailToDelete })
      });

      const data = await res.json();
      setDeleteMessage(data.message);

      if (res.ok) {
        setEmailToDelete('');
      }
    } catch (err) {
      setDeleteMessage('Server error, please try again.');
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <Navbar />

      <div style={{ maxWidth: 640, margin: '30px auto' }}>
        <h1>Settings</h1>
        <p>Manage your account preferences and site settings.</p>

        {/* User Info */}
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
          <strong>User:</strong> {user?.name || user?.email}
          <br />
          <button
            onClick={logout}
            style={{
              marginTop: '10px',
              padding: '8px 15px',
              backgroundColor: '#ff4d4f',
              border: 'none',
              borderRadius: '4px',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>

        {/* Delete Account Section */}
        <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#fff3f3', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '10px', color: '#d9534f' }}>Delete Account</h3>
          <input
            type="email"
            placeholder="Enter your email to delete"
            value={emailToDelete}
            onChange={(e) => setEmailToDelete(e.target.value)}
            style={{
              padding: '8px',
              width: '100%',
              marginBottom: '10px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          />
          <button
            onClick={handleDelete}
            style={{
              padding: '8px 15px',
              backgroundColor: '#d9534f',
              border: 'none',
              borderRadius: '4px',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            Delete My Account
          </button>

          {deleteMessage && (
            <p style={{ marginTop: '10px', color: deleteMessage.includes('success') ? 'green' : 'red' }}>
              {deleteMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
