    require('dotenv').config();         // If you use dotenv
const { createBooking, getBookingsByCustomer } = require('./models/bookingModel');
async function testCreateBooking() {
  try {
    const result = await createBooking({
      customer_id: 10,                  // Use valid test customer ID
      service_id: 113,                 // Valid service ID
      scheduled_at: '2025-09-10 10:30:00',
      notes: 'Test booking note'
    });
    console.log('Booking created:', result);
  } catch (error) {
    console.error('Error creating booking:', error);
  }
}

async function testGetBookings() {
  try {
    const bookings = await getBookingsByCustomer(10);
    console.log('Bookings for customer:', bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
  }
}

// Run tests
(async () => {
  await testCreateBooking();
  await testGetBookings();
  process.exit(0);   // Exit after tests
})();
