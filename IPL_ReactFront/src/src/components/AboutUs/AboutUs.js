import React from 'react';
import { Link } from 'react-router-dom';
import './AboutUs.css';

const AboutUsPage = () => {
  return (
    <div className="about-us-page">
      <nav className="navbar">
        <div className="navbar-logo-title">
          <Link to="/" className="navbar-logo-link">
            <img
              src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
              alt="ipl-logo"
              className="navbar-logo"
            />
          </Link>
          <h1 className="navbar-title">IPL Dashboard</h1>
        </div>
        <ul className="navbar-links">
          <li>
            <Link to="/home" className="nav-link">Home</Link>
          </li>
          <li>
            <Link to="/contact" className="nav-link">Contact</Link>
          </li>
          <li>
            <Link to="/about" className="nav-link">About Us</Link>
          </li>
        </ul>
        <Link to="/login">
          <button className="login-button">Login</button>
        </Link>
      </nav>
      
      <div className="about-content">
        <h1>About Us</h1>
        <p>
          Welcome to the IPL Dashboard! We are a team of passionate developers dedicated to providing the latest information and statistics on the Indian Premier League (IPL).
          Our goal is to enhance the experience of cricket fans by delivering real-time updates and insights, including live match scores, team details, and more.
        </p>
        <h2>Our Mission</h2>
        <p>
          Our mission is to make it easier for IPL fans to stay updated with everything related to the league. Whether you're tracking live scores or looking for team info, we’ve got you covered!
        </p>
        
        <h2>Meet the Team</h2>
        <ul className="team-list">
          <li>Soham Satalkar - Full Stack Developer</li>
          <li>John Doe - Frontend Developer</li>
          <li>Jane Smith - Backend Developer</li>
        </ul>
        
        <h2>Contact Us</h2>
        <p>If you have any suggestions, questions, or feedback, feel free to reach out to us!</p>
      </div>
    </div>
  );
};

export default AboutUsPage;
