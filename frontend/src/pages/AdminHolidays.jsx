import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import FormInput from '../components/FormInput';

const types = ['National Holiday', 'Festival Holiday', 'Company Holiday', 'Optional Holiday'];
const emptyForm = { name: '', date: '', day: '', location: 'All India', type: 'National Holiday' };

const AdminHolidays = () => {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const load = () => api.get('/holidays').then((res) => setRows(res.data)).catch(setError);
  useEffect(load, []);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, day: form.day || new Date(form.date).toLocaleDateString('en-US', { weekday: 'long' }) };
      if (editing) await api.put(`/holidays/${editing}`, payload); else await api.post('/holidays', payload);
      setMessage(editing ? 'Holiday updated.' : 'Holiday added.');
      setForm(emptyForm); setEditing(null); load();
    } catch (err) { setError(err); }
  };
  const remove = async (row) => { await api.delete(`/holidays/${row._id}`); setMessage('Holiday deleted.'); load(); };
  return (
    <div className="stack">
      <h2>Holiday Management</h2>
      {message && <div className="alert success">{message}</div>}{error && <div className="alert danger">{error}</div>}
      <form className="panel form-grid" onSubmit={submit}>
        <FormInput label="Holiday name" name="name" value={form.name} onChange={onChange} required />
        <FormInput label="Date" name="date" type="date" value={form.date} onChange={onChange} required />
        <FormInput label="Day" name="day" value={form.day} onChange={onChange} placeholder="Auto-filled if empty" />
        <FormInput label="Location" name="location" value={form.location} onChange={onChange} />
        <FormInput label="Holiday type" name="type" options={types} value={form.type} onChange={onChange} required />
        <button>{editing ? 'Update Holiday' : 'Add Holiday'}</button>
      </form>
      <section className="panel">
        <DataTable rows={rows} columns={[
          { key: 'name', label: 'Name' },
          { key: 'date', label: 'Date', render: (row) => new Date(row.date).toLocaleDateString() },
          { key: 'day', label: 'Day' },
          { key: 'location', label: 'Location' },
          { key: 'type', label: 'Type' },
          { key: 'actions', label: 'Actions', render: (row) => <div className="row-actions"><button className="secondary small" onClick={() => { setEditing(row._id); setForm({ name: row.name, date: row.date?.slice(0, 10), day: row.day, location: row.location, type: row.type }); }}>Edit</button><button className="danger small" onClick={() => remove(row)}>Delete</button></div> }
        ]} />
      </section>
    </div>
  );
};

export default AdminHolidays;
