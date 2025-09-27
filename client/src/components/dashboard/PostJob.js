import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PostJob = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    salary: '',
    skills: '',
    experience: '',
    jobType: 'Full-time',
  });

  const { title, location, salary, skills, experience, jobType } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    const jobData = {
      ...formData,
      skills: skills.split(',').map((skill) => skill.trim()),
    };
    try {
      await axios.post('/api/jobs', jobData, {
        headers: { 'x-auth-token': localStorage.getItem('token') },
      });
      navigate('/dashboard');
    } catch (err) {
      console.error(err.response.data);
    }
  };

  return (
    <div className="form-container">
      <h1>
        <span className="text-primary">Post</span> a Job
      </h1>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="title">Job Title</label>
          <input type="text" name="title" value={title} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input type="text" name="location" value={location} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="salary">Salary</label>
          <input type="text" name="salary" value={salary} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="skills">Skills (comma separated)</label>
          <input type="text" name="skills" value={skills} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="experience">Experience</label>
          <input type="text" name="experience" value={experience} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="jobType">Job Type</label>
          <select name="jobType" value={jobType} onChange={onChange}>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
        <input type="submit" value="Post Job" className="btn btn-primary btn-block" />
      </form>
    </div>
  );
};

export default PostJob;