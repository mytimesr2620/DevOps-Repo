import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import FormInput from '../components/FormInput';
import StatusBadge from '../components/StatusBadge';

const requestTypes = ['Experience Letter', 'Salary Certificate', 'Employment Verification', 'ID Card Request', 'Address Update', 'Bank Details Update', 'General HR Query'];
const fmt = (date) => date ? new Date(date).toLocaleDateString() : '-';

const HRRequests = () => {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({ requestType: '', subject: '', description: '', attachmentUrl: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const load = () => api.get('/hr-requests/my').then((res) => setRows(res.data)).catch(setError);
  useEffect(load, []);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/hr-requests', form);
      setForm({ requestType: '', subject: '', description: '', attachmentUrl: '' });
      setMessage('HR request submitted.');
      load();
    } catch (err) { setError(err); }
  };
  return (
    <div className="stack">
      <h2>HR Service Request</h2>
      {message && <div className="alert success">{message}</div>}{error && <div className="alert danger">{error}</div>}
      <form className="panel form-grid" onSubmit={submit}>
        <FormInput label="Request type" name="requestType" options={requestTypes} value={form.requestType} onChange={onChange} required />
        <FormInput label="Subject" name="subject" value={form.subject} onChange={onChange} required />
        <FormInput label="Description" name="description" value={form.description} onChange={onChange} textarea required />
        <FormInput label="Attachment URL" name="attachmentUrl" value={form.attachmentUrl} onChange={onChange} placeholder="Optional placeholder link" />
        <button>Submit HR Request</button>
      </form>
      <section className="panel">
        <h3>HR Request History</h3>
        <DataTable rows={rows} columns={[
          { key: '_id', label: 'Request ID', render: (row) => row._id.slice(-8) },
          { key: 'requestType', label: 'Type' },
          { key: 'subject', label: 'Subject' },
          { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
          { key: 'submittedDate', label: 'Submitted', render: (row) => fmt(row.submittedDate) }
        ]} />
      </section>
    </div>
  );
};

export default HRRequests;
