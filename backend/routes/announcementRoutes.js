const express = require('express');
const { listAnnouncements, createAnnouncement, updateAnnouncement, deleteAnnouncement } = require('../controllers/announcementController');
const protect = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, listAnnouncements);
router.post('/', protect, requireRole('admin'), createAnnouncement);
router.put('/:id', protect, requireRole('admin'), updateAnnouncement);
router.delete('/:id', protect, requireRole('admin'), deleteAnnouncement);

module.exports = router;
