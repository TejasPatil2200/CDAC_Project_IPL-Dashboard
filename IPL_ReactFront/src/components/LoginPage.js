import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const navigate = useNavigate();

  // Check if user is already logged in
  useEffect(() => {
    const authStatus = localStorage.getItem("isAuthenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/users/login", {
        email,
        password,
      });

      setSuccessMessage("Login successful!");
      setErrorMessage("");

      // Store authentication state
      localStorage.setItem("isAuthenticated", "true");
      setIsAuthenticated(true);

      setTimeout(() => {
        navigate("/home");
      }, 2000);
    } catch (error) {
      setErrorMessage("Invalid email or password");
      setSuccessMessage("");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    setIsAuthenticated(false);
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>IPL Dashboard Login</h2>

        {isAuthenticated ? (
          <>
            <p style={styles.successMessage}>You are already logged in.</p>
            <button onClick={handleLogout} style={styles.logoutButton}>
              Logout
            </button>
          </>
        ) : (
          <>
            {errorMessage && <p style={styles.errorMessage}>{errorMessage}</p>}
            {successMessage && <p style={styles.successMessage}>{successMessage}</p>}

            <form onSubmit={handleSubmit} style={styles.form}>
              <label style={styles.label}>Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={styles.input}
                placeholder="Enter your email"
              />

              <label style={styles.label}>Password:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
                placeholder="Enter your password"
              />

              <button type="submit" style={styles.button}>Login</button>
            </form>

            <p style={styles.registerText}>
              New user? <a href="/register" style={styles.link}>Register here</a>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

// Inline CSS Styles
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#0B2948", // Dark blue background
  },
  box: {
    width: "100%",
    maxWidth: "400px",
    background: "#ECECEC",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
  },
  title: {
    fontSize: "24px",
    marginBottom: "15px",
    color: "#F39C12", // Orange text
    fontWeight: "bold",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    textAlign: "left",
    margin: "10px 0 5px",
    fontWeight: "bold",
    fontSize: "16px",
    color: "#333",
  },
  input: {
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #888",
    borderRadius: "5px",
    fontSize: "16px",
    width: "100%",
    backgroundColor: "#fff",
    color: "#000",
  },
  button: {
    backgroundColor: "#F39C12",
    color: "white",
    padding: "12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
    fontSize: "16px",
    width: "100%",
    fontWeight: "bold",
  },
  logoutButton: {
    backgroundColor: "#D32F2F", // Red logout button
    color: "white",
    padding: "12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
    fontSize: "16px",
    width: "100%",
    fontWeight: "bold",
  },
  errorMessage: {
    color: "red",
    fontSize: "14px",
  },
  successMessage: {
    color: "green",
    fontSize: "14px",
  },
  registerText: {
    marginTop: "10px",
  },
  link: {
    color: "#007bff",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default LoginPage;
