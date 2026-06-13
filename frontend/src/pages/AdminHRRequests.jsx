import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';

const statuses = ['Pending', 'Approved', 'Rejected', 'Completed'];

const AdminHRRequests = () => {
  const [rows, setRows] = useState([]);
  const [comments, setComments] = useState({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const load = () => api.get('/hr-requests').then((res) => setRows(res.data)).catch(setError);
  useEffect(load, []);
  const update = async (row, status) => {
    try {
      await api.patch(`/hr-requests/${row._id}/status`, { status, adminComment: comments[row._id] || '' });
      setMessage('HR request updated.');
      load();
    } catch (err) { setError(err); }
  };
  return (
    <div className="stack">
      <h2>HR Request Management</h2>
      {message && <div className="alert success">{message}</div>}{error && <div className="alert danger">{error}</div>}
      <section className="panel">
        <DataTable rows={rows} columns={[
          { key: 'employeeId', label: 'Employee ID' },
          { key: 'employee', label: 'Employee', render: (row) => row.employee?.fullName || '-' },
          { key: 'requestType', label: 'Type' },
          { key: 'subject', label: 'Subject' },
          { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
          { key: 'adminComment', label: 'Comment', render: (row) => <input className="table-input" value={comments[row._id] || row.adminComment || ''} onChange={(e) => setComments({ ...comments, [row._id]: e.target.value })} /> },
          { key: 'actions', label: 'Actions', render: (row) => <div className="row-actions">{statuses.filter((status) => status !== 'Pending').map((status) => <button key={status} className="small secondary" onClick={() => update(row, status)}>{status}</button>)}</div> }
        ]} />
      </section>
    </div>
  );
};

export default AdminHRRequests;
