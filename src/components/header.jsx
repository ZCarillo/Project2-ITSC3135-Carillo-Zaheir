import React from 'react';

const Header = () => {
  return (
    <header className="blog-header">
      <div className="header-container">
        <h1 className="logo">My Blog</h1>
        <nav className="navbar">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;