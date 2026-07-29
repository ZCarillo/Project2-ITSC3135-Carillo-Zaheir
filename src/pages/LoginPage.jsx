import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please fill in both fields.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    login(username);
    navigate('/posts');
  };

  return (
    <div className="blog-post" style={{ maxWidth: '450px', margin: '2rem auto' }}>
      <h2 className="post-title">Welcome Back</h2>
      <p className="post-meta">Log in to post comments and access features.</p>
      
      {error && <p style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</p>}

      <form onSubmit={handleSubmit} className="comment-form-stacked">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginPage;