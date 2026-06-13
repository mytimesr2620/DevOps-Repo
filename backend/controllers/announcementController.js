const Announcement = require('../models/Announcement');

const listAnnouncements = async (req, res) => {
  res.json(await Announcement.find().sort({ publishDate: -1 }));
};

const createAnnouncement = async (req, res) => {
  const announcement = await Announcement.create({ ...req.body, postedBy: req.user.name });
  res.status(201).json(announcement);
};

const updateAnnouncement = async (req, res) => {
  const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!announcement) {
    res.status(404);
    throw new Error('Announcement not found');
  }
  res.json(announcement);
};

const deleteAnnouncement = async (req, res) => {
  const announcement = await Announcement.findByIdAndDelete(req.params.id);
  if (!announcement) {
    res.status(404);
    throw new Error('Announcement not found');
  }
  res.json({ message: 'Announcement deleted' });
};

module.exports = { listAnnouncements, createAnnouncement, updateAnnouncement, deleteAnnouncement };
