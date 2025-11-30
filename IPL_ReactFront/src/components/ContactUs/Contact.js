import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

const ContactUsPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    feedbackType: '',
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFeedbackType = (type) => {
    setFormData({ ...formData, feedbackType: type });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message || !formData.feedbackType) {
      setErrorMessage('All fields are required.');
      setSuccessMessage('');
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccessMessage('Thank you! Your message has been submitted.');
        setErrorMessage('');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          message: '',
          feedbackType: '',
        });
      } else {
        setErrorMessage('Error submitting the form. Please try again.');
      }
    } catch (error) {
      setErrorMessage('Server error. Please try again later.');
    }
  };

  return (
    <div className="contact-us-page">
      {/* Navbar */}
      <header className="header">
        <div className="header-left">
          <Link to="/" className="header-title">
            <h1 className="header-title">IPL Dashboard</h1>
          </Link>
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

      {/* Contact Form */}
      <div className="contact-cont">
        <h1>Contact Us</h1>
        <p>If you have any questions, feel free to reach out to us!</p>

        <form onSubmit={handleSubmit} className="contact-form">
          {errorMessage && <p className="error-message">{errorMessage}</p>}
          {successMessage && <p className="success-message">{successMessage}</p>}

          <div className="form-group">
            <label htmlFor="firstName">First Name:</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter your first name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastName">Last Name:</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter your last name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message:</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message"
              rows="5"
            ></textarea>
          </div>

          <div className="form-group feedback-type">
            <p>Select Feedback Type:</p>
            <button
              type="button"
              className={`feedback-button ${formData.feedbackType === 'Comment' ? 'selected' : ''}`}
              onClick={() => handleFeedbackType('Comment')}
            >
              Comment
            </button>
            <button
              type="button"
              className={`feedback-button ${formData.feedbackType === 'Suggestion' ? 'selected' : ''}`}
              onClick={() => handleFeedbackType('Suggestion')}
            >
              Suggestion
            </button>
            <button
              type="button"
              className={`feedback-button ${formData.feedbackType === 'Question' ? 'selected' : ''}`}
              onClick={() => handleFeedbackType('Question')}
            >
              Question
            </button>
          </div>

          <button type="submit" className="submit-button">Submit</button>
        </form>
      </div>

      {/* Footer */}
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

export default ContactUsPage;
