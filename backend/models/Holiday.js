const mongoose = require('mongoose');

const holidaySchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: Date, required: true },
  day: String,
  location: String,
  type: { type: String, enum: ['National Holiday', 'Festival Holiday', 'Company Holiday', 'Optional Holiday'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('Holiday', holidaySchema);
