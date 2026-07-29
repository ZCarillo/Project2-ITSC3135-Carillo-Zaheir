import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="blog-header">
      <div className="header-container">
        <h1 className="logo">
          <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
            Zaheir Carillo's Blog
          </Link>
        </h1>
        <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/posts">Blog Posts</Link>
          <Link to="/contact">Contact</Link>
          
          {isAuthenticated ? (
            <>
              <span style={{ color: '#18d297', fontSize: '0.875rem' }}>
                Hi, {user?.username}
              </span>
              <button 
                onClick={handleLogout} 
                className="theme-toggle-btn" 
                style={{ backgroundColor: '#ef4444', color: '#ffffff' }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}

          {/* Theme Toggle Button */}
          <button onClick={toggleTheme} className="theme-toggle-btn">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;