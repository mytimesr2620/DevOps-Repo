const express = require('express');
const { createLeave, myLeaves, allLeaves, updateLeaveStatus } = require('../controllers/leaveController');
const protect = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, requireRole('employee'), createLeave);
router.get('/my', protect, requireRole('employee'), myLeaves);
router.get('/', protect, requireRole('admin'), allLeaves);
router.patch('/:id/status', protect, requireRole('admin'), updateLeaveStatus);

module.exports = router;
