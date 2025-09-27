import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div>
      <h1 className="large text-primary">Admin Dashboard</h1>
      <div className="list-group">
        <Link to="/admin/users" className="list-group-item list-group-item-action">
          Manage Users
        </Link>
        <Link to="/admin/jobs" className="list-group-item list-group-item-action">
          Manage Jobs
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;