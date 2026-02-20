import { timelineData } from '../../data/timelineData';

const Timeline = () => {
    return (
        <div className="timeline">
            {timelineData.map((item) => (
                <div key={item.id} className="timeline-item">
                    <div className="timeline-badge">{item.type === 'work' ? '💼' : '🎓'}</div>
                    <div className="timeline-content">
                        <span className="period">{item.period}</span>
                        <h3>{item.title}</h3>
                        <h4>{item.company}</h4>
                        <p>{item.description}</p>
                    </div>
                </div>
            ))}
            <style>{`
        .timeline {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem 0;
        }
        .timeline::after {
          content: '';
          position: absolute;
          width: 2px;
          background-color: #e2e8f0;
          top: 0;
          bottom: 0;
          left: 1.5rem;
        }
        .timeline-item {
          padding: 1rem 3rem;
          position: relative;
          background-color: inherit;
          width: 100%;
        }
        .timeline-badge {
          position: absolute;
          width: 32px;
          height: 32px;
          left: 0.5rem;
          background-color: #fff;
          border: 2px solid #2563eb;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1;
        }
        .timeline-content {
          padding: 1.5rem;
          background-color: #fff;
          border-radius: 0.5rem;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .period {
          font-size: 0.875rem;
          color: #64748b;
          font-weight: 600;
        }
        h3 { margin: 0.5rem 0 0.25rem; color: #1e293b; }
        h4 { margin: 0; font-weight: 500; color: #2563eb; }
        p { color: #64748b; line-height: 1.5; margin-top: 0.75rem; }
      `}</style>
        </div>
    );
};

export default Timeline;
