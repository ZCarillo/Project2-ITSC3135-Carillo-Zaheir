import React from 'react';
import { Link } from 'react-router-dom';
import { postsData } from '../data/posts';

const BlogPostsPage = () => {
  return (
    <div className="posts-container">
      <h2 className="page-heading">Latest Posts</h2>
      {postsData.map((post) => (
        <article key={post.id} className="blog-post post-card-preview">
          <h2 className="post-title">{post.title}</h2>
          <p className="post-meta">
            By <strong>{post.author}</strong> — <span>{post.date}</span>
          </p>
          <p className="post-content">{post.content}</p>
          <Link to={`/post/${post.id}`} className="read-more-btn">
            Read Full Post →
          </Link>
        </article>
      ))}
    </div>
  );
};

export default BlogPostsPage;