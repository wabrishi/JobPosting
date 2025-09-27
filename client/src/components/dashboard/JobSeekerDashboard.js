import React, { useState, useEffect } from 'react';
import axios from 'axios';

const JobSeekerDashboard = () => {
  const [appliedJobs, setAppliedJobs] = useState([]);

  useEffect(() => {
    const getAppliedJobs = async () => {
      try {
        const res = await axios.get('/api/applications/my-applications');
        setAppliedJobs(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    getAppliedJobs();
  }, []);

  return (
    <div>
      <h2 className="my-2">Applied Jobs</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Job Title</th>
            <th>Company</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {appliedJobs.map((app) => (
            <tr key={app._id}>
              <td>{app.job.title}</td>
              <td>{app.job.employer.name}</td>
              <td>{app.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JobSeekerDashboard;