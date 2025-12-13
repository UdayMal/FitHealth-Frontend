import React from "react";
import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="App">
      {/* Background Video */}
      <video autoPlay loop muted className="background-video">
        <source src="/fitness-man.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="overlay">

        {/* Navbar */}
        <nav className="navbar">
          <div className="logo">FitHealth</div>

          <ul className="nav-links">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/features">Unique Features</Link></li>
            <li><Link to="/formpage">Fill Form</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>

          <div className="nav-buttons">
            <Link to="/login" className="btn-login">Login</Link>
            <Link to="/signup" className="btn-signup">Signup</Link>
          </div>
        </nav>

        {/* Page Content */}
        <Outlet />

      </div>
    </div>
  );
};

export default Layout;
