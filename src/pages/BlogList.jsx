import PostCard from '../components/blog/PostCard';
import { postsIndex } from '../data/postsIndex';

const BlogList = () => {
    return (
        <div className="blog-list-page">
            <div className="container">
                <header className="page-header">
                    <h1>Blog</h1>
                    <p>Insights, experiences, and lessons learned through my professional journey</p>
                </header>

                <div className="posts-grid">
                    {postsIndex.map(post => (
                        <PostCard key={post.slug} post={post} />
                    ))}
                </div>
            </div>

            <style>{`
        .blog-list-page { padding: 4rem 0; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
        .page-header { text-align: center; margin-bottom: 4rem; }
        h1 { font-size: 3rem; color: #1e293b; }
        .page-header p { font-size: 1.25rem; color: #64748b; }
        .posts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2.5rem;
        }
      `}</style>
        </div>
    );
};

export default BlogList;
