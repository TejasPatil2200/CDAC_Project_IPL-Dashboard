import { Routes, Route } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import RegistrationPage from './components/RegistrationPage';
import WelcomePage from './components/WelcomePage';
import ContactForm from './components/ContactUs/Contact';
import AboutUs from './components/AboutUs/AboutUs';

import Home from './components/Home';
import NotFound from './components/NotFound';
import TeamMatches from './components/TeamMatches';

import './App.css';

const App = () => (
  <Routes>
    <Route path="/" element={<WelcomePage />} />
    <Route path="/home" element={<Home />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/contact" element={<ContactForm />} />
    <Route path="/about" element={<AboutUs />} />
    <Route path="/register" element={<RegistrationPage />} />
    <Route path="/team-matches/:id" element={<TeamMatches />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default App;
