import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const Job = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getJob = async () => {
      try {
        const res = await axios.get(`/api/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getJob();
  }, [id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!job) {
    return <div>Job not found</div>;
  }

  const { title, employer, location, salary, skills, experience, jobType, description } = job;

  return (
    <div className="container">
      <div className="job-grid">
        <div>
          <h1 className="large text-primary">{title}</h1>
          <h4>{employer.name}</h4>
          <p>{location}</p>
        </div>
        <div>
          <button className="btn btn-primary">Apply Now</button>
        </div>
      </div>

      <div className="job-details bg-light p-2">
        <div>
          <h3>Salary</h3>
          <p>{salary}</p>
        </div>
        <div>
          <h3>Skills Required</h3>
          <p>{skills.join(', ')}</p>
        </div>
        <div>
          <h3>Experience</h3>
          <p>{experience}</p>
        </div>
        <div>
          <h3>Job Type</h3>
          <p>{jobType}</p>
        </div>
      </div>

      <div className="job-description">
        <h3>Job Description</h3>
        <p>{description || 'No description provided.'}</p>
      </div>
    </div>
  );
};

export default Job;