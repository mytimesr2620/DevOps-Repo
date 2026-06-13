const express = require('express');
const { listHolidays, createHoliday, updateHoliday, deleteHoliday } = require('../controllers/holidayController');
const protect = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, listHolidays);
router.post('/', protect, requireRole('admin'), createHoliday);
router.put('/:id', protect, requireRole('admin'), updateHoliday);
router.delete('/:id', protect, requireRole('admin'), deleteHoliday);

module.exports = router;
