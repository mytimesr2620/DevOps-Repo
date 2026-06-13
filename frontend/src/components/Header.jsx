import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  return (
    <header className="topbar">
      <div>
        <span className="eyebrow">Employee Service Portal</span>
        <h1>{user?.role === 'admin' ? 'Admin Workspace' : 'Employee Workspace'}</h1>
      </div>
      <div className="user-menu">
        <span>{user?.name}</span>
        <button className="secondary" onClick={logout}>Logout</button>
      </div>
    </header>
  );
};

export default Header;
