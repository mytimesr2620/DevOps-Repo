import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import RoleRoute from './components/RoleRoute';
import Login from './pages/Login';
import EmployeeDashboard from './pages/EmployeeDashboard';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeProfile from './pages/EmployeeProfile';
import LeaveRequests from './pages/LeaveRequests';
import ITSupport from './pages/ITSupport';
import HRRequests from './pages/HRRequests';
import Announcements from './pages/Announcements';
import Documents from './pages/Documents';
import Holidays from './pages/Holidays';
import MyRequests from './pages/MyRequests';
import AdminEmployees from './pages/AdminEmployees';
import AdminLeaveRequests from './pages/AdminLeaveRequests';
import AdminITTickets from './pages/AdminITTickets';
import AdminHRRequests from './pages/AdminHRRequests';
import AdminAnnouncements from './pages/AdminAnnouncements';
import AdminDocuments from './pages/AdminDocuments';
import AdminHolidays from './pages/AdminHolidays';

const App = () => (
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route element={<ProtectedRoute />}>
      <Route element={<Layout />}>
        <Route element={<RoleRoute role="employee" />}>
          <Route path="/dashboard" element={<EmployeeDashboard />} />
          <Route path="/profile" element={<EmployeeProfile />} />
          <Route path="/leave" element={<LeaveRequests />} />
          <Route path="/it-support" element={<ITSupport />} />
          <Route path="/hr-requests" element={<HRRequests />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/holidays" element={<Holidays />} />
          <Route path="/my-requests" element={<MyRequests />} />
        </Route>
        <Route element={<RoleRoute role="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/employees" element={<AdminEmployees />} />
          <Route path="/admin/leaves" element={<AdminLeaveRequests />} />
          <Route path="/admin/it-tickets" element={<AdminITTickets />} />
          <Route path="/admin/hr-requests" element={<AdminHRRequests />} />
          <Route path="/admin/announcements" element={<AdminAnnouncements />} />
          <Route path="/admin/documents" element={<AdminDocuments />} />
          <Route path="/admin/holidays" element={<AdminHolidays />} />
        </Route>
      </Route>
    </Route>
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes>
);

export default App;
