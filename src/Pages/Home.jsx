
import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">

      <div className="home-content">
        <h1>Welcome to MyWebsite</h1>
        <p>
          Build your future with secure authentication and modern design.
          This is a simple React login/signup system with verification.
        </p>

        <Link to="/login" className="home-btn">
          Get Started
        </Link>
      </div>

    </div>
  );
};

export default Home;
