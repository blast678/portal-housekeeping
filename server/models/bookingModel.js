// server/models/bookingModel.js
const db = require('../config/db');

// CREATE booking
async function createBooking({ user_id, service_id, booking_date, status }) {
  const [result] = await db.query(
    'INSERT INTO Bookings (user_id, service_id, booking_date, status) VALUES (?, ?, ?, ?)',
    [user_id, service_id, booking_date, status]
  );
  return result;
}

// READ all bookings of a user
async function getUserBookings(user_id) {
  const [rows] = await db.query(
    `SELECT b.id, s.name as service, b.booking_date, b.status
     FROM Bookings b
     JOIN Services s ON b.service_id = s.id
     WHERE b.user_id = ?`,
    [user_id]
  );
  return rows;
}

// UPDATE booking status
async function updateBookingStatus(bookingId, status) {
  const [result] = await db.query(
    'UPDATE Bookings SET status = ? WHERE id = ?',
    [status, bookingId]
  );
  return result;
}

// DELETE booking
async function deleteBooking(id) {
  const [result] = await db.query('DELETE FROM Bookings WHERE id = ?', [id]);
  return result;
}

module.exports = { createBooking, getUserBookings, updateBookingStatus, deleteBooking };
