import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const HomePage = () => {
  const { isAuthenticated, user } = useContext(AuthContext);

  return (
    <div className="blog-post" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <h1 className="post-title" style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>
        Welcome to Zaheir's WebDev Corner
      </h1>
      <p className="post-content" style={{ fontSize: '1.2rem', marginBottom: '2.5rem' }}>
        Discover insightful articles on modern front-end web development, React, state management, and responsive design.
      </p>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/posts" className="theme-toggle-btn" style={{ padding: '0.85rem 1.75rem', fontSize: '1rem', textDecoration: 'none' }}>
          Explore Blog →
        </Link>
        {!isAuthenticated ? (
          <Link to="/login" className="read-more-btn" style={{ padding: '0.85rem 1.75rem', fontSize: '1rem', border: '1px solid #18d297', borderRadius: '6px' }}>
            Login to Comment
          </Link>
        ) : (
          <span style={{ alignSelf: 'center', fontWeight: 'bold' }}>
            Logged in as {user.username}
          </span>
        )}
      </div>
    </div>
  );
};

export default HomePage;