const express = require('express');
const { createHRRequest, myHRRequests, allHRRequests, updateHRRequestStatus } = require('../controllers/hrRequestController');
const protect = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, requireRole('employee'), createHRRequest);
router.get('/my', protect, requireRole('employee'), myHRRequests);
router.get('/', protect, requireRole('admin'), allHRRequests);
router.patch('/:id/status', protect, requireRole('admin'), updateHRRequestStatus);

module.exports = router;
