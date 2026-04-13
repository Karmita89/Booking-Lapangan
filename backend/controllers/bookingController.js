const Booking = require('../models/Booking');
const { validationResult } = require('express-validator');

const createBooking = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { field_id, date, time_start, time_end } = req.body;
  const userId = req.user.id;

  try {
    const isAvailable = await Booking.checkAvailability(field_id, date, time_start, time_end);
    if (!isAvailable) return res.status(400).json({ message: 'Time slot not available' });

    const booking = await Booking.create(userId, field_id, date, time_start, time_end);
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.findByUserId(req.user.id);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getFieldAvailability = async (req, res) => {
  const { fieldId, date } = req.params;
  try {
    const bookings = await Booking.findByFieldAndDate(fieldId, date);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateBookingStatus = async (req, res) => {
  const { status } = req.body;
  try {
    const booking = await Booking.updateStatus(req.params.id, status);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createBooking, getUserBookings, getFieldAvailability, updateBookingStatus };