const mongoose = require('mongoose');

const profileUpdateRequestSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  employeeId: { type: String, required: true },
  phone: String,
  address: String,
  emergencyContact: String,
  bankDetails: String,
  otherInfo: String,
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected', 'Completed'], default: 'Pending' },
  adminComment: String,
  submittedDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('ProfileUpdateRequest', profileUpdateRequestSchema);
