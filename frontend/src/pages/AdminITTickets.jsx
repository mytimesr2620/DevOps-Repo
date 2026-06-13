import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';

const statuses = ['Open', 'In Progress', 'Waiting for User', 'Resolved', 'Closed'];
const priorities = ['', 'Low', 'Medium', 'High'];

const AdminITTickets = () => {
  const [rows, setRows] = useState([]);
  const [filters, setFilters] = useState({ status: '', priority: '' });
  const [comments, setComments] = useState({});
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const load = () => {
    const qs = new URLSearchParams(Object.entries(filters).filter(([, value]) => value)).toString();
    api.get(`/it-tickets?${qs}`).then((res) => setRows(res.data)).catch(setError);
  };
  useEffect(load, [filters]);
  const update = async (row, status) => {
    try {
      await api.patch(`/it-tickets/${row._id}/status`, { status, adminComment: comments[row._id] || '' });
      setMessage('Ticket updated.');
      load();
    } catch (err) { setError(err); }
  };
  return (
    <div className="stack">
      <div className="page-title">
        <h2>IT Ticket Management</h2>
        <div className="filters">
          <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}><option value="">All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select>
          <select value={filters.priority} onChange={(e) => setFilters({ ...filters, priority: e.target.value })}>{priorities.map((priority) => <option key={priority} value={priority}>{priority || 'All priorities'}</option>)}</select>
        </div>
      </div>
      {message && <div className="alert success">{message}</div>}{error && <div className="alert danger">{error}</div>}
      <section className="panel">
        <DataTable rows={rows} columns={[
          { key: 'employeeId', label: 'Employee ID' },
          { key: 'employee', label: 'Employee', render: (row) => row.employee?.fullName || '-' },
          { key: 'category', label: 'Category' },
          { key: 'subject', label: 'Subject' },
          { key: 'priority', label: 'Priority' },
          { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
          { key: 'adminComment', label: 'Comment', render: (row) => <input className="table-input" value={comments[row._id] || row.adminComment || ''} onChange={(e) => setComments({ ...comments, [row._id]: e.target.value })} /> },
          { key: 'actions', label: 'Status', render: (row) => <select value={row.status} onChange={(e) => update(row, e.target.value)}>{statuses.map((status) => <option key={status}>{status}</option>)}</select> }
        ]} />
      </section>
    </div>
  );
};

export default AdminITTickets;
