import React, { useEffect, useState } from 'react';
import api from '../api/axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard').then((res) => {
      setStats(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Dashboard</h2>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats?.totalUsers ?? 0}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card" style={{ '--accent': 'var(--green)' }}>
          <div className="stat-value" style={{ color: 'var(--green)' }}>{stats?.totalStores ?? 0}</div>
          <div className="stat-label">Total Stores</div>
        </div>
        <div className="stat-card" style={{ '--accent': 'var(--yellow)' }}>
          <div className="stat-value" style={{ color: 'var(--yellow)' }}>{stats?.totalRatings ?? 0}</div>
          <div className="stat-label">Total Ratings</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: 16, marginBottom: 16, color: 'var(--text2)' }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: 12 }}>
          <a href="/admin/users" className="btn btn-secondary">Manage Users</a>
          <a href="/admin/stores" className="btn btn-secondary">Manage Stores</a>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
