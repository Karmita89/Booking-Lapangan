import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BookingForm = () => {
  const [fields, setFields] = useState([]);
  const [fieldId, setFieldId] = useState('');
  const [date, setDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);

  const slots = [];
  for (let hour = 8; hour < 22; hour++) {
    slots.push(`${hour.toString().padStart(2, '0')}:00`);
  }

  function overlaps(start1, end1, start2, end2) {
    return start1 < end2 && end1 > start2;
  }

  useEffect(() => {
    const fetchFields = async () => {
      const res = await axios.get('/api/fields');
      setFields(res.data);
    };
    fetchFields();
  }, []);

  const checkAvailability = async () => {
    if (fieldId && date) {
      const res = await axios.get(`/api/bookings/availability/${fieldId}/${date}`);
      const bookings = res.data;
      const avail = slots.filter(slot => {
        const start = slot;
        const end = `${(parseInt(slot.split(':')[0]) + 1).toString().padStart(2, '0')}:00`;
        return !bookings.some(b => overlaps(b.time_start, b.time_end, start, end));
      });
      setAvailableSlots(avail);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      alert('Please select a time slot');
      return;
    }
    const time_start = selectedSlot;
    const time_end = `${(parseInt(selectedSlot.split(':')[0]) + 1).toString().padStart(2, '0')}:00`;
    const token = localStorage.getItem('token');
    try {
      await axios.post('/api/bookings', { field_id: fieldId, date, time_start, time_end }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Booking created');
      setAvailableSlots([]);
      setSelectedSlot('');
    } catch (err) {
      alert('Booking failed');
    }
  };

  return (
    <div>
      <h2>Book a Sports Field</h2>
      <form onSubmit={handleSubmit}>
        <select value={fieldId} onChange={(e) => setFieldId(e.target.value)} required>
          <option value="">Select a Field</option>
          {fields.map(field => <option key={field.id} value={field.id}>{field.name} ({field.type})</option>)}
        </select>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        <button type="button" onClick={checkAvailability}>Check Availability</button>
        {availableSlots.length > 0 && (
          <div>
            <label>Select Time Slot:</label>
            <select value={selectedSlot} onChange={(e) => setSelectedSlot(e.target.value)} required>
              <option value="">Choose a slot</option>
              {availableSlots.map(slot => <option key={slot} value={slot}>{slot} - {(parseInt(slot.split(':')[0]) + 1).toString().padStart(2, '0')}:00</option>)}
            </select>
          </div>
        )}
        <button type="submit">Book Now</button>
      </form>
    </div>
  );
};

export default BookingForm;