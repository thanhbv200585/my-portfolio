import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <h1>Hi, I'm <span className="highlight">Bui Van Thanh</span></h1>
          <p className="subtitle">Software Developer at MBBank | Master of Data Science Candidate</p>
          <div className="hero-actions">
            <Link to="/portfolio" className="btn btn-primary">View Resume</Link>
            <Link to="/blog" className="btn btn-outline">Read Blog</Link>
          </div>
          <div className="hero-social">
            <a href="https://github.com/thanhbv200585" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/thanh-bui-9761091a5/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </section>

      <section className="about">
        <div className="container">
          <h2>About Me</h2>
          <p>
            I am a Software Developer at <b>MBBank</b>, specialized in backend development and system optimization.
            Currently, I am also pursuing a Master's degree in <b>Data Science</b> at Hanoi University of Science and Technology.
            My passion lies in building high-reliability financial/banking systems,
            handling large-scale data, and continuously learning new cutting-edge technologies.
          </p>
        </div>
      </section>

      <section className="skills">
        <div className="container">
          <h2>Core Skills</h2>
          <div className="skills-container">
            <div className="skill-category">
              <h3>Languages & Frameworks</h3>
              <p>Java (Spring Boot), .NET, Python (Django), Javascript (Angular, React), TypeScript</p>
            </div>
            <div className="skill-category">
              <h3>Infrastructure & Cloud</h3>
              <p>AWS, Azure, Docker, K8s, Azure DevOps, Terraform, ELK stack</p>
            </div>
            <div className="skill-category">
              <h3>Database & Messaging</h3>
              <p>Oracle, PostgreSQL, SQL Server, MongoDB, Apache Kafka</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .home-page { padding-top: 2rem; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
        .hero {
          padding: 6rem 0;
          text-align: center;
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          margin-bottom: 4rem;
        }
        h1 { font-size: 3.5rem; color: #1e293b; margin-bottom: 1rem; }
        .highlight { color: #2563eb; }
        .subtitle { font-size: 1.5rem; color: #64748b; margin-bottom: 2rem; }
        .hero-actions { display: flex; justify-content: center; gap: 1rem; margin-bottom: 2rem; }
        .hero-social { display: flex; justify-content: center; gap: 2rem; }
        .hero-social a { color: #64748b; font-weight: 600; text-decoration: none; transition: color 0.2s; }
        .hero-social a:hover { color: #2563eb; }
        .btn { padding: 0.75rem 2rem; border-radius: 0.5rem; font-weight: 600; transition: all 0.2s; }
        .btn-primary { background: #2563eb; color: #fff; }
        .btn-primary:hover { background: #1d4ed8; }
        .btn-outline { border: 2px solid #2563eb; color: #2563eb; }
        .btn-outline:hover { background: #eff6ff; }
        .about { text-align: center; max-width: 800px; margin: 0 auto 6rem; line-height: 1.8; color: #475569; }
        h2 { font-size: 2.5rem; color: #1e293b; margin-bottom: 2rem; text-align: center; }
        .skills-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
        .skill-category { background: #fff; padding: 2rem; border-radius: 0.75rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .skill-category h3 { color: #2563eb; margin-bottom: 1rem; }
        .skill-category p { color: #64748b; line-height: 1.6; }
      `}</style>
    </div>
  );
};

export default Home;
