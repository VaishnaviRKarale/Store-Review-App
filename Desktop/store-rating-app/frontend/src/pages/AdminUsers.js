import React, { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import SortHeader from '../components/SortHeader';
import { validateName, validateEmail, validatePassword, validateAddress } from '../utils/validators';

const roleBadge = (role) => {
  const cls = role === 'admin' ? 'badge-admin' : role === 'store_owner' ? 'badge-owner' : 'badge-user';
  const label = role === 'store_owner' ? 'Store Owner' : role === 'admin' ? 'Admin' : 'User';
  return <span className={`badge ${cls}`}>{label}</span>;
};

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', role: 'user' });
  const [formErrors, setFormErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    try {
      const params = { ...filters, sortBy, sortOrder };
      const res = await api.get('/admin/users', { params });
      setUsers(res.data);
    } catch {}
    setLoading(false);
  }, [filters, sortBy, sortOrder]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleSort = (field) => {
    if (sortBy === field) setSortOrder(s => s === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setSortOrder('asc'); }
  };

  const validateForm = () => {
    const e = {};
    const nameErr = validateName(form.name);
    const emailErr = validateEmail(form.email);
    const passErr = validatePassword(form.password);
    const addrErr = validateAddress(form.address);
    if (nameErr) e.name = nameErr;
    if (emailErr) e.email = emailErr;
    if (passErr) e.password = passErr;
    if (addrErr) e.address = addrErr;
    if (!form.role) e.role = 'Role is required';
    return e;
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setServerError('');
    const errs = validateForm();
    if (Object.keys(errs).length > 0) { setFormErrors(errs); return; }
    setFormErrors({});
    try {
      await api.post('/admin/users', form);
      setShowModal(false);
      setForm({ name: '', email: '', password: '', address: '', role: 'user' });
      fetchUsers();
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to create user');
    }
  };

  const openDetail = async (id) => {
    try {
      const res = await api.get(`/admin/users/${id}`);
      setSelectedUser(res.data);
    } catch {}
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Users</h2>
        <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>+ Add User</button>
      </div>

      <div className="filter-bar">
        {['name', 'email', 'address'].map((key) => (
          <input key={key} placeholder={`Filter by ${key}`} value={filters[key]}
            onChange={(e) => setFilters({ ...filters, [key]: e.target.value })} />
        ))}
        <select value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })}>
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="store_owner">Store Owner</option>
        </select>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr>
              <SortHeader label="Name" field="name" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
              <SortHeader label="Email" field="email" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
              <SortHeader label="Address" field="address" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
              <SortHeader label="Role" field="role" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text2)', padding: 40 }}>No users found</td></tr>
            ) : users.map((u) => (
              <tr key={u.id}>
                <td style={{ fontWeight: 500 }}>{u.name}</td>
                <td style={{ color: 'var(--text2)' }}>{u.email}</td>
                <td style={{ color: 'var(--text2)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.address || '—'}</td>
                <td>{roleBadge(u.role)}</td>
                <td>
                  <button className="btn btn-secondary btn-sm" onClick={() => openDetail(u.id)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Add New User</h3>
            {serverError && <div className="error-msg">{serverError}</div>}
            <form onSubmit={handleCreate}>
              {[['name', 'Full Name', 'text'], ['email', 'Email', 'email'], ['password', 'Password', 'password'], ['address', 'Address', 'text']].map(([k, lbl, type]) => (
                <div className="form-group" key={k}>
                  <label>{lbl}</label>
                  <input type={type} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={formErrors[k] ? 'error' : ''} />
                  {formErrors[k] && <div className="field-error">{formErrors[k]}</div>}
                </div>
              ))}
              <div className="form-group">
                <label>Role</label>
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option value="user">Normal User</option>
                  <option value="admin">Admin</option>
                  <option value="store_owner">Store Owner</option>
                </select>
                {formErrors.role && <div className="field-error">{formErrors.role}</div>}
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create User</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedUser && (
        <div className="modal-overlay" onClick={() => setSelectedUser(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>User Details</h3>
            <div style={{ display: 'grid', gap: 16 }}>
              {[['Name', selectedUser.name], ['Email', selectedUser.email], ['Address', selectedUser.address || '—'], ['Role', selectedUser.role]].map(([lbl, val]) => (
                <div key={lbl} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: 12 }}>
                  <span style={{ color: 'var(--text2)', fontSize: 13 }}>{lbl}</span>
                  <span style={{ fontWeight: 500 }}>{lbl === 'Role' ? roleBadge(val) : val}</span>
                </div>
              ))}
              {selectedUser.role === 'store_owner' && (
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: 12 }}>
                  <span style={{ color: 'var(--text2)', fontSize: 13 }}>Store Avg Rating</span>
                  <span style={{ fontWeight: 500, color: 'var(--yellow)' }}>{selectedUser.averageRating ?? 'No ratings yet'}</span>
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setSelectedUser(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
