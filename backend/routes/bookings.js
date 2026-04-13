const express = require('express');
const { createBooking, getUserBookings, getFieldAvailability, updateBookingStatus } = require('../controllers/bookingController');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth');
const { validateBooking } = require('../middleware/validation');

const router = express.Router();

router.post('/', authenticateToken, validateBooking, createBooking);
router.get('/', authenticateToken, getUserBookings);
router.get('/availability/:fieldId/:date', getFieldAvailability);
router.put('/:id/status', authenticateToken, authorizeAdmin, updateBookingStatus);

module.exports = router;