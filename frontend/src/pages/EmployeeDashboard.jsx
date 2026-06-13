import { useEffect, useState } from 'react';
import api from '../api/axios';
import DashboardCard from '../components/DashboardCard';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';

const fmt = (date) => date ? new Date(date).toLocaleDateString() : '-';

const EmployeeDashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/dashboard/employee').then((res) => setData(res.data)).catch(setError);
  }, []);

  if (error) return <div className="alert danger">{error}</div>;
  if (!data) return <div className="page-state">Loading dashboard...</div>;

  const employee = data.employee;
  return (
    <div className="stack">
      <div className="page-title">
        <div>
          <h2>Welcome, {employee.fullName}</h2>
          <p>{employee.employeeId} · {employee.department} · {employee.designation}</p>
        </div>
      </div>
      <div className="grid cards-4">
        <DashboardCard title="Casual Leave" value={data.leaveBalance.casual} />
        <DashboardCard title="Sick Leave" value={data.leaveBalance.sick} />
        <DashboardCard title="Earned Leave" value={data.leaveBalance.earned} />
        <DashboardCard title="Pending Requests" value={data.pendingRequests} />
      </div>
      <div className="grid action-grid">
        <DashboardCard title="My Profile" text="View official profile" to="/profile" />
        <DashboardCard title="Apply Leave" text="Submit leave request" to="/leave" />
        <DashboardCard title="IT Support Ticket" text="Raise a support ticket" to="/it-support" />
        <DashboardCard title="HR Service Request" text="Ask HR for support" to="/hr-requests" />
        <DashboardCard title="Company Announcements" text="Read latest updates" to="/announcements" />
        <DashboardCard title="Policies and Documents" text="Find policy records" to="/documents" />
        <DashboardCard title="Holiday Calendar" text="View upcoming holidays" to="/holidays" />
        <DashboardCard title="My Requests" text="Track every request" to="/my-requests" />
      </div>
      <div className="grid two-col">
        <section className="panel">
          <h3>Latest Announcements</h3>
          {data.announcements.map((item) => <div className="list-row" key={item._id}><strong>{item.title}</strong><span>{item.category}</span></div>)}
        </section>
        <section className="panel">
          <h3>Upcoming Holidays</h3>
          {data.holidays.map((item) => <div className="list-row" key={item._id}><strong>{item.name}</strong><span>{fmt(item.date)} · {item.day}</span></div>)}
        </section>
      </div>
      <section className="panel">
        <h3>Recent Requests</h3>
        <DataTable columns={[
          { key: 'type', label: 'Type' },
          { key: 'subject', label: 'Subject' },
          { key: 'submittedDate', label: 'Submitted', render: (row) => fmt(row.submittedDate) },
          { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> }
        ]} rows={data.recentRequests} />
      </section>
    </div>
  );
};

export default EmployeeDashboard;
