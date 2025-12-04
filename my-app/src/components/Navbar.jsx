import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserIdFromToken } from '../utils/authUtils'; 

const Navbar = () => {
  const navigate = useNavigate();
  const userId = getUserIdFromToken();

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.logo} onClick={() => navigate('/')}>
          <span style={{color: '#0ea5e9'}}>Survey</span>App
        </div>

        {/* Menu Items */}
        <div style={styles.menu}>
          {userId ? (
            <>
              <button onClick={() => navigate('/all-surveys')} style={styles.linkBtn}>All Surveys</button>
              <button onClick={() => navigate('/add-survey')} style={styles.primaryBtn}>+ Create Survey</button>
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => navigate('/login')} style={styles.linkBtn}>Login</button>
              <button onClick={() => navigate('/signup')} style={styles.primaryBtn}>Sign Up</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

// Inline styles specific to Navbar
const styles = {
  nav: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: '0.8rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
  },
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '800',
    color: '#0f172a',
    cursor: 'pointer',
    letterSpacing: '-1px',
  },
  menu: {
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
  },
  linkBtn: {
    background: 'none',
    color: '#64748b',
    boxShadow: 'none',
    padding: '8px 12px',
  },
  primaryBtn: {
    padding: '8px 20px',
    fontSize: '0.9rem',
  },
  logoutBtn: {
    background: 'none',
    border: '1px solid #ef4444',
    color: '#ef4444',
    boxShadow: 'none',
    padding: '7px 15px',
  }
};

export default Navbar;