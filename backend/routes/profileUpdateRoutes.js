const express = require('express');
const { createProfileUpdate, myProfileUpdates, allProfileUpdates, updateProfileUpdateStatus } = require('../controllers/profileUpdateController');
const protect = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, requireRole('employee'), createProfileUpdate);
router.get('/my', protect, requireRole('employee'), myProfileUpdates);
router.get('/', protect, requireRole('admin'), allProfileUpdates);
router.patch('/:id/status', protect, requireRole('admin'), updateProfileUpdateStatus);

module.exports = router;
