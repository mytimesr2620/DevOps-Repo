import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import FormInput from '../components/FormInput';
import StatusBadge from '../components/StatusBadge';

const leaveTypes = ['Casual Leave', 'Sick Leave', 'Earned Leave', 'Work From Home', 'Unpaid Leave'];
const fmt = (date) => date ? new Date(date).toLocaleDateString() : '-';

const LeaveRequests = () => {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({ leaveType: '', startDate: '', endDate: '', reason: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const load = () => api.get('/leaves/my').then((res) => setRows(res.data)).catch(setError);
  useEffect(load, []);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/leaves', form);
      setForm({ leaveType: '', startDate: '', endDate: '', reason: '' });
      setMessage('Leave request submitted.');
      load();
    } catch (err) { setError(err); }
  };
  return (
    <div className="stack">
      <h2>Leave Requests</h2>
      {message && <div className="alert success">{message}</div>}{error && <div className="alert danger">{error}</div>}
      <form className="panel form-grid" onSubmit={submit}>
        <FormInput label="Leave type" name="leaveType" options={leaveTypes} value={form.leaveType} onChange={onChange} required />
        <FormInput label="Start date" name="startDate" type="date" value={form.startDate} onChange={onChange} required />
        <FormInput label="End date" name="endDate" type="date" value={form.endDate} onChange={onChange} required />
        <FormInput label="Reason" name="reason" value={form.reason} onChange={onChange} textarea required />
        <button>Submit Leave Request</button>
      </form>
      <section className="panel">
        <h3>Leave History</h3>
        <DataTable rows={rows} columns={[
          { key: '_id', label: 'Request ID', render: (row) => row._id.slice(-8) },
          { key: 'leaveType', label: 'Leave Type' },
          { key: 'startDate', label: 'Start Date', render: (row) => fmt(row.startDate) },
          { key: 'endDate', label: 'End Date', render: (row) => fmt(row.endDate) },
          { key: 'numberOfDays', label: 'Days' },
          { key: 'reason', label: 'Reason' },
          { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
          { key: 'submittedDate', label: 'Submitted', render: (row) => fmt(row.submittedDate) }
        ]} />
      </section>
    </div>
  );
};

export default LeaveRequests;
