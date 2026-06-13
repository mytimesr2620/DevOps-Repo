const mongoose = require('mongoose');

const hrRequestSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  employeeId: { type: String, required: true },
  requestType: { type: String, enum: ['Experience Letter', 'Salary Certificate', 'Employment Verification', 'ID Card Request', 'Address Update', 'Bank Details Update', 'General HR Query'], required: true },
  subject: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected', 'Completed'], default: 'Pending' },
  adminComment: String,
  attachmentUrl: String,
  submittedDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('HRRequest', hrRequestSchema);
