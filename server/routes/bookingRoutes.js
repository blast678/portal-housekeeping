// server/routes/bookingRoutes.js
const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const {authMiddleware} = require('../middleware/authMiddleware');

// Protected routes
router.post('/', authMiddleware, bookingController.createBookingController);
router.get('/', authMiddleware, bookingController.getBookingByIdController);
router.put('/:id', authMiddleware, bookingController.updateBookingStatusController);
router.delete('/:id', authMiddleware, bookingController.deleteBookingController);

module.exports = router;
