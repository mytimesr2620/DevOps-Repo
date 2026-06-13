const Employee = require('../models/Employee');
const ITTicket = require('../models/ITTicket');

const currentEmployee = async (user) => {
  const employee = await Employee.findOne({ employeeId: user.employeeId });
  if (!employee) throw new Error('Employee profile not found');
  return employee;
};

const createTicket = async (req, res) => {
  const employee = await currentEmployee(req.user);
  const { category, subject, description, priority, attachmentUrl } = req.body;
  if (!category || !subject || !description) {
    res.status(400);
    throw new Error('Category, subject, and description are required');
  }
  const ticket = await ITTicket.create({
    employee: employee._id,
    employeeId: employee.employeeId,
    category,
    subject,
    description,
    priority,
    attachmentUrl
  });
  res.status(201).json(ticket);
};

const myTickets = async (req, res) => {
  res.json(await ITTicket.find({ employeeId: req.user.employeeId }).sort({ submittedDate: -1 }));
};

const allTickets = async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.priority) filter.priority = req.query.priority;
  res.json(await ITTicket.find(filter).populate('employee').sort({ submittedDate: -1 }));
};

const updateTicketStatus = async (req, res) => {
  const ticket = await ITTicket.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, adminComment: req.body.adminComment || '' },
    { new: true, runValidators: true }
  );
  if (!ticket) {
    res.status(404);
    throw new Error('IT ticket not found');
  }
  res.json(ticket);
};

module.exports = { createTicket, myTickets, allTickets, updateTicketStatus };
