import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import FormInput from '../components/FormInput';
import StatusBadge from '../components/StatusBadge';

const categories = ['Laptop Issue', 'Email Issue', 'VPN Issue', 'Software Installation', 'Internet/Network Issue', 'Access Request', 'Other'];
const priorities = ['Low', 'Medium', 'High'];
const fmt = (date) => date ? new Date(date).toLocaleDateString() : '-';

const ITSupport = () => {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({ category: '', subject: '', description: '', priority: 'Medium', attachmentUrl: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const load = () => api.get('/it-tickets/my').then((res) => setRows(res.data)).catch(setError);
  useEffect(load, []);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/it-tickets', form);
      setForm({ category: '', subject: '', description: '', priority: 'Medium', attachmentUrl: '' });
      setMessage('IT ticket submitted.');
      load();
    } catch (err) { setError(err); }
  };
  return (
    <div className="stack">
      <h2>IT Support Ticket</h2>
      {message && <div className="alert success">{message}</div>}{error && <div className="alert danger">{error}</div>}
      <form className="panel form-grid" onSubmit={submit}>
        <FormInput label="Issue category" name="category" options={categories} value={form.category} onChange={onChange} required />
        <FormInput label="Subject" name="subject" value={form.subject} onChange={onChange} required />
        <FormInput label="Description" name="description" value={form.description} onChange={onChange} textarea required />
        <FormInput label="Priority" name="priority" options={priorities} value={form.priority} onChange={onChange} required />
        <FormInput label="Attachment URL" name="attachmentUrl" value={form.attachmentUrl} onChange={onChange} placeholder="Optional placeholder link" />
        <button>Submit Ticket</button>
      </form>
      <section className="panel">
        <h3>Ticket History</h3>
        <DataTable rows={rows} columns={[
          { key: '_id', label: 'Ticket ID', render: (row) => row._id.slice(-8) },
          { key: 'category', label: 'Category' },
          { key: 'subject', label: 'Subject' },
          { key: 'priority', label: 'Priority' },
          { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
          { key: 'submittedDate', label: 'Submitted', render: (row) => fmt(row.submittedDate) }
        ]} />
      </section>
    </div>
  );
};

export default ITSupport;
