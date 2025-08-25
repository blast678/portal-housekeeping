// src/pages/Dashboard.jsx
import React from "react";
import "../styles/Dashboard.css"; // optional for styling
import Navbar from '../components/Navbar'; 

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Navbar/>
      {/* Welcome Section */}
      <div className="welcome-box">
        <h1>Welcome to Your Dashboard</h1>
        <p>Manage your housekeeping services with ease.</p>
      </div>

      {/* Quick Stats */}
      <div className="stats-section">
        <div className="stat-card">
          <h2>5</h2>
          <p>Total Bookings</p>
        </div>
        <div className="stat-card">
          <h2>2</h2>
          <p>Pending Services</p>
        </div>
        <div className="stat-card">
          <h2>3</h2>
          <p>Completed Tasks</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="actions-section">
        <button className="action-btn">📅 Book a Service</button>
        <button className="action-btn">🧹 View Services</button>
        <button className="action-btn">📞 Contact Support</button>
      </div>

      {/* Upcoming Services */}
      <div className="upcoming-section">
        <h2>Upcoming Bookings</h2>
        <ul>
          <li>Vacuum Cleaning - 16 Aug 2025</li>
          <li>Mopping - 18 Aug 2025</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
