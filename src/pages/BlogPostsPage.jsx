import React from 'react';
import { Link } from 'react-router-dom';
import { postsData } from '../data/posts';

const BlogPostsPage = () => {
  return (
    <div className="posts-container">
      {postsData.map((post) => (
        <article key={post.id} className="blog-post">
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