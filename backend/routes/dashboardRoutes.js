const express = require('express');
const { employeeDashboard, adminDashboard } = require('../controllers/dashboardController');
const protect = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/employee', protect, requireRole('employee'), employeeDashboard);
router.get('/admin', protect, requireRole('admin'), adminDashboard);

module.exports = router;
