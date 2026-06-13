import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const employeeLinks = [
  ['Dashboard', '/dashboard'],
  ['My Profile', '/profile'],
  ['Apply Leave', '/leave'],
  ['IT Support', '/it-support'],
  ['HR Services', '/hr-requests'],
  ['Announcements', '/announcements'],
  ['Documents', '/documents'],
  ['Holidays', '/holidays'],
  ['My Requests', '/my-requests']
];

const adminLinks = [
  ['Dashboard', '/admin'],
  ['Employees', '/admin/employees'],
  ['Leave Requests', '/admin/leaves'],
  ['IT Tickets', '/admin/it-tickets'],
  ['HR Requests', '/admin/hr-requests'],
  ['Announcements', '/admin/announcements'],
  ['Documents', '/admin/documents'],
  ['Holidays', '/admin/holidays']
];

const Sidebar = () => {
  const { user } = useAuth();
  const links = user?.role === 'admin' ? adminLinks : employeeLinks;
  return (
    <aside className="sidebar">
      <div className="brand">
        <span>ESP</span>
        <strong>Service Portal</strong>
      </div>
      <nav>
        {links.map(([label, to]) => (
          <NavLink key={to} to={to} end={to === '/dashboard' || to === '/admin'}>{label}</NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
