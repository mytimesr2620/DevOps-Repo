const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['General', 'HR', 'IT', 'Event', 'Policy Update', 'Maintenance'], default: 'General' },
  postedBy: { type: String, required: true },
  publishDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Announcement', announcementSchema);
