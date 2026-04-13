const express = require('express');
const { getFields, getField, createField, updateField, deleteField } = require('../controllers/fieldController');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth');
const { validateField } = require('../middleware/validation');

const router = express.Router();

router.get('/', getFields);
router.get('/:id', getField);
router.post('/', authenticateToken, authorizeAdmin, validateField, createField);
router.put('/:id', authenticateToken, authorizeAdmin, validateField, updateField);
router.delete('/:id', authenticateToken, authorizeAdmin, deleteField);

module.exports = router;