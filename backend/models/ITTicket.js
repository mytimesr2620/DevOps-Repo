const mongoose = require('mongoose');

const itTicketSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  employeeId: { type: String, required: true },
  category: { type: String, enum: ['Laptop Issue', 'Email Issue', 'VPN Issue', 'Software Installation', 'Internet/Network Issue', 'Access Request', 'Other'], required: true },
  subject: { type: String, required: true },
  description: { type: String, required: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  status: { type: String, enum: ['Open', 'In Progress', 'Waiting for User', 'Resolved', 'Closed'], default: 'Open' },
  adminComment: String,
  attachmentUrl: String,
  submittedDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('ITTicket', itTicketSchema);
