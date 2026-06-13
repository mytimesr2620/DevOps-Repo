import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';

const fmt = (date) => date ? new Date(date).toLocaleDateString() : '-';

const MyRequests = () => {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/my-requests').then((res) => setRows(res.data)).catch(setError); }, []);
  return (
    <div className="stack">
      <h2>My Requests</h2>
      {error && <div className="alert danger">{error}</div>}
      <section className="panel">
        <DataTable rows={rows} columns={[
          { key: 'requestId', label: 'Request ID', render: (row) => row.requestId.slice(-8) },
          { key: 'requestType', label: 'Request Type' },
          { key: 'subject', label: 'Subject' },
          { key: 'submittedDate', label: 'Submitted', render: (row) => fmt(row.submittedDate) },
          { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
          { key: 'lastUpdatedDate', label: 'Last Updated', render: (row) => fmt(row.lastUpdatedDate) },
          { key: 'details', label: 'Details', render: (row) => <button className="secondary small" onClick={() => setSelected(row)}>View</button> }
        ]} />
      </section>
      {selected && (
        <section className="panel">
          <div className="page-title"><h3>{selected.requestType} Details</h3><button className="secondary" onClick={() => setSelected(null)}>Close</button></div>
          <pre className="details-pre">{JSON.stringify(selected.details, null, 2)}</pre>
        </section>
      )}
    </div>
  );
};

export default MyRequests;
