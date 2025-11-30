import {useState} from 'react';
import './RegistrationPage.css';

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    const {name, email, number, password} = formData;

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!email.includes('@')) {
      newErrors.email = 'Enter a valid email';
    }
    if (!/^\d{10}$/.test(number)) {
      newErrors.number = 'Enter a valid 10-digit number';
    }
    if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }
    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length === 0) {
      alert('Registration successful');
      // Add registration logic here
    } else {
      setErrors(validationErrors);
    }
  };

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData({...formData, [name]: value});
  };

  return (
    <div className="registration-container">
      <div className="logo-title-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
          alt="ipl logo"
          className="ipl-logo"
        />
        <h1 className="dashboard-heading">IPL Dashboard - Register</h1>
      </div>
      <form className="registration-form" onSubmit={handleSubmit}>
        <label className="label" htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          className="input"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <label className="label" htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          className="input"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label className="label" htmlFor="number">Phone Number:</label>
        <input
          type="text"
          id="number"
          name="number"
          className="input"
          value={formData.number}
          onChange={handleChange}
        />
        {errors.number && <p className="error">{errors.number}</p>}

        <label className="label" htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          className="input"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit" className="register-btn">Register</button>
        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
};

export default RegistrationPage;
