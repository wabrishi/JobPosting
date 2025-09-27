import React from 'react';

const FAQ = () => {
  return (
    <div className="container">
      <h1 className="large text-primary">Frequently Asked Questions</h1>
      <div className="faq-item">
        <h4>How do I create an account?</h4>
        <p>You can create an account by clicking the "Register" button on the top right of the page. You can register as either a Job Seeker or an Employer.</p>
      </div>
      <div className="faq-item">
        <h4>How do I post a job?</h4>
        <p>To post a job, you must be registered as an Employer. Once you are logged in, you can navigate to your dashboard and click the "Post a New Job" button.</p>
      </div>
      <div className="faq-item">
        <h4>How do I apply for a job?</h4>
        <p>To apply for a job, you must be registered as a Job Seeker. You can browse jobs on the jobs page and click the "Apply Now" button on the job details page.</p>
      </div>
    </div>
  );
};

export default FAQ;