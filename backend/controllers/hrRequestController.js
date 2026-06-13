const Employee = require('../models/Employee');
const HRRequest = require('../models/HRRequest');

const currentEmployee = async (user) => {
  const employee = await Employee.findOne({ employeeId: user.employeeId });
  if (!employee) throw new Error('Employee profile not found');
  return employee;
};

const createHRRequest = async (req, res) => {
  const employee = await currentEmployee(req.user);
  const { requestType, subject, description, attachmentUrl } = req.body;
  if (!requestType || !subject || !description) {
    res.status(400);
    throw new Error('Request type, subject, and description are required');
  }
  const request = await HRRequest.create({
    employee: employee._id,
    employeeId: employee.employeeId,
    requestType,
    subject,
    description,
    attachmentUrl
  });
  res.status(201).json(request);
};

const myHRRequests = async (req, res) => {
  res.json(await HRRequest.find({ employeeId: req.user.employeeId }).sort({ submittedDate: -1 }));
};

const allHRRequests = async (req, res) => {
  res.json(await HRRequest.find().populate('employee').sort({ submittedDate: -1 }));
};

const updateHRRequestStatus = async (req, res) => {
  const request = await HRRequest.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, adminComment: req.body.adminComment || '' },
    { new: true, runValidators: true }
  );
  if (!request) {
    res.status(404);
    throw new Error('HR request not found');
  }
  res.json(request);
};

module.exports = { createHRRequest, myHRRequests, allHRRequests, updateHRRequestStatus };
