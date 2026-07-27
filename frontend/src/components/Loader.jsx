import React from 'react';
import './Loader.css';

const Loader = ({ message = "Processing Prediction..." }) => {
  return (
    <div className="loader-container">
      <div className="spinner">
        <div className="bounce1"></div>
        <div className="bounce2"></div>
        <div className="bounce3"></div>
      </div>
      <p className="loader-message">{message}</p>
    </div>
  );
};

export default Loader;
