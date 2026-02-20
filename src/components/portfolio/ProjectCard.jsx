const ProjectCard = ({ project }) => {
    return (
        <div className="project-card">
            <div className="project-image">
                {project.image ? (
                    <img src={project.image} alt={project.title} />
                ) : (
                    <div className="project-placeholder">🚀</div>
                )}
            </div>
            <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                    {project.tags.map(tag => (
                        <span key={tag} className="tag">{tag}</span>
                    ))}
                </div>
                <div className="project-links">
                    {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
                    {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="demo-link">Live Demo</a>}
                </div>
            </div>
            <style>{`
        .project-card {
          background: #fff;
          border-radius: 1rem;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          transition: transform 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        .project-card:hover { transform: translateY(-8px); }
        .project-image { height: 180px; background: #f1f5f9; display: flex; align-items: center; justify-content: center; font-size: 3rem; }
        .project-info { padding: 1.5rem; flex: 1; display: flex; flex-direction: column; }
        .project-info h3 { margin: 0 0 0.75rem; color: #1e293b; font-size: 1.25rem; }
        .project-info p { color: #64748b; font-size: 0.9rem; line-height: 1.5; margin-bottom: 1.5rem; flex: 1; }
        .project-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
        .tag { background: #eff6ff; color: #2563eb; font-size: 0.75rem; padding: 0.25rem 0.6rem; border-radius: 999px; font-weight: 600; }
        .project-links { display: flex; gap: 1rem; border-top: 1px solid #f1f5f9; padding-top: 1rem; }
        .project-links a { font-size: 0.875rem; color: #64748b; font-weight: 600; }
        .project-links a:hover { color: #2563eb; }
        .demo-link { color: #2563eb !important; }
      `}</style>
        </div>
    );
};

export default ProjectCard;
