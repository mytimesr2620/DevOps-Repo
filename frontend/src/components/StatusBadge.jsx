const tone = (status = '') => {
  const value = status.toLowerCase();
  if (['approved', 'completed', 'resolved', 'closed'].includes(value)) return 'success';
  if (['rejected', 'cancelled'].includes(value)) return 'danger';
  if (['in progress', 'waiting for user'].includes(value)) return 'info';
  return 'warning';
};

const StatusBadge = ({ status }) => <span className={`status ${tone(status)}`}>{status || 'Unknown'}</span>;

export default StatusBadge;
