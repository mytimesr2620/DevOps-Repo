const Holiday = require('../models/Holiday');

const listHolidays = async (req, res) => {
  res.json(await Holiday.find().sort({ date: 1 }));
};

const createHoliday = async (req, res) => {
  const holiday = await Holiday.create(req.body);
  res.status(201).json(holiday);
};

const updateHoliday = async (req, res) => {
  const holiday = await Holiday.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!holiday) {
    res.status(404);
    throw new Error('Holiday not found');
  }
  res.json(holiday);
};

const deleteHoliday = async (req, res) => {
  const holiday = await Holiday.findByIdAndDelete(req.params.id);
  if (!holiday) {
    res.status(404);
    throw new Error('Holiday not found');
  }
  res.json({ message: 'Holiday deleted' });
};

module.exports = { listHolidays, createHoliday, updateHoliday, deleteHoliday };
