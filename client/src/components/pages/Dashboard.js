import React, { useContext, useEffect } from 'react';
import AuthContext from '../../context/authContext';
import JobSeekerDashboard from '../dashboard/JobSeekerDashboard';
import EmployerDashboard from '../dashboard/EmployerDashboard';

const Dashboard = () => {
  const authContext = useContext(AuthContext);
  const { user, loadUser } = authContext;

  useEffect(() => {
    loadUser();
    // eslint-disable-next-line
  }, []);

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1 className="large text-primary">Dashboard</h1>
      {user.role === 'Job Seeker' ? (
        <JobSeekerDashboard />
      ) : (
        <EmployerDashboard />
      )}
    </div>
  );
};

export default Dashboard;