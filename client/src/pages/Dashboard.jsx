// src/pages/Dashboard.jsx
import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import api from '../api/api';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0
  });
  const [loading, setLoading] = useState(true);

  const role = user?.role?.toLowerCase() || 'customer';

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/bookings');
      const bookingsData = response.data;
      
      setBookings(bookingsData);
      
      // Calculate stats
      const statsData = {
        total: bookingsData.length,
        pending: bookingsData.filter(b => b.status === 'pending').length,
        confirmed: bookingsData.filter(b => b.status === 'confirmed').length,
        completed: bookingsData.filter(b => b.status === 'completed').length,
        cancelled: bookingsData.filter(b => b.status === 'cancelled').length
      };
      
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      await api.put(`/bookings/${bookingId}`, { status: newStatus });
      alert(`Booking status updated to ${newStatus}`);
      fetchDashboardData(); // Refresh data
    } catch (error) {
      console.error('Error updating booking status:', error);
      alert('Failed to update booking status');
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      await handleStatusUpdate(bookingId, 'cancelled');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f59e0b',
      confirmed: '#3b82f6',
      completed: '#10b981',
      cancelled: '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: '⏳',
      confirmed: '✅',
      completed: '✔',
      cancelled: '❌'
    };
    return icons[status] || '📋';
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ textAlign: 'center', padding: '100px', fontSize: '18px', color: '#6b7280' }}>
          Loading dashboard...
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
        
        {/* Header */}
        <div style={{ backgroundColor: 'white', borderBottom: '1px solid #e5e7eb' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 16px' }}>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>
              {role === 'admin' ? '📊 Admin Dashboard' : 
               role === 'provider' ? '🛠 Provider Dashboard' : 
               '👤 My Dashboard'}
            </h1>
            <p style={{ color: '#6b7280', fontSize: '16px' }}>
              Welcome back, {user?.name || user?.email}!
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
          
          {/* Stats Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '20px',
            marginBottom: '32px'
          }}>
            <div style={{ 
              backgroundColor: 'white', 
              padding: '24px', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#2563eb', marginBottom: '8px' }}>
                {stats.total}
              </div>
              <div style={{ color: '#6b7280', fontSize: '14px' }}>Total Bookings</div>
            </div>

            <div style={{ 
              backgroundColor: 'white', 
              padding: '24px', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#f59e0b', marginBottom: '8px' }}>
                {stats.pending}
              </div>
              <div style={{ color: '#6b7280', fontSize: '14px' }}>Pending</div>
            </div>

            <div style={{ 
              backgroundColor: 'white', 
              padding: '24px', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '8px' }}>
                {stats.confirmed}
              </div>
              <div style={{ color: '#6b7280', fontSize: '14px' }}>Confirmed</div>
            </div>

            <div style={{ 
              backgroundColor: 'white', 
              padding: '24px', 
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#10b981', marginBottom: '8px' }}>
                {stats.completed}
              </div>
              <div style={{ color: '#6b7280', fontSize: '14px' }}>Completed</div>
            </div>
          </div>

          {/* Bookings List */}
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            border: '1px solid #e5e7eb'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>
              {role === 'provider' ? 'Service Requests' : 'Booking History'}
            </h2>

            {bookings.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#6b7280', padding: '40px' }}>
                No bookings found
              </p>
            ) : (
              <div style={{ display: 'grid', gap: '16px' }}>
                {bookings.map((booking) => (
                  <div 
                    key={booking.id}
                    style={{
                      padding: '20px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '10px',
                      backgroundColor: '#fafafa',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div>
                        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>
                          {booking.service_title || `Service #${booking.service_id}`}
                        </h3>
                        <p style={{ color: '#6b7280', fontSize: '14px' }}>
                          Booking ID: #{booking.id}
                        </p>
                      </div>
                      <div style={{
                        padding: '6px 12px',
                        borderRadius: '20px',
                        backgroundColor: getStatusColor(booking.status) + '20',
                        color: getStatusColor(booking.status),
                        fontSize: '14px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        <span>{getStatusIcon(booking.status)}</span>
                        <span>{booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                      <div>
                        <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '2px' }}>Scheduled Date</p>
                        <p style={{ fontSize: '14px', fontWeight: '500' }}>
                          {new Date(booking.scheduled_at).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })}
                        </p>
                      </div>
                      
                      {role === 'admin' && (
                        <div>
                          <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '2px' }}>Customer</p>
                          <p style={{ fontSize: '14px', fontWeight: '500' }}>
                            {booking.customer_name || `Customer #${booking.customer_id}`}
                          </p>
                        </div>
                      )}

                      <div>
                        <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '2px' }}>Location</p>
                        <p style={{ fontSize: '14px', fontWeight: '500' }}>
                          {booking.notes?.substring(0, 50) || 'N/A'}...
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons Based on Role */}
                    <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                      {role === 'customer' && booking.status === 'pending' && (
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          style={{
                            padding: '8px 16px',
                            backgroundColor: '#ef4444',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '14px',
                            cursor: 'pointer',
                            fontWeight: '500'
                          }}
                        >
                          Cancel Booking
                        </button>
                      )}

                      {role === 'provider' && booking.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                            style={{
                              padding: '8px 16px',
                              backgroundColor: '#10b981',
                              color: 'white',
                              border: 'none',
                              borderRadius: '6px',
                              fontSize: '14px',
                              cursor: 'pointer',
                              fontWeight: '500'
                            }}
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                            style={{
                              padding: '8px 16px',
                              backgroundColor: '#ef4444',
                              color: 'white',
                              border: 'none',
                              borderRadius: '6px',
                              fontSize: '14px',
                              cursor: 'pointer',
                              fontWeight: '500'
                            }}
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {role === 'provider' && booking.status === 'confirmed' && (
                        <button
                          onClick={() => handleStatusUpdate(booking.id, 'completed')}
                          style={{
                            padding: '8px 16px',
                            backgroundColor: '#3b82f6',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '14px',
                            cursor: 'pointer',
                            fontWeight: '500'
                          }}
                        >
                          Mark as Completed
                        </button>
                      )}

                      {role === 'admin' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                            style={{
                              padding: '8px 16px',
                              backgroundColor: '#3b82f6',
                              color: 'white',
                              border: 'none',
                              borderRadius: '6px',
                              fontSize: '14px',
                              cursor: 'pointer',
                              fontWeight: '500'
                            }}
                            disabled={booking.status === 'confirmed' || booking.status === 'completed'}
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(booking.id, 'completed')}
                            style={{
                              padding: '8px 16px',
                              backgroundColor: '#10b981',
                              color: 'white',
                              border: 'none',
                              borderRadius: '6px',
                              fontSize: '14px',
                              cursor: 'pointer',
                              fontWeight: '500'
                            }}
                            disabled={booking.status === 'completed'}
                          >
                            Complete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
