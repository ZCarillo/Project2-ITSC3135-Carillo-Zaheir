import React, { useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { postsData } from '../data/posts';
import CommentForm from '../components/CommentForm';
import { AuthContext } from '../context/AuthContext';

const IndividualPostPage = () => {
  // 1. Get URL parameters and Auth State
  const { id } = useParams();
  const { isAuthenticated } = useContext(AuthContext);

  // 2. Find post matching URL ID
  const post = postsData.find((p) => p.id === id);

  // 3. Local state for comments
  const [comments, setComments] = useState([]);

  const handleAddComment = (newComment) => {
    setComments([...comments, newComment]);
  };

  // Fallback if post is not found
  if (!post) {
    return (
      <div className="blog-post">
        <h2 className="post-title">Post Not Found</h2>
        <p className="post-content">The requested blog post could not be found.</p>
        <Link to="/posts" className="read-more-btn">← Back to Blog Posts</Link>
      </div>
    );
  }

  return (
    <article className="blog-post">
      <h2 className="post-title">{post.title}</h2>
      <p className="post-meta">
        By <strong>{post.author}</strong> — <span>{post.date}</span>
      </p>
      
      {/* Post Content */}
      <p className="post-content">{post.content}</p>

      {/* Discussion & Comment System */}
      <div className="comment-section">
        <h3>Discussion</h3>

        {/* Conditional Rendering based on Authentication Status */}
        {isAuthenticated ? (
          <CommentForm onAddComment={handleAddComment} />
        ) : (
          <p className="no-comments" style={{ marginBottom: '1.5rem' }}>
            Please <Link to="/login" style={{ color: '#18d297', fontWeight: 'bold' }}>log in</Link> to post a comment.
          </p>
        )}

        <div className="comment-list">
          {comments.length === 0 ? (
            <p className="no-comments">No comments yet. Be the first to comment!</p>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="comment-item">
                <strong>{c.name}</strong>
                <p>{c.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </article>
  );
};

export default IndividualPostPage;