import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import FormInput from '../components/FormInput';

const categories = ['General', 'HR', 'IT', 'Event', 'Policy Update', 'Maintenance'];
const emptyForm = { title: '', description: '', category: 'General' };

const AdminAnnouncements = () => {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const load = () => api.get('/announcements').then((res) => setRows(res.data)).catch(setError);
  useEffect(load, []);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editing) await api.put(`/announcements/${editing}`, form); else await api.post('/announcements', form);
      setMessage(editing ? 'Announcement updated.' : 'Announcement added.');
      setForm(emptyForm); setEditing(null); load();
    } catch (err) { setError(err); }
  };
  const remove = async (row) => { await api.delete(`/announcements/${row._id}`); setMessage('Announcement deleted.'); load(); };
  return (
    <div className="stack">
      <h2>Announcement Management</h2>
      {message && <div className="alert success">{message}</div>}{error && <div className="alert danger">{error}</div>}
      <form className="panel form-grid" onSubmit={submit}>
        <FormInput label="Title" name="title" value={form.title} onChange={onChange} required />
        <FormInput label="Category" name="category" options={categories} value={form.category} onChange={onChange} required />
        <FormInput label="Description" name="description" value={form.description} onChange={onChange} textarea required />
        <button>{editing ? 'Update Announcement' : 'Add Announcement'}</button>
      </form>
      <section className="panel">
        <DataTable rows={rows} columns={[
          { key: 'title', label: 'Title' },
          { key: 'category', label: 'Category' },
          { key: 'postedBy', label: 'Posted By' },
          { key: 'publishDate', label: 'Posted Date', render: (row) => new Date(row.publishDate).toLocaleDateString() },
          { key: 'actions', label: 'Actions', render: (row) => <div className="row-actions"><button className="secondary small" onClick={() => { setEditing(row._id); setForm({ title: row.title, description: row.description, category: row.category }); }}>Edit</button><button className="danger small" onClick={() => remove(row)}>Delete</button></div> }
        ]} />
      </section>
    </div>
  );
};

export default AdminAnnouncements;
