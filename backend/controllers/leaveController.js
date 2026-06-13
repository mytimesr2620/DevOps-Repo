const Employee = require('../models/Employee');
const LeaveRequest = require('../models/LeaveRequest');

const getCurrentEmployee = async (user) => {
  const employee = await Employee.findOne({ employeeId: user.employeeId });
  if (!employee) throw new Error('Employee profile not found');
  return employee;
};

const calculateDays = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return Math.max(1, Math.ceil((end - start) / 86400000) + 1);
};

const createLeave = async (req, res) => {
  const employee = await getCurrentEmployee(req.user);
  const { leaveType, startDate, endDate, reason } = req.body;
  if (!leaveType || !startDate || !endDate || !reason) {
    res.status(400);
    throw new Error('All leave fields are required');
  }
  const leave = await LeaveRequest.create({
    employee: employee._id,
    employeeId: employee.employeeId,
    leaveType,
    startDate,
    endDate,
    numberOfDays: calculateDays(startDate, endDate),
    reason
  });
  res.status(201).json(leave);
};

const myLeaves = async (req, res) => {
  res.json(await LeaveRequest.find({ employeeId: req.user.employeeId }).sort({ submittedDate: -1 }));
};

const allLeaves = async (req, res) => {
  res.json(await LeaveRequest.find().populate('employee').sort({ submittedDate: -1 }));
};

const updateLeaveStatus = async (req, res) => {
  const leave = await LeaveRequest.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, adminComment: req.body.adminComment || '' },
    { new: true, runValidators: true }
  );
  if (!leave) {
    res.status(404);
    throw new Error('Leave request not found');
  }
  res.json(leave);
};

module.exports = { createLeave, myLeaves, allLeaves, updateLeaveStatus };
