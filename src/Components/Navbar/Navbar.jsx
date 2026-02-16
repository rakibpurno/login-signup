import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

const Navbar = () => {

  return (

    <nav className="navbar">

      <h2 className="logo">MyWebsite</h2>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/contact">Contact</Link>

        <Link to="/login">Login</Link>

        <Link to="/signup" className="signup-btn">
          Signup
        </Link>

      </div>

    </nav>

  );

};

export default Navbar;
