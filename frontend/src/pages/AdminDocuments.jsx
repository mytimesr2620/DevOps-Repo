import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import FormInput from '../components/FormInput';

const categories = ['Leave Policy', 'Work From Home Policy', 'Travel Policy', 'Reimbursement Policy', 'Code of Conduct', 'IT Security Policy', 'Employee Handbook'];
const emptyForm = { title: '', category: 'Leave Policy', description: '', fileUrl: '' };

const AdminDocuments = () => {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const load = () => api.get('/documents').then((res) => setRows(res.data)).catch(setError);
  useEffect(load, []);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editing) await api.put(`/documents/${editing}`, form); else await api.post('/documents', form);
      setMessage(editing ? 'Document updated.' : 'Document added.');
      setForm(emptyForm); setEditing(null); load();
    } catch (err) { setError(err); }
  };
  const remove = async (row) => { await api.delete(`/documents/${row._id}`); setMessage('Document deleted.'); load(); };
  return (
    <div className="stack">
      <h2>Document Management</h2>
      {message && <div className="alert success">{message}</div>}{error && <div className="alert danger">{error}</div>}
      <form className="panel form-grid" onSubmit={submit}>
        <FormInput label="Document title" name="title" value={form.title} onChange={onChange} required />
        <FormInput label="Category" name="category" options={categories} value={form.category} onChange={onChange} required />
        <FormInput label="Short description" name="description" value={form.description} onChange={onChange} textarea />
        <FormInput label="Placeholder file URL" name="fileUrl" value={form.fileUrl} onChange={onChange} />
        <button>{editing ? 'Update Document' : 'Add Document'}</button>
      </form>
      <section className="panel">
        <DataTable rows={rows} columns={[
          { key: 'title', label: 'Title' },
          { key: 'category', label: 'Category' },
          { key: 'description', label: 'Description' },
          { key: 'fileUrl', label: 'URL', render: (row) => row.fileUrl ? <a href={row.fileUrl}>Open</a> : '-' },
          { key: 'actions', label: 'Actions', render: (row) => <div className="row-actions"><button className="secondary small" onClick={() => { setEditing(row._id); setForm({ title: row.title, category: row.category, description: row.description || '', fileUrl: row.fileUrl || '' }); }}>Edit</button><button className="danger small" onClick={() => remove(row)}>Delete</button></div> }
        ]} />
      </section>
    </div>
  );
};

export default AdminDocuments;
