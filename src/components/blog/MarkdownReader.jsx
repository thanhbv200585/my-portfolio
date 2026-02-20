import ReactMarkdown from 'react-markdown';

const MarkdownReader = ({ content }) => {
    return (
        <div className="markdown-reader">
            <ReactMarkdown>{content}</ReactMarkdown>
            <style>{`
        .markdown-reader {
          line-height: 1.8;
          color: #334155;
        }
        .markdown-reader h1 { font-size: 2.25rem; margin-top: 2rem; color: #0f172a; }
        .markdown-reader h2 { font-size: 1.875rem; margin-top: 1.75rem; color: #1e293b; border-bottom: 2px solid #f1f5f9; padding-bottom: 0.5rem; }
        .markdown-reader h3 { font-size: 1.5rem; margin-top: 1.5rem; color: #334155; }
        .markdown-reader p { margin-bottom: 1.25rem; }
        .markdown-reader img { max-width: 100%; border-radius: 0.5rem; margin: 1.5rem 0; }
        .markdown-reader code { background: #f1f5f9; padding: 0.2rem 0.4rem; border-radius: 0.25rem; font-family: monospace; }
        .markdown-reader pre { background: #1e293b; color: #f8fafc; padding: 1.5rem; border-radius: 0.5rem; overflow-x: auto; margin: 1.5rem 0; }
        .markdown-reader ul, .markdown-reader ol { margin-bottom: 1.25rem; padding-left: 1.5rem; }
        .markdown-reader li { margin-bottom: 0.5rem; }
        .markdown-reader blockquote { border-left: 4px solid #2563eb; padding-left: 1.5rem; font-style: italic; color: #64748b; margin: 1.5rem 0; }
      `}</style>
        </div>
    );
};

export default MarkdownReader;
