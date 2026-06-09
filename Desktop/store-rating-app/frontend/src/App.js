import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminStores from './pages/AdminStores';
import UserStores from './pages/UserStores';
import OwnerDashboard from './pages/OwnerDashboard';
import ChangePassword from './pages/ChangePassword';
import './index.css';

const Layout = ({ children }) => (
  <div className="app">
    <Sidebar />
    <main className="main-content">{children}</main>
  </div>
);

const RootRedirect = () => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  const map = { admin: '/admin/dashboard', user: '/user/stores', store_owner: '/owner/dashboard' };
  return <Navigate to={map[user.role] || '/login'} replace />;
};

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin/dashboard" element={
          <ProtectedRoute role="admin"><Layout><AdminDashboard /></Layout></ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute role="admin"><Layout><AdminUsers /></Layout></ProtectedRoute>
        } />
        <Route path="/admin/stores" element={
          <ProtectedRoute role="admin"><Layout><AdminStores /></Layout></ProtectedRoute>
        } />

        <Route path="/user/stores" element={
          <ProtectedRoute role="user"><Layout><UserStores /></Layout></ProtectedRoute>
        } />
        <Route path="/user/password" element={
          <ProtectedRoute role="user"><Layout><ChangePassword /></Layout></ProtectedRoute>
        } />

        <Route path="/owner/dashboard" element={
          <ProtectedRoute role="store_owner"><Layout><OwnerDashboard /></Layout></ProtectedRoute>
        } />
        <Route path="/owner/password" element={
          <ProtectedRoute role="store_owner"><Layout><ChangePassword /></Layout></ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
