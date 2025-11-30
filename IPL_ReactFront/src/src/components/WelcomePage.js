import {Link} from 'react-router-dom';
import './WelcomePage.css';

const WelcomePage = () => {
  return (
    <div className="welcome-page">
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
      <div className="welcome-content">
        <h1 className="welcome-heading">Welcome to the IPL Dashboard</h1>
        <p className="welcome-description">
          Explore the latest IPL matches, team details, and statistics. Stay updated with the thrilling world of IPL!
        </p>
      </div>
    </div>
  );
};

export default WelcomePage;
