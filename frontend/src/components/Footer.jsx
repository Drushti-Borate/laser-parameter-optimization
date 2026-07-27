import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} AI/ML Research Team. All rights reserved.</p>
      <div className="footer-links">
        <span>v1.0.0</span>
        <span className="dot">•</span>
        <span>Prediction Service</span>
      </div>
    </footer>
  );
};

export default Footer;
