const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['Leave Policy', 'Work From Home Policy', 'Travel Policy', 'Reimbursement Policy', 'Code of Conduct', 'IT Security Policy', 'Employee Handbook'], required: true },
  description: String,
  fileUrl: String,
  uploadedDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Document', documentSchema);
