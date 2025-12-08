const {
  createBooking,
  getAllBookings,
  getBookingsByCustomerId,
  updateBookingStatus,
  deleteBooking,
  getBookingById,
  getRoleById
} = require('../models/bookingModel');

// Create a new booking
async function createBookingController(req, res) {
  try {
    const customer_id = req.user.id;
    const {
      service_id,
      scheduled_at,   // e.g. "2025-12-12"
      time_slot,      // e.g. "9-11AM"
      location,
      contact_number  // e.g. "+91 9876543210"
    } = req.body;

    // Basic validation
    if (!service_id || !scheduled_at || !time_slot || !contact_number) {
      return res.status(400).json({ message: 'Service, date, time slot, and contact number are required.' });
    }

    // Optionally: validate date >= today, valid slot, valid contact, etc.
    const today = new Date().toISOString().slice(0, 10);
    if (scheduled_at < today) {
      return res.status(400).json({ message: "Date can't be in the past." });
    }

    // Insert booking
    const result = await createBooking({
      customer_id,
      service_id,
      scheduled_at,
      time_slot,
      location,
      contact_number
    });

    res.status(201).json({
      message: 'Booking created successfully',
      bookingId: result.insertId,
    });
  } catch (error) {
    console.error('Error in createBookingController:', error);
    res.status(500).json({ message: 'Failed to create booking' });
  }
}


// Get bookings based on user role
async function getBookingByIdController(req, res) {
  try {
    const userId = req.user.id;
    const userRole = req.user.role.toLowerCase();

    let bookings;
    if (userRole === 'admin' || userRole === 'provider') {
      bookings = await getAllBookings();
    } else {
      bookings = await getBookingsByCustomerId(userId); // This is now correctly imported
    }

    res.status(200).json(bookings);
  } catch (error) {
    console.error('Error in getBookingByIdController:', error);
    res.status(500).json({ message: 'Failed to fetch bookings' });
  }
}

// Update booking status
async function updateBookingStatusController(req, res) {
  try {
    const bookingId = req.params.id;
    const { status } = req.body;

    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    await updateBookingStatus(bookingId, status);

    res.status(200).json({ message: 'Booking status updated successfully' });
  } catch (error) {
    console.error('Error in updateBookingStatusController:', error);
    res.status(500).json({ message: 'Failed to update booking status' });
  }
}

// Delete booking
async function deleteBookingController(req, res) {
  try {
    const id = req.user.id;
    const role = await getRoleById(id);
    const booking_id = req.params.id;
    const booking = await getBookingById(booking_id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.customer_id !== id && role === 'customer') {
      return res.status(403).json({ message: 'Not authorized to modify this booking' });
    }
    const result = await deleteBooking(booking_id);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    return res.status(200).json({ message: 'Booking deleted successfully' });
  } catch (error) {
    console.error('Error in deleteBookingController: ', error);
    res.status(500).json({ message: 'Failed to delete bookings' });
  }
}

module.exports = {
  createBookingController,
  getBookingByIdController,
  updateBookingStatusController,
  deleteBookingController,
};
