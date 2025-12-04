import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Footer.css'; 

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        
        <div className="footer-section">
          <div className="footer-brand">
            <span className="brand-blue">Survey</span>App
          </div>
        </div>

       
        <div className="footer-section">
          <h4 className="footer-title">Navigation</h4>
          <button onClick={() => navigate('/')} className="footer-link">Home Page</button>
          <button onClick={() => navigate('/all-surveys')} className="footer-link">All Surveys</button>
          <button onClick={() => navigate('/add-survey')} className="footer-link">Create New Survey</button>
        </div>


        <div className="footer-section">
          <h4 className="footer-title">Account</h4>
          <button onClick={() => navigate('/login')} className="footer-link">Login</button>
          <button onClick={() => navigate('/signup')} className="footer-link">Sign Up</button>
          <button onClick={() => navigate('/forgot-password')} className="footer-link">Forgot Password?</button>
        </div>

     
        <div className="copyright">
          &copy; {currentYear} SurveyApp. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;