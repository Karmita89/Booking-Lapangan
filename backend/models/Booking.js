const pool = require('../config/database');

class Booking {
  static async create(userId, fieldId, date, timeStart, timeEnd, status = 'pending') {
    const query = 'INSERT INTO bookings (user_id, field_id, date, time_start, time_end, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *';
    const values = [userId, fieldId, date, timeStart, timeEnd, status];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findByUserId(userId) {
    const query = 'SELECT b.*, f.name as field_name, f.type FROM bookings b JOIN fields f ON b.field_id = f.id WHERE b.user_id = $1 ORDER BY b.date DESC';
    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  static async findByFieldAndDate(fieldId, date) {
    const query = 'SELECT * FROM bookings WHERE field_id = $1 AND date = $2 AND status != \'canceled\'';
    const result = await pool.query(query, [fieldId, date]);
    return result.rows;
  }

  static async updateStatus(id, status) {
    const query = 'UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *';
    const result = await pool.query(query, [status, id]);
    return result.rows[0];
  }

  static async checkAvailability(fieldId, date, timeStart, timeEnd) {
    const query = 'SELECT * FROM bookings WHERE field_id = $1 AND date = $2 AND status != \'canceled\' AND ((time_start < $4 AND time_end > $3))';
    const result = await pool.query(query, [fieldId, date, timeStart, timeEnd]);
    return result.rows.length === 0;
  }
}

module.exports = Booking;