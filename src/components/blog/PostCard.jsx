import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  return (
    <article className="post-card">
      <Link to={`/blog/${post.slug}`}>
        <div className="card-image">
          {post.thumbnail ? (
            <img src={post.thumbnail} alt={post.title} />
          ) : (
            <div className="placeholder-image">📷 No Image</div>
          )}
        </div>
        <div className="card-body">
          <div className="card-meta">
            <span className="category">{post.category}</span>
            <span className="date">{post.date}</span>
          </div>
          <h3>{post.title}</h3>
          <p>{post.summary}</p>
        </div>
      </Link>
      <style>{`
        .post-card {
          background: #fff;
          border-radius: 0.75rem;
          overflow: hidden;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s;
        }
        .post-card:hover {
          transform: translateY(-4px);
        }
        .card-image img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }
        .placeholder-image {
          width: 100%;
          height: 200px;
          background: #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
        }
        .card-body {
          padding: 1.5rem;
        }
        .card-meta {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          margin-bottom: 0.5rem;
        }
        .category {
          background: #dbeafe;
          color: #1e40af;
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          font-weight: 600;
        }
        .date { color: #64748b; }
        h3 { margin: 0.5rem 0; color: #1e293b; font-size: 1.25rem; }
        p { color: #64748b; line-height: 1.5; font-size: 0.875rem; }
      `}</style>
    </article>
  );
};

export default PostCard;
