const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    employeeId: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: String,
    department: String,
    designation: String,
    manager: String,
    workLocation: String,
    dateOfJoining: Date,
    employmentType: String,
    emergencyContactName: String,
    emergencyContactNumber: String,
    leaveBalance: {
      casual: { type: Number, default: 8 },
      sick: { type: Number, default: 8 },
      earned: { type: Number, default: 12 }
    },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Employee', employeeSchema);
