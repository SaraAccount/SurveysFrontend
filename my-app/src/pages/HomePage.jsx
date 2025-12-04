import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();

  const heroImageUrl = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop";

  return (
    <div className="home-container">
      <div className="hero-content">
        
        <h1 className="home-title">
          Welcome to <span className="highlight">SurveyApp</span>
        </h1>
        <p className="subtitle">
          The most advanced platform for creating, distributing, and analyzing surveys in real-time.
        </p>

        <div className="image-wrapper">
          <img 
            src={heroImageUrl} 
            alt="Data Analysis Dashboard" 
            className="hero-image" 
          />
        </div>

        <div className="main-actions-container">
          
          <div className="feature-card" onClick={() => navigate('/all-surveys')}>
            <div className="icon-circle">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" x2="12" y1="20" y2="10"/>
                <line x1="18" x2="18" y1="20" y2="4"/>
                <line x1="6" x2="6" y1="20" y2="16"/>
              </svg>
            </div>
            <h3>View Analytics</h3>
            <span>Browse all active surveys</span>
          </div>

          <div className="feature-card highlight-card" onClick={() => navigate('/add-survey')}>
            <div className="icon-circle">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="12" y1="18" x2="12" y2="12"/>
                <line x1="9" y1="15" x2="15" y2="15"/>
              </svg>
            </div>
            <h3>Create Survey</h3>
            <span>Start a new data collection</span>
          </div>

        </div>

        <div className="secondary-section">
          <p>Already have an account?</p>
          <div className="small-btn-row">
            <button onClick={() => navigate('/login')} className="text-link-btn">
              Login
            </button>
            <span className="divider">|</span>
            <button onClick={() => navigate('/signup')} className="text-link-btn">
              Sign Up
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HomePage;