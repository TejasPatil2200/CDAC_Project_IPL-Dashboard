import { useState } from 'react';
import './LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Email: ${email}, Password: ${password}`);
  };

  return (
    <div className="login-container">
      <div className="logo-title-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
          alt="ipl-logo"
          className="ipl-logo"
        />
        <h1 className="login-heading">IPL Dashboard - Login</h1>
      </div>
      <form className="login-form" onSubmit={handleSubmit}>
        <label className="label" htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          className="input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label className="label" htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          className="input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="login-btn">Login</button>
        <p className="register-link">
          New user? <a href="/register">Register</a>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
