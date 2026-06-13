const express = require('express');
const { listDocuments, createDocument, updateDocument, deleteDocument } = require('../controllers/documentController');
const protect = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, listDocuments);
router.post('/', protect, requireRole('admin'), createDocument);
router.put('/:id', protect, requireRole('admin'), updateDocument);
router.delete('/:id', protect, requireRole('admin'), deleteDocument);

module.exports = router;
