const express = require('express');
const { createTicket, myTickets, allTickets, updateTicketStatus } = require('../controllers/itTicketController');
const protect = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, requireRole('employee'), createTicket);
router.get('/my', protect, requireRole('employee'), myTickets);
router.get('/', protect, requireRole('admin'), allTickets);
router.patch('/:id/status', protect, requireRole('admin'), updateTicketStatus);

module.exports = router;
