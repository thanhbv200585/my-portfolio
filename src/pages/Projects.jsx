import ProjectCard from '../components/portfolio/ProjectCard';
import { projectsData } from '../data/projectsData';

const Projects = () => {
    return (
        <div className="projects-page">
            <div className="container">
                <header className="page-header">
                    <h1>Pet Projects</h1>
                    <p>A collection of my personal projects, experiments, and creative works outside of my professional duties.</p>
                </header>

                <div className="projects-grid">
                    {projectsData.map(project => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>

            <style>{`
        .projects-page { padding: 4rem 0; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
        .page-header { text-align: center; margin-bottom: 4rem; }
        h1 { font-size: 3rem; color: #1e293b; }
        .page-header p { font-size: 1.25rem; color: #64748b; margin-top: 1rem; }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2.5rem;
        }
      `}</style>
        </div>
    );
};

export default Projects;
