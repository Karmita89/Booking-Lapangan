const pool = require('../config/database');

class Field {
  static async create(name, type, price) {
    const query = 'INSERT INTO fields (name, type, price) VALUES ($1, $2, $3) RETURNING *';
    const values = [name, type, price];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findAll() {
    const query = 'SELECT * FROM fields';
    const result = await pool.query(query);
    return result.rows;
  }

  static async findById(id) {
    const query = 'SELECT * FROM fields WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async update(id, name, type, price) {
    const query = 'UPDATE fields SET name = $1, type = $2, price = $3 WHERE id = $4 RETURNING *';
    const values = [name, type, price, id];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async delete(id) {
    const query = 'DELETE FROM fields WHERE id = $1';
    await pool.query(query, [id]);
  }

  static async search(type) {
    const query = 'SELECT * FROM fields WHERE type ILIKE $1';
    const result = await pool.query(query, [`%${type}%`]);
    return result.rows;
  }
}

module.exports = Field;