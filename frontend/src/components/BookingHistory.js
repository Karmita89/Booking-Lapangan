import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/bookings', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(res.data);
    };
    fetchBookings();
  }, []);

  return (
    <div>
      <h2>Your Booking History</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <ul>
          {bookings.map(booking => (
            <li key={booking.id}>
              <strong>{booking.field_name}</strong> ({booking.type}) - {booking.date} from {booking.time_start} to {booking.time_end} - Status: {booking.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BookingHistory;