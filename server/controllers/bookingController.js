// server/controllers/bookingController.js
const bookingModel = require('../models/bookingModel');

async function createBooking(req, res) {
  try {
    const { service_id, booking_date } = req.body;
    const user_id = req.user.id; // comes from JWT middleware

    if (!service_id || !booking_date) {
      return res.status(400).json({ message: "service_id and booking_date are required" });
    }

    const result = await bookingModel.createBooking({
      user_id,
      service_id,
      booking_date,
      status: "Pending"
    });

    res.status(201).json({ message: "Booking created", bookingId: result.insertId });
  } catch (err) {
    console.error("Error creating booking:", err);
    res.status(500).json({ error: "Failed to create booking" });
  }
}

async function getUserBookings(req, res) {
  try {
    const user_id = req.user.id;
    const rows = await bookingModel.getUserBookings(user_id);
    res.json(rows);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
}

async function updateBooking(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const result = await bookingModel.updateBookingStatus(id, status);
    res.json({ message: "Booking updated", result });
  } catch (err) {
    res.status(500).json({ error: "Failed to update booking" });
  }
}

async function deleteBooking(req, res) {
  try {
    const { id } = req.params;
    const result = await bookingModel.deleteBooking(id);
    if (result.affectedRows === 0) return res.status(404).json({ error: "Booking not found" });
    res.json({ message: "Booking deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete booking" });
  }
}

module.exports = { createBooking, getUserBookings, updateBooking, deleteBooking };
