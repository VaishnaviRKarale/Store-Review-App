import React, { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import SortHeader from '../components/SortHeader';
import StarRating from '../components/StarRating';
import { validateName, validateEmail, validateAddress } from '../utils/validators';

const AdminStores = () => {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [formErrors, setFormErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [storeOwners, setStoreOwners] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStores = useCallback(async () => {
    try {
      const res = await api.get('/admin/stores', { params: { ...filters, sortBy, sortOrder } });
      setStores(res.data);
    } catch {}
    setLoading(false);
  }, [filters, sortBy, sortOrder]);

  useEffect(() => { fetchStores(); }, [fetchStores]);

  useEffect(() => {
    api.get('/admin/users', { params: { role: 'store_owner' } }).then((res) => setStoreOwners(res.data)).catch(() => {});
  }, []);

  const handleSort = (field) => {
    if (sortBy === field) setSortOrder(s => s === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setSortOrder('asc'); }
  };

  const validateForm = () => {
    const e = {};
    const nameErr = validateName(form.name);
    const emailErr = validateEmail(form.email);
    const addrErr = validateAddress(form.address);
    if (nameErr) e.name = nameErr;
    if (emailErr) e.email = emailErr;
    if (addrErr) e.address = addrErr;
    return e;
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setServerError('');
    const errs = validateForm();
    if (Object.keys(errs).length > 0) { setFormErrors(errs); return; }
    setFormErrors({});
    try {
      await api.post('/admin/stores', form);
      setShowModal(false);
      setForm({ name: '', email: '', address: '', owner_id: '' });
      fetchStores();
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to create store');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Stores</h2>
        <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>+ Add Store</button>
      </div>

      <div className="filter-bar">
        {['name', 'email', 'address'].map((key) => (
          <input key={key} placeholder={`Filter by ${key}`} value={filters[key]}
            onChange={(e) => setFilters({ ...filters, [key]: e.target.value })} />
        ))}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr>
              <SortHeader label="Name" field="name" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
              <SortHeader label="Email" field="email" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
              <SortHeader label="Address" field="address" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
              <SortHeader label="Rating" field="averageRating" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
            </tr>
          </thead>
          <tbody>
            {stores.length === 0 ? (
              <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--text2)', padding: 40 }}>No stores found</td></tr>
            ) : stores.map((s) => (
              <tr key={s.id}>
                <td style={{ fontWeight: 500 }}>{s.name}</td>
                <td style={{ color: 'var(--text2)' }}>{s.email}</td>
                <td style={{ color: 'var(--text2)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.address || '—'}</td>
                <td>
                  {s.averageRating ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <StarRating value={Math.round(s.averageRating)} readOnly size={14} />
                      <span style={{ color: 'var(--yellow)', fontSize: 13 }}>{s.averageRating}</span>
                    </div>
                  ) : <span style={{ color: 'var(--text3)', fontSize: 13 }}>No ratings</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Store</h3>
            {serverError && <div className="error-msg">{serverError}</div>}
            <form onSubmit={handleCreate}>
              {[['name', 'Store Name', 'text'], ['email', 'Email', 'email'], ['address', 'Address', 'text']].map(([k, lbl, type]) => (
                <div className="form-group" key={k}>
                  <label>{lbl}</label>
                  <input type={type} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={formErrors[k] ? 'error' : ''} />
                  {formErrors[k] && <div className="field-error">{formErrors[k]}</div>}
                </div>
              ))}
              <div className="form-group">
                <label>Store Owner (optional)</label>
                <select value={form.owner_id} onChange={(e) => setForm({ ...form, owner_id: e.target.value })}>
                  <option value="">No owner assigned</option>
                  {storeOwners.map((o) => (
                    <option key={o.id} value={o.id}>{o.name}</option>
                  ))}
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Store</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminStores;
