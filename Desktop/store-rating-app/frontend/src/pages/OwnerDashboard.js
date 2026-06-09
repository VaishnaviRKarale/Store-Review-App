import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import StarRating from '../components/StarRating';

const OwnerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/owner/dashboard').then((res) => {
      setData(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Store Dashboard</h2>
      </div>

      <div style={{ marginBottom: 28 }}>
        <div className="stat-card" style={{ maxWidth: 280 }}>
          <div style={{ fontSize: 13, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
            Average Rating
          </div>
          {data?.averageRating ? (
            <div>
              <div style={{ fontFamily: 'Syne', fontSize: 40, fontWeight: 700, color: 'var(--yellow)', lineHeight: 1 }}>
                {data.averageRating}
              </div>
              <div style={{ marginTop: 8 }}>
                <StarRating value={Math.round(data.averageRating)} readOnly size={18} />
              </div>
              <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 6 }}>
                Based on {data.raters?.length ?? 0} rating{data.raters?.length !== 1 ? 's' : ''}
              </div>
            </div>
          ) : (
            <div style={{ color: 'var(--text3)', fontSize: 14 }}>No ratings yet</div>
          )}
        </div>
      </div>

      <div className="page-header">
        <h2 style={{ fontSize: 18 }}>Ratings from Users</h2>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr>
              <th>User Name</th>
              <th>Email</th>
              <th>Rating</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {!data?.raters?.length ? (
              <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--text2)', padding: 40 }}>No ratings received yet</td></tr>
            ) : data.raters.map((r) => (
              <tr key={r.id}>
                <td style={{ fontWeight: 500 }}>{r.name}</td>
                <td style={{ color: 'var(--text2)' }}>{r.email}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <StarRating value={r.rating} readOnly size={14} />
                    <span style={{ color: 'var(--yellow)', fontWeight: 600, fontSize: 13 }}>{r.rating}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--text2)', fontSize: 13 }}>
                  {new Date(r.updated_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OwnerDashboard;
