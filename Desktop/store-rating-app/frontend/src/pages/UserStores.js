import React, { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import SortHeader from '../components/SortHeader';
import StarRating from '../components/StarRating';

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: '', address: '' });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [ratingModal, setRatingModal] = useState(null);
  const [selectedRating, setSelectedRating] = useState(0);
  const [ratingError, setRatingError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchStores = useCallback(async () => {
    try {
      const res = await api.get('/stores', { params: { ...filters, sortBy, sortOrder } });
      setStores(res.data);
    } catch {}
    setLoading(false);
  }, [filters, sortBy, sortOrder]);

  useEffect(() => { fetchStores(); }, [fetchStores]);

  const handleSort = (field) => {
    if (sortBy === field) setSortOrder(s => s === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setSortOrder('asc'); }
  };

  const openRating = (store) => {
    setRatingModal(store);
    setSelectedRating(store.userRating || 0);
    setRatingError('');
  };

  const submitRating = async () => {
    if (!selectedRating) { setRatingError('Please select a rating'); return; }
    try {
      await api.post(`/stores/${ratingModal.id}/rate`, { rating: selectedRating });
      setRatingModal(null);
      fetchStores();
    } catch (err) {
      setRatingError(err.response?.data?.message || 'Failed to submit rating');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Browse Stores</h2>
      </div>

      <div className="filter-bar">
        <input placeholder="Search by name" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <input placeholder="Search by address" value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr>
              <SortHeader label="Store Name" field="name" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
              <SortHeader label="Address" field="address" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
              <SortHeader label="Overall Rating" field="averageRating" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
              <th>Your Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stores.length === 0 ? (
              <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text2)', padding: 40 }}>No stores found</td></tr>
            ) : stores.map((s) => (
              <tr key={s.id}>
                <td style={{ fontWeight: 500 }}>{s.name}</td>
                <td style={{ color: 'var(--text2)' }}>{s.address || '—'}</td>
                <td>
                  {s.averageRating ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <StarRating value={Math.round(s.averageRating)} readOnly size={14} />
                      <span style={{ color: 'var(--yellow)', fontSize: 13, fontWeight: 600 }}>{s.averageRating}</span>
                    </div>
                  ) : <span style={{ color: 'var(--text3)', fontSize: 13 }}>No ratings yet</span>}
                </td>
                <td>
                  {s.userRating ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <StarRating value={s.userRating} readOnly size={14} />
                      <span style={{ color: 'var(--text2)', fontSize: 13 }}>{s.userRating}</span>
                    </div>
                  ) : <span style={{ color: 'var(--text3)', fontSize: 13 }}>Not rated</span>}
                </td>
                <td>
                  <button className="btn btn-primary btn-sm" onClick={() => openRating(s)}>
                    {s.userRating ? 'Modify' : 'Rate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {ratingModal && (
        <div className="modal-overlay" onClick={() => setRatingModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ textAlign: 'center' }}>
            <h3>{ratingModal.userRating ? 'Update Rating' : 'Rate Store'}</h3>
            <p style={{ color: 'var(--text2)', marginBottom: 28, fontSize: 15 }}>{ratingModal.name}</p>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
              <StarRating value={selectedRating} onChange={setSelectedRating} size={36} />
            </div>
            {selectedRating > 0 && (
              <div style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 16 }}>
                {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][selectedRating]}
              </div>
            )}
            {ratingError && <div className="error-msg" style={{ textAlign: 'left' }}>{ratingError}</div>}
            <div className="modal-actions" style={{ justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setRatingModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={submitRating}>Submit Rating</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserStores;
