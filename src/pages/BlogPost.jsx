import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MarkdownReader from '../components/blog/MarkdownReader';
import { postsIndex } from '../data/postsIndex';

const BlogPost = () => {
    const { slug } = useParams();
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(true);
    const postInfo = postsIndex.find(p => p.slug === slug);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await fetch(`/posts/${slug}.md`);
                if (!response.ok) throw new Error('Post not found');
                const text = await response.text();
                setContent(text);
            } catch (err) {
                setContent('# Error: Post Not Found\n\nSorry, the blog post you are looking for does not exist.');
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [slug]);

    if (loading) return <div className="loading">Loading article...</div>;

    return (
        <div className="blog-post-page">
            <div className="container">
                <div className="breadcrumb">
                    <Link to="/blog">← Back to list</Link>
                </div>

                {postInfo && (
                    <header className="post-header">
                        <div className="meta">
                            <span className="category">{postInfo.category}</span>
                            <span className="date">{postInfo.date}</span>
                        </div>
                        <h1>{postInfo.title}</h1>
                    </header>
                )}

                <article className="post-content">
                    <MarkdownReader content={content} />
                </article>
            </div>

            <style>{`
        .blog-post-page { padding: 4rem 0; }
        .container { max-width: 800px; margin: 0 auto; padding: 0 2rem; }
        .breadcrumb { margin-bottom: 2rem; }
        .breadcrumb a { color: #2563eb; font-weight: 500; }
        .post-header { margin-bottom: 3rem; }
        .meta { display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem; }
        .category { background: #dbeafe; color: #1e40af; padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.875rem; font-weight: 600; }
        .date { color: #64748b; font-size: 0.875rem; }
        h1 { font-size: 2.75rem; color: #0f172a; line-height: 1.2; }
        .loading { text-align: center; padding: 10rem 0; font-size: 1.25rem; color: #64748b; }
      `}</style>
        </div>
    );
};

export default BlogPost;
