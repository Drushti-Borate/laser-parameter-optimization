import React from 'react';
import { Activity } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="navbar-logo">
          <Activity size={24} color="white" />
        </div>
        <div className="navbar-title">
          <h1>Laser Parameter Optimization</h1>
          <span className="navbar-subtitle">Nanosecond Process AI Predictor</span>
        </div>
      </div>
      <div className="navbar-user">
        <div className="avatar">D</div>
        <span>Drushti Borate</span>
      </div>
    </nav>
  );
};

export default Navbar;
