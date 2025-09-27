import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const getJobs = async () => {
      const res = await axios.get('/api/jobs');
      setJobs(res.data);
    };
    getJobs();
  }, []);

  return (
    <div className="container">
      <h1 className="large text-primary">Jobs</h1>
      <p className="lead">
        <i className="fas fa-briefcase"></i> Browse and apply for jobs
      </p>
      <div className="jobs">
        {jobs.map((job) => (
          <div key={job._id} className="job bg-light">
            <div>
              <h2>{job.title}</h2>
              <h4>{job.employer.name}</h4>
              <p>{job.location}</p>
            </div>
            <div>
              <Link to={`/job/${job._id}`} className="btn btn-primary">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;