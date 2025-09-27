import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const ViewApplications = () => {
  const { id } = useParams();
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const res = await axios.get(`/api/applications/job/${id}`, {
        headers: { 'x-auth-token': localStorage.getItem('token') },
      });
      setApplications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchApplications();
    // eslint-disable-next-line
  }, [id]);

  const onStatusChange = async (appId, status) => {
    try {
        await axios.put(`/api/applications/${appId}`, { status }, {
            headers: { 'x-auth-token': localStorage.getItem('token') }
        });
        // Refresh applications to show the updated status
        fetchApplications();
    } catch (err) {
        console.error(err);
    }
  };

  return (
    <div>
      <h2 className="my-2">Applications for Job</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Candidate Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id}>
              <td>{app.jobSeeker.name}</td>
              <td>{app.jobSeeker.email}</td>
              <td>{app.jobSeeker.phone}</td>
              <td>{app.status}</td>
              <td>
                <button onClick={() => onStatusChange(app._id, 'Shortlisted')} className="btn btn-success btn-sm">Shortlist</button>
                <button onClick={() => onStatusChange(app._id, 'Rejected')} className="btn btn-danger btn-sm">Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewApplications;