import React from 'react';
import { Link } from 'react-router-dom';
import './AboutUs.css';

const teamMembers = [
  {
    name: 'Sumit Deshmukh',
    role: 'Full-Stack Developer',
    description: 'A Full Stack Developer is skilled in both front-end (user-facing) and back-end (server-side) technologies. They can build complete web applications and systems, handling everything from designing user interfaces to managing databases and server infrastructure',
    image: process.env.PUBLIC_URL + '/img/S.jpeg',
  },
  {
    name: 'Soham Satalkar',
    role: 'Back-end Developer',
    description: 'A Backend Developer focuses on the server-side of web development. They build and maintain the core logic, databases, APIs, and other components that power applications behind the scenes.',
    image: process.env.PUBLIC_URL + '/img/SS.jpeg',
  },
  {
    name: 'Tejas Patil',
    role: 'UI-Designer',
    description: 'A UI Designer specializes in creating visually appealing and user-friendly interfaces. They ensure that the design of a product is intuitive and visually cohesive, focusing on how users interact with the application',
    image: process.env.PUBLIC_URL + '/img/T.jpeg',
  },
  {
    name: 'Vaishnodevi Ghodake ',
    role: 'Web-Designer',
    description: 'Passionate about designing visually stunning and intuitive user interfaces.',
    image: process.env.PUBLIC_URL + '/img/V.jpeg',
  },
  {
    name: 'Raj Kumar',
    role: 'Back-end Developer',
    description: 'A Backend Developer focuses on the server-side of web development.',
    image: process.env.PUBLIC_URL + '/img/R.jpeg',
  },
];

const AboutUsPage = () => {
  return (
    <div className="about-us-page">
       <header className="header">
            <div className="header-left">
              <Link to="/" className="header-title">
              <h1 className="header-title">IPL Dashboard</h1></Link>
              <nav className="nav-links">
                <Link to="/home" className="nav-item">Home</Link>
                <Link to="/contact" className="nav-item">Contact</Link>
                <Link to="/ScoreTable" className="nav-item">Score Table</Link>
                <Link to="/fixtures" className="nav-item">Fixtures</Link>
                <Link to="/about" className="nav-item">About</Link>
              </nav>
            </div>
            <div className="auth-links">
              <Link to="/login" className="auth-item">User Login</Link>
              <Link to="/admin" className="auth-item">Admin Login</Link>
              <Link to="/register" className="auth-item">Register</Link>
            </div>
          </header>

      {/* About Us Content */}
      <div className="About-cont">
        <h1>About Us</h1>
        <p>
          We are dedicated to providing the latest information and statistics on the Indian Premier League (IPL).
          Our goal is to enhance the experience of cricket fans by delivering real-time updates and insights.
        </p>
        <h2>Meet Our Team</h2>
        <div className="team-cards">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <img src={member.image} alt={`Portrait of ${member.name}`} className="team-card-img" />
              <h3 className="team-card-name">{member.name}</h3>
              <p className="team-card-role">{member.role}</p>
              <p className="team-card-description">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-section">
              <h4>TEAM</h4>
              <ul>
                <li><Link to="/team-matches/CSK">Chennai Super Kings</Link></li>
                <li><Link to="/team-matches/DC">Delhi Capitals</Link></li>
                <li><Link to="/team-matches/KKR">Kolkata Knight Riders</Link></li>
                <li><Link to="/team-matches/MI">Mumbai Indians</Link></li>
                <li><Link to="/team-matches/KXP">Kings XI Punjab</Link></li>
                <li><Link to="/team-matches/RR">Rajasthan Royals</Link></li>
                <li><Link to="/team-matches/RCB">Royal Challengers Bengaluru</Link></li>
                <li><Link to="/team-matches/SH">Sunrisers Hyderabad</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>ABOUT</h4>
              <ul>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                <li><Link to="/terms">Terms & Conditions</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>GUIDELINES</h4>
              <ul>
                <li><Link to="/brand-protection-guidelines">Brand Protection Guidelines</Link></li>
                <li><Link to="/governing-council">Governing Council</Link></li>
                <li><Link to="/match-playing-conditions">Match Playing Conditions</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>CONTACT</h4>
              <ul>
                <li><Link to="/contact">Contact Us</Link></li>
                <li><Link to="/sponsorship">Sponsorship</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 IPL Dashboard. All rights reserved.</p>
        </div>
      </footer>
    </div>   
  );
};

export default AboutUsPage;
