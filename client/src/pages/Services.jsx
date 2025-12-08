import React, { useEffect, useState, useContext } from "react";
import api from '../api/api';
import Navbar from "../components/Navbar";
import { AuthContext } from '../context/AuthContext';
import BookingForm from '../components/BookingForm';

const Services = () => {
  const { user } = useContext(AuthContext);

  const role = user?.role || 'customer';
  const normalizedRole = role.toLowerCase();
  const canManage = normalizedRole === 'admin' || normalizedRole === 'provider';

  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ title: "", price: "", time_req: "" });
  const [editingId, setEditingId] = useState(null);

  // Booking modal state
  const [bookingService, setBookingService] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  // Function to get appropriate image based on service title
  const getServiceImage = (title) => {
    const lowerTitle = title.toLowerCase();
    
    // Cleaning services
    if (lowerTitle.includes('clean') || lowerTitle.includes('housekeeping') || lowerTitle.includes('maid')) {
      return 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&q=80';
    }
    // Plumbing
    if (lowerTitle.includes('plumb') || lowerTitle.includes('pipe') || lowerTitle.includes('water')) {
      return 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=500&q=80';
    }
    // Electrical
    if (lowerTitle.includes('electric') || lowerTitle.includes('wiring') || lowerTitle.includes('light')) {
      return 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=500&q=80';
    }
    // Painting
    if (lowerTitle.includes('paint') || lowerTitle.includes('color')) {
      return 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=500&q=80';
    }
    // Carpentry
    if (lowerTitle.includes('carpen') || lowerTitle.includes('wood') || lowerTitle.includes('furniture')) {
      return 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500&q=80';
    }
    // Gardening/Landscaping
    if (lowerTitle.includes('garden') || lowerTitle.includes('lawn') || lowerTitle.includes('landscape')) {
      return 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=500&q=80';
    }
    // AC/HVAC
    if (lowerTitle.includes('ac') || lowerTitle.includes('air condition') || lowerTitle.includes('hvac') || lowerTitle.includes('cooling')) {
      return 'https://images.unsplash.com/photo-1631545806609-4b0c4f7a4b6f?w=500&q=80';
    }
    // Pest Control
    if (lowerTitle.includes('pest') || lowerTitle.includes('termite') || lowerTitle.includes('insect')) {
      return 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=500&q=80';
    }
    // Appliance Repair
    if (lowerTitle.includes('appliance') || lowerTitle.includes('repair') || lowerTitle.includes('fix')) {
      return 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500&q=80';
    }
    // Laundry
    if (lowerTitle.includes('laundry') || lowerTitle.includes('wash') || lowerTitle.includes('iron')) {
      return 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=500&q=80';
    }
    // Cooking/Chef
    if (lowerTitle.includes('cook') || lowerTitle.includes('chef') || lowerTitle.includes('meal')) {
      return 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500&q=80';
    }
    // Default housekeeping image
    return 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=500&q=80';
  };

  // Fetch services from backend
  const fetchServices = async () => {
    try {
      const res = await api.get('/services');
      setServices(res.data);
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: form.title.trim(),
        price: parseFloat(form.price),
        time_req: form.time_req.trim(),
      };
      if (editingId) {
        await api.put(`/services/${editingId}`, payload);
      } else {
        await api.post('/services', payload);
      }
      setForm({ title: '', price: '', time_req: '' });
      setEditingId(null);
      fetchServices();
    } catch (err) {
      console.error('Error saving service:', err);
    }
  };

  const handleEdit = (service) => {
    setForm({
      title: service.title,
      price: service.price,
      time_req: service.time_req,
    });
    setEditingId(service.id);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/services/${id}`);
      fetchServices();
    } catch (error) {
      console.error("Error deleting service:", error);
    }
  };

  const handleBook = (service) => {
    setBookingService(service);
  };

  const handleBookingSubmit = async (bookingData) => {
    console.log("Booking data to submit:", bookingData);
    try {
      setBookingLoading(true);
      const response = await api.post('/bookings', bookingData);
      console.log("Booking API success response:", response);
      alert(`Booking successful for service "${bookingData.service_id}"`);
      setBookingService(null);
    } catch (error) {
      if (error.response) {
        console.error("Booking API error response data:", error.response.data);
        console.error("Booking API error response status:", error.response.status);
        alert(`Booking failed: ${error.response.data.message || "Server error"}`);
      } else if (error.request) {
        console.error("Booking API no response received:", error.request);
        alert('Booking failed: no response from server');
      } else {
        console.error("Booking API setup error:", error.message);
        alert(`Booking failed: ${error.message}`);
      }
    } finally {
      setBookingLoading(false);
    }
  };

  const handleBookingCancel = () => {
    setBookingService(null);
  };

  return (
    <>
      <Navbar />
      <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
        
        {/* Header */}
        <header style={{ borderBottom: '1px solid #e5e7eb', backgroundColor: 'white' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 16px' }}>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>
              {canManage ? 'Manage Services' : 'Our Services'}
            </h1>
            <p style={{ color: '#6b7280', fontSize: '16px' }}>
              {canManage ? 'Add, edit, or remove services from the portal' : 'Browse our available services and book your appointment'}
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
          
          {/* Admin Form */}
          {canManage && (
            <div style={{ 
              backgroundColor: 'white', 
              borderRadius: '12px', 
              padding: '24px', 
              marginBottom: '32px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>
                {editingId ? 'Edit Service' : 'Add New Service'}
              </h2>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
                      Service Name
                    </label>
                    <input
                      type="text"
                      name="title"
                      placeholder="e.g., House Cleaning"
                      value={form.title}
                      onChange={handleChange}
                      style={{ 
                        width: '100%', 
                        padding: '10px 12px', 
                        borderRadius: '8px', 
                        border: '1px solid #d1d5db',
                        fontSize: '14px'
                      }}
                      required
                    />
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
                        Price (₹)
                      </label>
                      <input
                        type="number"
                        name="price"
                        placeholder="120"
                        value={form.price}
                        onChange={handleChange}
                        style={{ 
                          width: '100%', 
                          padding: '10px 12px', 
                          borderRadius: '8px', 
                          border: '1px solid #d1d5db',
                          fontSize: '14px'
                        }}
                        required
                      />
                    </div>
                    
                    <div>
                      <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
                        Duration
                      </label>
                      <input
                        type="text"
                        name="time_req"
                        placeholder="e.g., 3 hours"
                        value={form.time_req}
                        onChange={handleChange}
                        style={{ 
                          width: '100%', 
                          padding: '10px 12px', 
                          borderRadius: '8px', 
                          border: '1px solid #d1d5db',
                          fontSize: '14px'
                        }}
                        required
                      />
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                    <button
                      type="submit"
                      style={{ 
                        backgroundColor: '#2563eb', 
                        color: 'white', 
                        padding: '10px 24px', 
                        borderRadius: '8px', 
                        border: 'none', 
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '500'
                      }}
                    >
                      {editingId ? 'Update Service' : 'Add Service'}
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setForm({ title: "", price: "", time_req: "" });
                        }}
                        style={{ 
                          backgroundColor: '#6b7280', 
                          color: 'white', 
                          padding: '10px 24px', 
                          borderRadius: '8px', 
                          border: 'none', 
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: '500'
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Services Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
            gap: '24px' 
          }}>
            {services.map((service) => (
              <div 
                key={service.id} 
                style={{ 
                  backgroundColor: 'white',
                  borderRadius: '12px', 
                  overflow: 'hidden',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  transition: 'box-shadow 0.2s',
                  border: '1px solid #e5e7eb'
                }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}
              >
                {/* Service Image */}
                <div style={{ 
                  height: '200px', 
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <img 
                    src={getServiceImage(service.title)}
                    alt={service.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  {/* Gradient overlay for better text readability if needed */}
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '50%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)',
                    pointerEvents: 'none'
                  }} />
                </div>
                
                {/* Service Content */}
                <div style={{ padding: '20px' }}>
                  <h2 style={{ 
                    fontSize: '20px', 
                    fontWeight: '600', 
                    marginBottom: '8px',
                    color: '#111827'
                  }}>
                    {service.title}
                  </h2>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>
                        ₹{service.price}
                      </span>
                    </div>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '4px',
                      color: '#6b7280',
                      fontSize: '14px'
                    }}>
                      <span>⏱</span>
                      <span>{service.time_req}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {canManage ? (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        onClick={() => handleEdit(service)} 
                        style={{ 
                          flex: 1,
                          backgroundColor: '#fbbf24', 
                          color: 'white', 
                          padding: '10px', 
                          borderRadius: '8px', 
                          border: 'none', 
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: '500'
                        }}
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(service.id)} 
                        style={{ 
                          flex: 1,
                          backgroundColor: '#dc2626', 
                          color: 'white', 
                          padding: '10px', 
                          borderRadius: '8px', 
                          border: 'none', 
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: '500'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleBook(service)}
                      style={{ 
                        width: '100%',
                        backgroundColor: '#16a34a', 
                        color: 'white', 
                        padding: '12px', 
                        borderRadius: '8px', 
                        border: 'none', 
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '500'
                      }}
                    >
                      Book Now
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {services.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              padding: '64px 16px',
              color: '#6b7280'
            }}>
              <p style={{ fontSize: '18px' }}>No services available yet.</p>
              {canManage && <p style={{ marginTop: '8px' }}>Add your first service above!</p>}
            </div>
          )}
        </main>

        {/* BookingForm Modal */}
        {bookingService && (
          <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <BookingForm
              service={bookingService}
              onSubmit={handleBookingSubmit}
              onCancel={handleBookingCancel}
              loading={bookingLoading}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default Services;
