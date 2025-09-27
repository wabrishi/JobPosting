import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const EmployerDashboard = () => {
  const [postedJobs, setPostedJobs] = useState([]);

  useEffect(() => {
    const getPostedJobs = async () => {
      try {
        // This endpoint needs to be created - to get jobs by employer
        const res = await axios.get('/api/jobs/my-jobs');
        setPostedJobs(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    getPostedJobs();
  }, []);

  return (
    <div>
      <h2 className="my-2">Posted Jobs</h2>
      <Link to="/post-job" className="btn btn-primary my-1">Post a New Job</Link>
      <table className="table">
        <thead>
          <tr>
            <th>Job Title</th>
            <th>Applications</th>
          </tr>
        </thead>
        <tbody>
          {postedJobs.map((job) => (
            <tr key={job._id}>
              <td>{job.title}</td>
              <td>
                <Link to={`/job/${job._id}/applications`}>View Applications</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployerDashboard;