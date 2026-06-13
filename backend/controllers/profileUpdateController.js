const Employee = require('../models/Employee');
const ProfileUpdateRequest = require('../models/ProfileUpdateRequest');

const createProfileUpdate = async (req, res) => {
  const employee = await Employee.findOne({ employeeId: req.user.employeeId });
  if (!employee) {
    res.status(404);
    throw new Error('Employee profile not found');
  }
  const request = await ProfileUpdateRequest.create({
    employee: employee._id,
    employeeId: employee.employeeId,
    phone: req.body.phone,
    address: req.body.address,
    emergencyContact: req.body.emergencyContact,
    bankDetails: req.body.bankDetails,
    otherInfo: req.body.otherInfo
  });
  res.status(201).json(request);
};

const myProfileUpdates = async (req, res) => {
  res.json(await ProfileUpdateRequest.find({ employeeId: req.user.employeeId }).sort({ submittedDate: -1 }));
};

const allProfileUpdates = async (req, res) => {
  res.json(await ProfileUpdateRequest.find().populate('employee').sort({ submittedDate: -1 }));
};

const updateProfileUpdateStatus = async (req, res) => {
  const request = await ProfileUpdateRequest.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, adminComment: req.body.adminComment || '' },
    { new: true, runValidators: true }
  );
  if (!request) {
    res.status(404);
    throw new Error('Profile update request not found');
  }
  res.json(request);
};

module.exports = { createProfileUpdate, myProfileUpdates, allProfileUpdates, updateProfileUpdateStatus };
