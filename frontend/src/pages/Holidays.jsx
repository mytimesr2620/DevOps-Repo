import { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';

const fmt = (date) => date ? new Date(date).toLocaleDateString() : '-';

const Holidays = () => {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/holidays').then((res) => setRows(res.data)).catch(setError); }, []);
  return (
    <div className="stack">
      <h2>Holiday Calendar</h2>
      {error && <div className="alert danger">{error}</div>}
      <div className="calendar-grid">
        {rows.map((item) => (
          <div className="calendar-day" key={item._id}>
            <span>{new Date(item.date).toLocaleString('default', { month: 'short' })}</span>
            <strong>{new Date(item.date).getDate()}</strong>
            <p>{item.name}</p>
            <small>{item.day} · {item.type}</small>
          </div>
        ))}
      </div>
      <section className="panel">
        <h3>Holiday List</h3>
        <DataTable rows={rows} columns={[
          { key: 'name', label: 'Holiday Name' },
          { key: 'date', label: 'Date', render: (row) => fmt(row.date) },
          { key: 'day', label: 'Day' },
          { key: 'location', label: 'Location' },
          { key: 'type', label: 'Holiday Type' }
        ]} />
      </section>
    </div>
  );
};

export default Holidays;
