const express = require('express');
const { listEmployees, getEmployee, createEmployee, updateEmployee, deactivateEmployee } = require('../controllers/employeeController');
const protect = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(protect, requireRole('admin'));
router.route('/').get(listEmployees).post(createEmployee);
router.route('/:id').get(getEmployee).put(updateEmployee);
router.patch('/:id/deactivate', deactivateEmployee);

module.exports = router;
