const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <p>&copy; {new Date().getFullYear()} Bui Van Thanh. Powered by React & Vite.</p>
                <div className="social-links">
                    <a href="https://github.com/thanhbv200585" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="https://www.linkedin.com/in/thanh-bui-9761091a5/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
            </div>
            <style>{`
        .footer {
          background-color: #1e293b;
          color: #fff;
          padding: 2rem 0;
          margin-top: 4rem;
        }
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          padding: 0 2rem;
        }
        .social-links {
          margin-top: 1rem;
          display: flex;
          justify-content: center;
          gap: 1.5rem;
        }
        .social-links a:hover {
          text-decoration: underline;
        }
      `}</style>
        </footer>
    );
};

export default Footer;
