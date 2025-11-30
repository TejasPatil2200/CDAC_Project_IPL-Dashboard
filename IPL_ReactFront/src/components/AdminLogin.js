import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/admin/login", {
        email,
        password,
      });
      console.log(response.data);
      if (response.data.token) {
        localStorage.setItem("adminToken", response.data.token);
        navigate("/admin-dashboard");
      }
    } catch (error) {
      setErrorMessage("Invalid email or password");
      console.log(error.response ? error.response.data : error.message);
    }
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.container}>
        <h2 style={styles.heading}>Admin Login</h2>
        {errorMessage && <p style={styles.errorMessage}>{errorMessage}</p>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <label style={styles.label}>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>Login</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  pageContainer: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#002147", // Dark Blue IPL Theme
  },
  container: {
    width: "400px",
    padding: "20px",
    background: "#f5f5f5",
    borderRadius: "8px",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
    textAlign: "center",
    color: "#002147",
  },
  heading: {
    color: "#ff9800", // IPL Orange Heading
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    textAlign: "left",
    fontWeight: "bold",
    color: "#002147",
    marginBottom: "5px",
  },
  input: {
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "4px",
    border: "1px solid #002147",
    fontSize: "16px",
    backgroundColor: "#fff",
    color: "#333",
  },
  button: {
    padding: "10px",
    backgroundColor: "#ff9800", // Orange CTA Button
    color: "#fff",
    fontSize: "16px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  errorMessage: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#d32f2f",
  },
};

export default AdminLogin;