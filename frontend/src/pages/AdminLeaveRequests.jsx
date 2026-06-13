import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';

const fmt = (date) => date ? new Date(date).toLocaleDateString() : '-';

const AdminLeaveRequests = () => {
  const [rows, setRows] = useState([]);
  const [comments, setComments] = useState({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const load = () => api.get('/leaves').then((res) => setRows(res.data)).catch(setError);
  useEffect(load, []);
  const update = async (row, status) => {
    try {
      await api.patch(`/leaves/${row._id}/status`, { status, adminComment: comments[row._id] || '' });
      setMessage(`Leave request ${status.toLowerCase()}.`);
      load();
    } catch (err) { setError(err); }
  };
  return (
    <div className="stack">
      <h2>Leave Management</h2>
      {message && <div className="alert success">{message}</div>}{error && <div className="alert danger">{error}</div>}
      <section className="panel">
        <DataTable rows={rows} columns={[
          { key: 'employeeId', label: 'Employee ID' },
          { key: 'employee', label: 'Employee', render: (row) => row.employee?.fullName || '-' },
          { key: 'leaveType', label: 'Leave Type' },
          { key: 'dates', label: 'Dates', render: (row) => `${fmt(row.startDate)} - ${fmt(row.endDate)}` },
          { key: 'numberOfDays', label: 'Days' },
          { key: 'reason', label: 'Reason' },
          { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
          { key: 'adminComment', label: 'Comment', render: (row) => <input className="table-input" value={comments[row._id] || row.adminComment || ''} onChange={(e) => setComments({ ...comments, [row._id]: e.target.value })} /> },
          { key: 'actions', label: 'Actions', render: (row) => <div className="row-actions"><button className="small" onClick={() => update(row, 'Approved')}>Approve</button><button className="danger small" onClick={() => update(row, 'Rejected')}>Reject</button></div> }
        ]} />
      </section>
    </div>
  );
};

export default AdminLeaveRequests;
