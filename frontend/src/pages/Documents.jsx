import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';

const fmt = (date) => date ? new Date(date).toLocaleDateString() : '-';

const Documents = () => {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => {
      api.get(`/documents?search=${encodeURIComponent(search)}`).then((res) => setRows(res.data)).catch(setError);
    }, 250);
    return () => clearTimeout(timer);
  }, [search]);
  return (
    <div className="stack">
      <div className="page-title"><h2>Policies and Documents</h2><input className="search" placeholder="Search title or category" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      {error && <div className="alert danger">{error}</div>}
      <section className="panel">
        <DataTable rows={rows} columns={[
          { key: 'title', label: 'Document Title' },
          { key: 'category', label: 'Category' },
          { key: 'description', label: 'Description' },
          { key: 'uploadedDate', label: 'Uploaded', render: (row) => fmt(row.uploadedDate) },
          { key: 'fileUrl', label: 'Download', render: (row) => row.fileUrl ? <a href={row.fileUrl} target="_blank" rel="noreferrer">Open</a> : 'Not available' }
        ]} />
      </section>
    </div>
  );
};

export default Documents;
