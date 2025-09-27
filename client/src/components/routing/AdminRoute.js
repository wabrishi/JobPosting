import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthContext from '../../context/authContext';

const AdminRoute = () => {
  const authContext = useContext(AuthContext);
  const { isAuthenticated, user, loading } = authContext;

  if (loading) {
    return <div>Loading...</div>;
  }

  return isAuthenticated && user && user.role === 'Admin' ? <Outlet /> : <Navigate to="/" />;
};

export default AdminRoute;