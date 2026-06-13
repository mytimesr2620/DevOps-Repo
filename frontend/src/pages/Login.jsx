import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Email and password are required.');
      return;
    }
    try {
      setLoading(true);
      const loggedIn = await login(form.email, form.password);
      navigate(loggedIn.role === 'admin' ? '/admin' : '/dashboard');
    } catch (message) {
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={submit}>
        <span className="eyebrow">Employee Service Portal</span>
        <h1>Sign in</h1>
        <p>Use your company credentials to access employee services.</p>
        {error && <div className="alert danger">{error}</div>}
        <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        <button disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
        <div className="credentials">
          <strong>Employee:</strong> employee@company.com / employee123<br />
          <strong>Admin:</strong> admin@company.com / admin123
        </div>
      </form>
    </main>
  );
};

export default Login;
