import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import LoginPage from "./components/LoginPage";
import RegistrationPage from "./components/RegistrationPage";
import WelcomePage from "./components/WelcomePage";
import ContactForm from "./components/ContactUs/Contact";
import AboutUs from "./components/AboutUs/AboutUs";
import ScoreTable from "./components/ScoreTable/ScoreTable";
import Home from "./components/Home";
import NotFound from "./components/NotFound";
import TeamMatches from "./components/TeamMatches";
import Fixtures from "./components/Fixtures";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import ScoreTableUpdate from "./components/ScoreTableUpdate";
import FixturesUpdate from "./components/FixturesUpdate";

import "./App.css";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is already authenticated (e.g., after page refresh)
  useEffect(() => {
    const storedAuth = localStorage.getItem("isAuthenticated");
    if (storedAuth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<LoginPage setIsAuthenticated={setIsAuthenticated} />} />
      <Route path="/register" element={<RegistrationPage setIsAuthenticated={setIsAuthenticated} />} />
      <Route path="/contact" element={<ContactForm />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/scoretable" element={<ScoreTable />} />
      <Route path="/team-matches/:id" element={<TeamMatches />} />
      <Route path="/fixtures" element={<Fixtures />} />

      {/* ✅ Admin Routes */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/admin/scoretable" element={<ScoreTableUpdate />} />
      <Route path="/admin/fixtures" element={<FixturesUpdate />} />

      {/* 404 Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
