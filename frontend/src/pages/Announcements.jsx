import { useEffect, useState } from 'react';
import api from '../api/axios';

const Announcements = () => {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/announcements').then((res) => setRows(res.data)).catch(setError); }, []);
  return (
    <div className="stack">
      <h2>Company Announcements</h2>
      {error && <div className="alert danger">{error}</div>}
      <div className="announcement-grid">
        {rows.length ? rows.map((item) => (
          <article className="card announcement" key={item._id}>
            <span className="pill">{item.category}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <small>{new Date(item.publishDate).toLocaleDateString()} · {item.postedBy}</small>
          </article>
        )) : <div className="page-state">No announcements found.</div>}
      </div>
    </div>
  );
};

export default Announcements;
