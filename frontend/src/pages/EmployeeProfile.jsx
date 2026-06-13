import { useState } from 'react';
import api from '../api/axios';
import FormInput from '../components/FormInput';
import { useAuth } from '../context/AuthContext';

const EmployeeProfile = () => {
  const { user } = useAuth();
  const employee = user.employee || {};
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ phone: '', address: '', emergencyContact: '', bankDetails: '', otherInfo: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/profile-updates', form);
      setMessage('Profile update request submitted.');
      setShowForm(false);
      setForm({ phone: '', address: '', emergencyContact: '', bankDetails: '', otherInfo: '' });
    } catch (err) {
      setError(err);
    }
  };

  const rows = [
    ['Full name', employee.fullName], ['Employee ID', employee.employeeId], ['Email', employee.email], ['Phone', employee.phone],
    ['Department', employee.department], ['Designation', employee.designation], ['Manager', employee.manager], ['Work location', employee.workLocation],
    ['Date of joining', employee.dateOfJoining ? new Date(employee.dateOfJoining).toLocaleDateString() : '-'], ['Employment type', employee.employmentType],
    ['Emergency contact name', employee.emergencyContactName], ['Emergency contact number', employee.emergencyContactNumber]
  ];

  return (
    <div className="stack">
      <div className="page-title"><h2>My Profile</h2><button onClick={() => setShowForm(!showForm)}>Request Profile Update</button></div>
      {message && <div className="alert success">{message}</div>}
      {error && <div className="alert danger">{error}</div>}
      <section className="panel detail-grid">{rows.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value || '-'}</strong></div>)}</section>
      {showForm && (
        <form className="panel form-grid" onSubmit={submit}>
          <FormInput label="Phone number" name="phone" value={form.phone} onChange={onChange} />
          <FormInput label="Address" name="address" value={form.address} onChange={onChange} textarea />
          <FormInput label="Emergency contact" name="emergencyContact" value={form.emergencyContact} onChange={onChange} />
          <FormInput label="Bank details" name="bankDetails" value={form.bankDetails} onChange={onChange} textarea />
          <FormInput label="Other information" name="otherInfo" value={form.otherInfo} onChange={onChange} textarea />
          <button>Submit Request</button>
        </form>
      )}
    </div>
  );
};

export default EmployeeProfile;
