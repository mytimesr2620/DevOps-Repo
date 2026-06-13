require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Employee = require('../models/Employee');
const LeaveRequest = require('../models/LeaveRequest');
const ITTicket = require('../models/ITTicket');
const HRRequest = require('../models/HRRequest');
const ProfileUpdateRequest = require('../models/ProfileUpdateRequest');
const Announcement = require('../models/Announcement');
const Document = require('../models/Document');
const Holiday = require('../models/Holiday');

const date = (value) => new Date(value);
const dayName = (value) => date(value).toLocaleDateString('en-US', { weekday: 'long' });

const run = async () => {
  await connectDB();
  await Promise.all([
    User.deleteMany(),
    Employee.deleteMany(),
    LeaveRequest.deleteMany(),
    ITTicket.deleteMany(),
    HRRequest.deleteMany(),
    ProfileUpdateRequest.deleteMany(),
    Announcement.deleteMany(),
    Document.deleteMany(),
    Holiday.deleteMany()
  ]);

  const employees = await Employee.insertMany([
    {
      fullName: 'Aarav Sharma',
      employeeId: 'EMP001',
      email: 'employee@company.com',
      phone: '+91 98765 43210',
      department: 'Engineering',
      designation: 'Frontend Developer',
      manager: 'Meera Iyer',
      workLocation: 'Bengaluru',
      dateOfJoining: date('2022-04-11'),
      employmentType: 'Full Time',
      emergencyContactName: 'Priya Sharma',
      emergencyContactNumber: '+91 99887 76655',
      leaveBalance: { casual: 7, sick: 8, earned: 11 }
    },
    {
      fullName: 'Nisha Patel',
      employeeId: 'EMP002',
      email: 'nisha.patel@company.com',
      phone: '+91 90000 12345',
      department: 'Human Resources',
      designation: 'HR Executive',
      manager: 'Kavita Menon',
      workLocation: 'Mumbai',
      dateOfJoining: date('2021-07-05'),
      employmentType: 'Full Time',
      emergencyContactName: 'Rohit Patel',
      emergencyContactNumber: '+91 90000 54321'
    },
    {
      fullName: 'Rohan Verma',
      employeeId: 'EMP003',
      email: 'rohan.verma@company.com',
      phone: '+91 98888 77777',
      department: 'Finance',
      designation: 'Finance Analyst',
      manager: 'Dev Rao',
      workLocation: 'Hyderabad',
      dateOfJoining: date('2023-01-16'),
      employmentType: 'Full Time',
      emergencyContactName: 'Anita Verma',
      emergencyContactNumber: '+91 97777 88888'
    }
  ]);

  await User.insertMany([
    {
      name: 'Portal Admin',
      email: 'admin@company.com',
      password: await bcrypt.hash('admin123', 10),
      role: 'admin',
      employeeId: 'ADM001'
    },
    ...await Promise.all(employees.map(async (employee, index) => ({
      name: employee.fullName,
      email: employee.email,
      password: await bcrypt.hash(index === 0 ? 'employee123' : 'employee123', 10),
      role: 'employee',
      employeeId: employee.employeeId
    })))
  ]);

  await LeaveRequest.insertMany([
    { employee: employees[0]._id, employeeId: 'EMP001', leaveType: 'Casual Leave', startDate: date('2026-06-18'), endDate: date('2026-06-19'), numberOfDays: 2, reason: 'Family commitment', status: 'Pending' },
    { employee: employees[1]._id, employeeId: 'EMP002', leaveType: 'Sick Leave', startDate: date('2026-05-12'), endDate: date('2026-05-12'), numberOfDays: 1, reason: 'Medical appointment', status: 'Approved', adminComment: 'Approved' },
    { employee: employees[2]._id, employeeId: 'EMP003', leaveType: 'Work From Home', startDate: date('2026-06-21'), endDate: date('2026-06-21'), numberOfDays: 1, reason: 'Home internet installation', status: 'Rejected', adminComment: 'Critical office review planned' }
  ]);

  await ITTicket.insertMany([
    { employee: employees[0]._id, employeeId: 'EMP001', category: 'VPN Issue', subject: 'VPN disconnects frequently', description: 'VPN drops every 15 minutes while working remotely.', priority: 'High', status: 'Open' },
    { employee: employees[1]._id, employeeId: 'EMP002', category: 'Software Installation', subject: 'Install payroll tool', description: 'Need latest payroll utility installed.', priority: 'Medium', status: 'In Progress', adminComment: 'Assigned to desktop support' },
    { employee: employees[2]._id, employeeId: 'EMP003', category: 'Email Issue', subject: 'Shared mailbox access', description: 'Unable to access finance shared mailbox.', priority: 'Low', status: 'Resolved', adminComment: 'Access restored' }
  ]);

  await HRRequest.insertMany([
    { employee: employees[0]._id, employeeId: 'EMP001', requestType: 'Salary Certificate', subject: 'Salary certificate for loan', description: 'Need certificate for bank loan documentation.', status: 'Pending' },
    { employee: employees[1]._id, employeeId: 'EMP002', requestType: 'ID Card Request', subject: 'Replacement ID card', description: 'Current ID card is damaged.', status: 'Completed', adminComment: 'New card issued' },
    { employee: employees[2]._id, employeeId: 'EMP003', requestType: 'Employment Verification', subject: 'Verification letter', description: 'Need employment verification for visa appointment.', status: 'Approved' }
  ]);

  await ProfileUpdateRequest.create({ employee: employees[0]._id, employeeId: 'EMP001', phone: '+91 98765 11111', address: 'New apartment address', emergencyContact: 'Priya Sharma +91 99887 76655' });

  await Announcement.insertMany([
    { title: 'Quarterly Town Hall', description: 'Join the leadership team for business updates and Q&A.', category: 'Event', postedBy: 'Portal Admin', publishDate: date('2026-06-10') },
    { title: 'Updated Leave Policy', description: 'The leave policy now includes clearer carry-forward rules.', category: 'Policy Update', postedBy: 'HR Team', publishDate: date('2026-06-08') },
    { title: 'Network Maintenance', description: 'Planned office network maintenance this weekend.', category: 'Maintenance', postedBy: 'IT Team', publishDate: date('2026-06-07') },
    { title: 'Wellness Week', description: 'Health sessions and team activities start next Monday.', category: 'HR', postedBy: 'HR Team', publishDate: date('2026-06-04') },
    { title: 'New Collaboration Tools', description: 'New productivity tools are available through the IT portal.', category: 'IT', postedBy: 'IT Team', publishDate: date('2026-06-01') }
  ]);

  await Document.insertMany([
    { title: 'Leave Policy 2026', category: 'Leave Policy', description: 'Annual leave rules, balances, and approvals.', fileUrl: 'https://example.com/leave-policy.pdf' },
    { title: 'Work From Home Guidelines', category: 'Work From Home Policy', description: 'Eligibility and conduct for remote work.', fileUrl: 'https://example.com/wfh-policy.pdf' },
    { title: 'Travel and Expense Policy', category: 'Travel Policy', description: 'Travel booking and reimbursement process.', fileUrl: 'https://example.com/travel-policy.pdf' },
    { title: 'Code of Conduct', category: 'Code of Conduct', description: 'Professional behavior and compliance expectations.', fileUrl: 'https://example.com/code-of-conduct.pdf' },
    { title: 'Employee Handbook', category: 'Employee Handbook', description: 'Core handbook for all employees.', fileUrl: 'https://example.com/handbook.pdf' }
  ]);

  const holidays = [
    ['Republic Day', '2026-01-26', 'National Holiday'],
    ['Holi', '2026-03-04', 'Festival Holiday'],
    ['Good Friday', '2026-04-03', 'Optional Holiday'],
    ['Independence Day', '2026-08-15', 'National Holiday'],
    ['Gandhi Jayanti', '2026-10-02', 'National Holiday'],
    ['Diwali', '2026-11-08', 'Festival Holiday'],
    ['Company Foundation Day', '2026-12-01', 'Company Holiday'],
    ['Christmas', '2026-12-25', 'Festival Holiday']
  ];
  await Holiday.insertMany(holidays.map(([name, holidayDate, type]) => ({
    name,
    date: date(holidayDate),
    day: dayName(holidayDate),
    location: 'All India',
    type
  })));

  console.log('Seed data inserted successfully');
  process.exit(0);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
