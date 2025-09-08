// src/components/Navbar.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/components/Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();

  // Check if user is logged in when component mounts
  useEffect(() => {
    checkAuthStatus();
    
    // Listen for storage events (for when user logs in/out from other tabs)
    window.addEventListener('storage', checkAuthStatus);
    
    // Cleanup
    return () => {
      window.removeEventListener('storage', checkAuthStatus);
    };
  }, []);

  const checkAuthStatus = () => {
    const userData = localStorage.getItem('userData');
    if (userData) {
      const parsedData = JSON.parse(userData);
      setIsLoggedIn(true);
      setUserRole(parsedData.role);
    } else {
      setIsLoggedIn(false);
      setUserRole(null);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLoginClick = () => {
    closeMenu();
    navigate('/login');
  };

  const handleSignupClick = () => {
    closeMenu();
    navigate('/signup');
  };

  const handleDashboardClick = () => {
    closeMenu();
    if (userRole === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  const handleLogout = () => {
    // Clear user data from localStorage
    localStorage.removeItem('userData');
    
    // Update state
    setIsLoggedIn(false);
    setUserRole(null);
    
    // Close menu
    closeMenu();
    
    // Redirect to home page
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" onClick={closeMenu}>
            <h2>PawFriends</h2>
          </Link>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMenu}>
            <span className="nav-icon">🏠</span>
            <span className="nav-text">Home</span>
          </Link>
          <Link to="/pets" className="nav-link" onClick={closeMenu}>
            <span className="nav-icon">🐾</span>
            <span className="nav-text">Adopt</span>
          </Link>
          <Link to="/process" className="nav-link" onClick={closeMenu}>
            <span className="nav-icon">📋</span>
            <span className="nav-text">Process</span>
          </Link>
          <Link to="/success" className="nav-link" onClick={closeMenu}>
            <span className="nav-icon">🌟</span>
            <span className="nav-text">Success Stories</span>
          </Link>
          <Link to="/contact" className="nav-link" onClick={closeMenu}>
            <span className="nav-icon">📞</span>
            <span className="nav-text">Contact</span>
          </Link>
          
          {/* Show Dashboard link if user is logged in */}
          {isLoggedIn && (
            <button className="nav-link" onClick={handleDashboardClick}>
              <span className="nav-icon">📊</span>
              <span className="nav-text">
                {userRole === 'admin' ? 'Admin Dashboard' : 'My Dashboard'}
              </span>
            </button>
          )}
        </div>
        
        <div className="nav-buttons">
          {isLoggedIn ? (
            // Show logout button if user is logged in
            <>
              <span className="welcome-text">
                Welcome, {userRole === 'admin' ? 'Admin' : 'User'}!
              </span>
              <button className="btn-secondary" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            // Show login/signup buttons if user is not logged in
            <>
              <button className="btn-secondary" onClick={handleLoginClick}>
                Login
              </button>
              <button className="btn-primary" onClick={handleSignupClick}>
                Sign Up
              </button>
            </>
          )}
        </div>
        
        <div className="menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;