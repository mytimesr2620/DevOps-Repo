import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import FormInput from '../components/FormInput';
import StatusBadge from '../components/StatusBadge';

const emptyForm = { fullName: '', employeeId: '', email: '', phone: '', department: '', designation: '', manager: '', workLocation: '', dateOfJoining: '', employmentType: 'Full Time', emergencyContactName: '', emergencyContactNumber: '' };

const AdminEmployees = () => {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const load = () => api.get(`/employees?search=${encodeURIComponent(search)}`).then((res) => setRows(res.data)).catch(setError);
  useEffect(load, [search]);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editing) await api.put(`/employees/${editing}`, form); else await api.post('/employees', form);
      setMessage(editing ? 'Employee updated.' : 'Employee added.');
      setForm(emptyForm); setEditing(null); load();
    } catch (err) { setError(err); }
  };
  const edit = (row) => { setEditing(row._id); setForm({ ...emptyForm, ...row, dateOfJoining: row.dateOfJoining?.slice(0, 10) || '' }); };
  const deactivate = async (row) => { await api.patch(`/employees/${row._id}/deactivate`); setMessage('Employee deactivated.'); load(); };
  return (
    <div className="stack">
      <div className="page-title"><h2>Employee Management</h2><input className="search" placeholder="Search employees" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      {message && <div className="alert success">{message}</div>}{error && <div className="alert danger">{error}</div>}
      <form className="panel form-grid" onSubmit={submit}>
        {['fullName', 'employeeId', 'email', 'phone', 'department', 'designation', 'manager', 'workLocation', 'employmentType', 'emergencyContactName', 'emergencyContactNumber'].map((key) => (
          <FormInput key={key} label={key.replace(/([A-Z])/g, ' $1')} name={key} value={form[key] || ''} onChange={onChange} required={['fullName', 'employeeId', 'email'].includes(key)} />
        ))}
        <FormInput label="Date of joining" name="dateOfJoining" type="date" value={form.dateOfJoining} onChange={onChange} />
        <button>{editing ? 'Update Employee' : 'Add Employee'}</button>
        {editing && <button type="button" className="secondary" onClick={() => { setEditing(null); setForm(emptyForm); }}>Cancel</button>}
      </form>
      <section className="panel">
        <DataTable rows={rows} columns={[
          { key: 'employeeId', label: 'Employee ID' },
          { key: 'fullName', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'department', label: 'Department' },
          { key: 'designation', label: 'Designation' },
          { key: 'isActive', label: 'Status', render: (row) => <StatusBadge status={row.isActive ? 'Active' : 'Inactive'} /> },
          { key: 'actions', label: 'Actions', render: (row) => <div className="row-actions"><button className="secondary small" onClick={() => edit(row)}>Edit</button><button className="danger small" onClick={() => deactivate(row)}>Deactivate</button></div> }
        ]} />
      </section>
    </div>
  );
};

export default AdminEmployees;
