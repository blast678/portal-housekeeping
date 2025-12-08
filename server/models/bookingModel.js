const db = require('../config/db');

// CREATE booking
async function createBooking({
  customer_id,
  service_id,
  scheduled_at,    // 'YYYY-MM-DD'
  time_slot,       // e.g. '9-11AM', as string from dropdown
  location,        // string, required (was notes)
  contact_number,  // string, required
  status = 'pending'
}) {
  const sql = `
    INSERT INTO bookings (
      customer_id, 
      service_id, 
      scheduled_at, 
      time_slot, 
      location,
      contact_number, 
      status
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  const [result] = await db.query(sql, [
    customer_id, service_id, scheduled_at, time_slot, location, contact_number, status
  ]);
  return result;
}
  
// Get all bookings (Admins/Providers)
async function getAllBookings() {
  const sql = `
    SELECT 
      b.*,
      s.title as service_title,
      u.name as customer_name,
      u.email as customer_email
    FROM bookings b
    LEFT JOIN services s ON b.service_id = s.id
    LEFT JOIN users u ON b.customer_id = u.id
    ORDER BY b.scheduled_at DESC
  `;
  const [rows] = await db.query(sql);
  return rows;
}

// Get bookings for a specific customer
async function getBookingsByCustomerId(customerId) {
  const sql = `
    SELECT 
      b.*,
      s.title as service_title
    FROM bookings b
    LEFT JOIN services s ON b.service_id = s.id
    WHERE b.customer_id = ?
    ORDER BY b.scheduled_at DESC
  `;
  const [rows] = await db.query(sql, [customerId]);
  return rows;
}

// Update status
async function updateBookingStatus(bookingId, status) {
  const sql = `UPDATE bookings SET status = ? WHERE id = ?`;
  const [result] = await db.query(sql, [status, bookingId]);
  return result;
}

// Delete booking by ID
async function deleteBooking(booking_id) {
  const sql = `DELETE FROM bookings WHERE id = ?`;
  const [result] = await db.query(sql, [booking_id]);
  return result;
}

// Get booking by booking id
async function getBookingById(booking_id) {
  const sql = `SELECT * FROM bookings WHERE id = ?`;
  const [rows] = await db.query(sql, [booking_id]);
  return rows[0] || null;
}

// Optionally, get role by user id (else remove if not used)
async function getRoleById(user_id) {
  const sql = `SELECT role FROM users WHERE id = ?`;
  const [rows] = await db.query(sql, [user_id]);
  if (rows.length === 0) return null;
  return rows[0].role;
}

module.exports = {
  createBooking,
  getAllBookings,
  getBookingsByCustomerId,
  updateBookingStatus,
  deleteBooking,
  getBookingById,
  getRoleById,
};
