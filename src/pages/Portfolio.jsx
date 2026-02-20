import Timeline from '../components/portfolio/Timeline';
import CVPreview from '../components/portfolio/CVPreview';
import ProjectCard from '../components/portfolio/ProjectCard';
import { projectsData } from '../data/projectsData';

const Portfolio = () => {
    return (
        <div className="portfolio-page">
            <div className="container">
                <header className="page-header">
                    <h1>Resume</h1>
                    <p>My professional background and career journey</p>
                </header>

                <section className="projects-section">
                    <h2>Featured Projects</h2>
                    <div className="projects-grid">
                        {projectsData.map(project => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </section>

                <section className="timeline-section">
                    <h2>Experience & Education</h2>
                    <Timeline />
                </section>

                <section className="cv-section">
                    <h2>Curriculum Vitae (CV)</h2>
                    <p>A preview of my professional CV. You can view it here or download it.</p>
                    <CVPreview />
                </section>
            </div>

            <style>{`
        .portfolio-page { padding: 4rem 0; }
        .container { max-width: 900px; margin: 0 auto; padding: 0 2rem; }
        .page-header { text-align: center; margin-bottom: 4rem; }
        h1 { font-size: 3rem; color: #1e293b; }
        .page-header p { font-size: 1.25rem; color: #64748b; }
        section { margin-bottom: 6rem; }
        h2 { font-size: 2rem; color: #1e293b; margin-bottom: 2rem; text-align: center; }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }
        .cv-section p { text-align: center; color: #64748b; margin-bottom: 2rem; }
      `}</style>
        </div>
    );
};

export default Portfolio;
