const LeaveRequest = require('../models/LeaveRequest');
const ITTicket = require('../models/ITTicket');
const HRRequest = require('../models/HRRequest');
const ProfileUpdateRequest = require('../models/ProfileUpdateRequest');

const myRequests = async (req, res) => {
  const employeeId = req.user.employeeId;
  const [leaves, tickets, hrRequests, profileUpdates] = await Promise.all([
    LeaveRequest.find({ employeeId }),
    ITTicket.find({ employeeId }),
    HRRequest.find({ employeeId }),
    ProfileUpdateRequest.find({ employeeId })
  ]);

  const rows = [
    ...leaves.map((item) => ({ requestId: item._id, requestType: 'Leave Request', subject: item.leaveType, submittedDate: item.submittedDate, status: item.status, lastUpdatedDate: item.updatedAt, details: item })),
    ...tickets.map((item) => ({ requestId: item._id, requestType: 'IT Ticket', subject: item.subject, submittedDate: item.submittedDate, status: item.status, lastUpdatedDate: item.updatedAt, details: item })),
    ...hrRequests.map((item) => ({ requestId: item._id, requestType: 'HR Request', subject: item.subject, submittedDate: item.submittedDate, status: item.status, lastUpdatedDate: item.updatedAt, details: item })),
    ...profileUpdates.map((item) => ({ requestId: item._id, requestType: 'Profile Update', subject: 'Profile data update', submittedDate: item.submittedDate, status: item.status, lastUpdatedDate: item.updatedAt, details: item }))
  ].sort((a, b) => new Date(b.submittedDate) - new Date(a.submittedDate));

  res.json(rows);
};

module.exports = { myRequests };
