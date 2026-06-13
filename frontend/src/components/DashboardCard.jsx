import { Link } from 'react-router-dom';

const DashboardCard = ({ title, value, text, to }) => {
  const body = (
    <div className="card dashboard-card">
      <p>{title}</p>
      {value !== undefined && <strong>{value}</strong>}
      {text && <span>{text}</span>}
    </div>
  );
  return to ? <Link className="card-link" to={to}>{body}</Link> : body;
};

export default DashboardCard;
