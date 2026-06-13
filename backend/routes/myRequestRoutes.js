const express = require('express');
const { myRequests } = require('../controllers/myRequestController');
const protect = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, requireRole('employee'), myRequests);

module.exports = router;
