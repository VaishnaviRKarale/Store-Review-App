import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = {
  admin: [
    { to: '/admin/dashboard', label: 'Dashboard', icon: '⬡' },
    { to: '/admin/users', label: 'Users', icon: '◈' },
    { to: '/admin/stores', label: 'Stores', icon: '◉' }
  ],
  user: [
    { to: '/user/stores', label: 'Browse Stores', icon: '◉' },
    { to: '/user/password', label: 'Change Password', icon: '⬡' }
  ],
  store_owner: [
    { to: '/owner/dashboard', label: 'Dashboard', icon: '⬡' },
    { to: '/owner/password', label: 'Change Password', icon: '◈' }
  ]
};

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const items = navItems[user?.role] || [];

  return (
    <aside style={{
      width: 240,
      minHeight: '100vh',
      background: 'var(--bg2)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 0'
    }}>
      <div style={{ padding: '0 24px 28px' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: 'var(--accent2)', letterSpacing: '-0.02em' }}>
          StoreRate
        </div>
        <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          {user?.role?.replace('_', ' ')}
        </div>
      </div>

      <div style={{ padding: '0 12px', flex: 1 }}>
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 8,
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 500,
              marginBottom: 4,
              color: isActive ? 'var(--accent2)' : 'var(--text2)',
              background: isActive ? 'rgba(124,106,247,0.12)' : 'transparent',
              transition: 'all 0.15s'
            })}
          >
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>

      <div style={{ padding: '12px 12px 0', borderTop: '1px solid var(--border)', marginTop: 12 }}>
        <div style={{ padding: '0 12px 12px' }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{user?.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text3)' }}>{user?.email}</div>
        </div>
        <button
          onClick={handleLogout}
          className="btn btn-secondary"
          style={{ width: '100%', justifyContent: 'center' }}
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
