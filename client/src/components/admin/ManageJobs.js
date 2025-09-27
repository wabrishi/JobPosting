import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    try {
      const res = await axios.get('/api/admin/jobs', {
        headers: { 'x-auth-token': localStorage.getItem('token') },
      });
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const deleteJob = async (id) => {
    try {
      await axios.delete(`/api/admin/jobs/${id}`, {
        headers: { 'x-auth-token': localStorage.getItem('token') },
      });
      fetchJobs(); // Refresh the list
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="my-2">Manage Jobs</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Company</th>
            <th>Location</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job._id}>
              <td>{job.title}</td>
              <td>{job.employer.name}</td>
              <td>{job.location}</td>
              <td>
                <button onClick={() => deleteJob(job._id)} className="btn btn-danger btn-sm">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageJobs;