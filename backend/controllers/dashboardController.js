const Employee = require('../models/Employee');
const LeaveRequest = require('../models/LeaveRequest');
const ITTicket = require('../models/ITTicket');
const HRRequest = require('../models/HRRequest');
const ProfileUpdateRequest = require('../models/ProfileUpdateRequest');
const Announcement = require('../models/Announcement');
const Document = require('../models/Document');
const Holiday = require('../models/Holiday');

const employeeDashboard = async (req, res) => {
  const employee = await Employee.findOne({ employeeId: req.user.employeeId });
  if (!employee) {
    res.status(404);
    throw new Error('Employee profile not found');
  }
  const [leaves, tickets, hrRequests, profileUpdates, announcements, holidays] = await Promise.all([
    LeaveRequest.find({ employeeId: employee.employeeId }).sort({ submittedDate: -1 }),
    ITTicket.find({ employeeId: employee.employeeId }).sort({ submittedDate: -1 }),
    HRRequest.find({ employeeId: employee.employeeId }).sort({ submittedDate: -1 }),
    ProfileUpdateRequest.find({ employeeId: employee.employeeId }).sort({ submittedDate: -1 }),
    Announcement.find().sort({ publishDate: -1 }).limit(3),
    Holiday.find({ date: { $gte: new Date() } }).sort({ date: 1 }).limit(3)
  ]);

  const recentRequests = [
    ...leaves.map((item) => ({ id: item._id, type: 'Leave', subject: item.leaveType, status: item.status, submittedDate: item.submittedDate, updatedAt: item.updatedAt })),
    ...tickets.map((item) => ({ id: item._id, type: 'IT Ticket', subject: item.subject, status: item.status, submittedDate: item.submittedDate, updatedAt: item.updatedAt })),
    ...hrRequests.map((item) => ({ id: item._id, type: 'HR Request', subject: item.subject, status: item.status, submittedDate: item.submittedDate, updatedAt: item.updatedAt })),
    ...profileUpdates.map((item) => ({ id: item._id, type: 'Profile Update', subject: 'Profile update request', status: item.status, submittedDate: item.submittedDate, updatedAt: item.updatedAt }))
  ].sort((a, b) => new Date(b.submittedDate) - new Date(a.submittedDate)).slice(0, 5);

  res.json({
    employee,
    leaveBalance: employee.leaveBalance,
    pendingRequests: recentRequests.filter((item) => ['Pending', 'Open', 'In Progress'].includes(item.status)).length,
    announcements,
    holidays,
    recentRequests
  });
};

const adminDashboard = async (req, res) => {
  const now = new Date();
  const [totalEmployees, pendingLeaves, openTickets, pendingHR, totalAnnouncements, totalDocuments, upcomingHolidays] = await Promise.all([
    Employee.countDocuments({ isActive: true }),
    LeaveRequest.countDocuments({ status: 'Pending' }),
    ITTicket.countDocuments({ status: { $in: ['Open', 'In Progress'] } }),
    HRRequest.countDocuments({ status: 'Pending' }),
    Announcement.countDocuments(),
    Document.countDocuments(),
    Holiday.countDocuments({ date: { $gte: now } })
  ]);
  res.json({ totalEmployees, pendingLeaves, openTickets, pendingHR, totalAnnouncements, totalDocuments, upcomingHolidays });
};

module.exports = { employeeDashboard, adminDashboard };
