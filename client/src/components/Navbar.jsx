// src/components/Navbar.jsx
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#282c34',
      padding: '10px 20px',
      color: '#fff',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      {/* Left Menu */}
      <div style={{ display: 'flex', gap: '15px' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
        <Link to="/services" style={{ color: '#fff', textDecoration: 'none' }}>Services</Link>
        <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none' }}>Dashboard</Link>
        <Link to="/settings" style={{ color: '#fff', textDecoration: 'none' }}>Settings</Link>
      </div>

      {/* Right User Info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        {user && <span>{user.name || user.email}</span>}
        {user && (
          <button
            onClick={logout}
            style={{
              padding: '5px 10px',
              backgroundColor: '#ff4d4f',
              border: 'none',
              borderRadius: '4px',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
