const mongoose = require('mongoose');

const leaveRequestSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  employeeId: { type: String, required: true },
  leaveType: { type: String, enum: ['Casual Leave', 'Sick Leave', 'Earned Leave', 'Work From Home', 'Unpaid Leave'], required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  numberOfDays: { type: Number, required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected', 'Cancelled'], default: 'Pending' },
  adminComment: String,
  submittedDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('LeaveRequest', leaveRequestSchema);
