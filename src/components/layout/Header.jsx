import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="header">
            <nav className="nav-container">
                <Link to="/" className="logo">Bui Van Thanh</Link>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/portfolio">Resume</Link>
                    <Link to="/projects">Projects</Link>
                    <Link to="/blog">Blog</Link>
                </div>
            </nav>
            <style>{`
        .header {
          background-color: #fff;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          padding: 1rem 0;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 2rem;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: bold;
          color: #2563eb;
        }
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        .nav-links a:hover {
          color: #2563eb;
        }
      `}</style>
        </header>
    );
};

export default Header;
