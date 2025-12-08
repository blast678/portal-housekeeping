import React, { useState } from 'react';

const TIME_SLOTS = [
  "9-11AM",
  "11AM-1PM",
  "1-3PM",
  "3-5PM",
  "5-7PM"
];

// Helper for setting today's date as the minimum booking date
const getToday = () => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const BookingForm = ({ service, onSubmit, onCancel, loading }) => {
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [address, setAddress] = useState('');
  const [contactNumber, setContactNumber] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!date || !timeSlot || !address || !contactNumber) {
      alert('Please fill in all fields.');
      return;
    }

    onSubmit({
      service_id: service.id,
      scheduled_at: date,     // only date, not date-time
      time_slot: timeSlot,
      location: address,
      contact_number: contactNumber,
    });
  };

  return (
    <div style={{
      background: "#fff",
      borderRadius: "18px",
      boxShadow: "0 14px 40px rgba(87, 90, 128, 0.14)",
      maxWidth: 640,
      width: '100%',
      padding: "0 0 32px 0",
      fontFamily: '"Segoe UI", Poppins, Arial, sans-serif',
      overflow: "hidden"
    }}>
      <div style={{
        background: "linear-gradient(120deg, #2a2e5f 68%,#ffd454ee 145%)",
        padding: "30px 38px",
        color: "#fff",
        borderRadius: "18px 18px 0 0",
        boxShadow: "0 6px 15px rgba(43,62,100,0.10)",
        position: "relative"
      }}>
        <div>
          <h2 style={{
            margin: "0 0 10px 0",
            fontSize: "29px",
            fontWeight: 800,
            letterSpacing: '-0.8px',
            color: "white",
            textShadow: "0 0 14px #ffd45450"
          }}>
            Book {service.title}
          </h2>
          <div style={{ display: "flex", gap: 32, fontSize: 18, opacity: 0.97 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 21 }}>💰</span>
              <strong style={{ color: "#FFD454" }}>₹{service.price}</strong>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 21 }}>⏱</span>
              <span>{service.time_req}</span>
            </div>
          </div>
        </div>
        <button
          onClick={onCancel}
          aria-label="Close booking form"
          type="button"
          style={{
            backgroundColor: "rgba(255,255,255,0.20)",
            border: "none",
            borderRadius: "50%",
            width: 42,
            height: 42,
            fontSize: 26,
            color: "#FFD454",
            cursor: "pointer",
            position: "absolute",
            top: 18,
            right: 26,
            transition: "background-color 0.2s"
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.4)"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)"}
        >✕</button>
      </div>
      <form onSubmit={handleSubmit} autoComplete="off" style={{
        display: 'grid',
        gap: 26,
        padding: '30px 38px 0 38px',
      }}>
        {/* Booking Date */}
        <div>
          <label style={{
            display: "block",
            fontWeight: 500,
            color: "#232532",
            marginBottom: 5
          }}>📅 Select Booking Date</label>
          <input
            type="date"
            value={date}
            min={getToday()}
            onChange={e => setDate(e.target.value)}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: 9,
              border: "1.7px solid #e4e7ef",
              fontSize: "1.05rem",
              fontFamily: "inherit",
              outline: "none",
              background: "#f8fafc",
              transition: "border-color 0.18s"
            }}
            onFocus={e => e.target.style.borderColor = "#ffd454"}
            onBlur={e => e.target.style.borderColor = "#e4e7ef"}
            required
          />
        </div>
        {/* Time Slot Dropdown */}
        <div>
          <label style={{
            display: "block",
            fontWeight: 500,
            color: "#232532",
            marginBottom: 5
          }}>🕑 Preferred Time Slot</label>
          <select
            value={timeSlot}
            onChange={e => setTimeSlot(e.target.value)}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: 9,
              border: "1.7px solid #e4e7ef",
              fontSize: "1.05rem",
              fontFamily: "inherit",
              outline: "none",
              background: "#f8fafc",
              transition: "border-color 0.18s"
            }}
            onFocus={e => e.target.style.borderColor = "#ffd454"}
            onBlur={e => e.target.style.borderColor = "#e4e7ef"}
            required
          >
            <option value="">Select time slot</option>
            {TIME_SLOTS.map(slot =>
              <option value={slot} key={slot}>{slot}</option>
            )}
          </select>
        </div>
        {/* Address */}
        <div>
          <label style={{
            display: "block",
            fontWeight: 500,
            color: "#232532",
            marginBottom: 5
          }}>📍 Address</label>
          <input
            type="text"
            placeholder="Enter your address"
            value={address}
            onChange={e => setAddress(e.target.value)}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: 9,
              border: "1.7px solid #e4e7ef",
              fontSize: "1.05rem",
              fontFamily: "inherit",
              outline: "none",
              background: "#f8fafc",
              transition: "border-color 0.18s"
            }}
            required
          />
        </div>
        {/* Contact Number */}
        <div>
          <label style={{
            display: "block",
            fontWeight: 500,
            color: "#232532",
            marginBottom: 5
          }}>📞 Contact Number</label>
          <input
            type="tel"
            placeholder="e.g. +91 98765 43210"
            value={contactNumber}
            onChange={e => setContactNumber(e.target.value)}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: 9,
              border: "1.7px solid #e4e7ef",
              fontSize: "1.05rem",
              fontFamily: "inherit",
              outline: "none",
              background: "#f8fafc",
              transition: "border-color 0.18s"
            }}
            pattern="^[0-9+\s()-]{8,16}$"
            title="Enter a valid phone number"
            required
          />
        </div>
        {/* Actions */}
        <div style={{ display: "flex", gap: 18, marginTop: 5 }}>
          <button
            type="button"
            onClick={onCancel}
            style={{
              flex: 1,
              borderRadius: 9,
              padding: '14px',
              border: '2px solid #ffd454',
              backgroundColor: '#fff8e1',
              color: '#6b4f00',
              fontSize: 17,
              fontWeight: 700,
              cursor: 'pointer',
              transition: "background 0.16s"
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#ffd454'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#fff8e1'}
          >Cancel</button>
          <button
            type="submit"
            disabled={loading}
            style={{
              flex: 2,
              borderRadius: 9,
              padding: '14px',
              border: 'none',
              color: '#181d2f',
              background: loading
                ? '#ffd45499'
                : 'linear-gradient(92deg,#ffd454 20%,#fff8e1 94%)',
              fontSize: 18,
              fontWeight: 800,
              boxShadow: '0 8px 20px #ffd45419',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: "background 0.16s"
            }}
            onMouseEnter={e => {
              if (!loading) e.currentTarget.style.background = '#ffd454';
            }}
            onMouseLeave={e => {
              if (!loading) e.currentTarget.style.background = 'linear-gradient(92deg,#ffd454 20%,#fff8e1 94%)';
            }}
          >
            {loading ? '⏳ Processing...' : '✓ Confirm Booking'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
