// src/pages/Dashboard.jsx
import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/api';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // fetch protected profile
    async function fetchProfile() {
      try {
        const res = await api.get('/protected/profile'); // api includes Authorization header after login
        setProfile(res.data.user);
      } catch (err) {
        console.error('Profile fetch error', err);
      }
    }
    fetchProfile();
  }, []);

  return (
    <div style={{ maxWidth: 640, margin: '30px auto' }}>
      <h1>Dashboard</h1>
      <p>Welcome, {user?.name || user?.email}</p>
      {profile && (
        <div>
          <h3>Profile from server (decoded token):</h3>
          <pre>{JSON.stringify(profile, null, 2)}</pre>
        </div>
      )}
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;
