const bcrypt = require('bcryptjs');
const Employee = require('../models/Employee');
const User = require('../models/User');

const listEmployees = async (req, res) => {
  const search = req.query.search || '';
  const filter = search ? {
    $or: [
      { fullName: new RegExp(search, 'i') },
      { email: new RegExp(search, 'i') },
      { employeeId: new RegExp(search, 'i') },
      { department: new RegExp(search, 'i') }
    ]
  } : {};
  res.json(await Employee.find(filter).sort({ fullName: 1 }));
};

const getEmployee = async (req, res) => {
  const employee = await Employee.findById(req.params.id);
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }
  res.json(employee);
};

const createEmployee = async (req, res) => {
  const employee = await Employee.create(req.body);
  const existingUser = await User.findOne({ email: employee.email });
  if (!existingUser) {
    const password = await bcrypt.hash('employee123', 10);
    await User.create({
      name: employee.fullName,
      email: employee.email,
      password,
      role: 'employee',
      employeeId: employee.employeeId
    });
  }
  res.status(201).json(employee);
};

const updateEmployee = async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }
  await User.findOneAndUpdate({ employeeId: employee.employeeId }, { name: employee.fullName, email: employee.email });
  res.json(employee);
};

const deactivateEmployee = async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }
  await User.findOneAndUpdate({ employeeId: employee.employeeId }, { isActive: false });
  res.json(employee);
};

module.exports = { listEmployees, getEmployee, createEmployee, updateEmployee, deactivateEmployee };
