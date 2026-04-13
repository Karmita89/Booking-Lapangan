const Field = require('../models/Field');
const { validationResult } = require('express-validator');

const getFields = async (req, res) => {
  try {
    const { type } = req.query;
    let fields;
    if (type) {
      fields = await Field.search(type);
    } else {
      fields = await Field.findAll();
    }
    res.json(fields);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getField = async (req, res) => {
  try {
    const field = await Field.findById(req.params.id);
    if (!field) return res.status(404).json({ message: 'Field not found' });
    res.json(field);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createField = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, type, price } = req.body;
  try {
    const field = await Field.create(name, type, price);
    res.status(201).json(field);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateField = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, type, price } = req.body;
  try {
    const field = await Field.update(req.params.id, name, type, price);
    if (!field) return res.status(404).json({ message: 'Field not found' });
    res.json(field);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteField = async (req, res) => {
  try {
    await Field.delete(req.params.id);
    res.json({ message: 'Field deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getFields, getField, createField, updateField, deleteField };