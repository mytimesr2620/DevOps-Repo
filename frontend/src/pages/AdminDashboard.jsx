import { useEffect, useState } from 'react';
import api from '../api/axios';
import DashboardCard from '../components/DashboardCard';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/dashboard/admin').then((res) => setData(res.data)).catch(setError); }, []);
  if (error) return <div className="alert danger">{error}</div>;
  if (!data) return <div className="page-state">Loading admin dashboard...</div>;
  return (
    <div className="stack">
      <h2>Admin Dashboard</h2>
      <div className="grid cards-4">
        <DashboardCard title="Total Employees" value={data.totalEmployees} to="/admin/employees" />
        <DashboardCard title="Pending Leave Requests" value={data.pendingLeaves} to="/admin/leaves" />
        <DashboardCard title="Open IT Tickets" value={data.openTickets} to="/admin/it-tickets" />
        <DashboardCard title="Pending HR Requests" value={data.pendingHR} to="/admin/hr-requests" />
        <DashboardCard title="Total Announcements" value={data.totalAnnouncements} to="/admin/announcements" />
        <DashboardCard title="Total Documents" value={data.totalDocuments} to="/admin/documents" />
        <DashboardCard title="Upcoming Holidays" value={data.upcomingHolidays} to="/admin/holidays" />
      </div>
    </div>
  );
};

export default AdminDashboard;
