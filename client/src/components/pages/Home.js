import React from 'react';

const Home = () => {
  return (
    <div>
      <section className="landing">
        <div className="dark-overlay">
          <div className="landing-inner">
            <h1 className="x-large">Find Your Next Job</h1>
            <p className="lead">
              Search and apply for jobs from top companies in your area.
            </p>
            <div className="search-form">
              <input type="text" placeholder="Job title, keywords..." />
              <input type="text" placeholder="Location" />
              <button className="btn btn-primary">Search</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;