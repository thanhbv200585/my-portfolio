const CVPreview = ({ pdfUrl = '/cv/CV_BuiVanThanh_SWE.pdf' }) => {
  return (
    <div className="cv-preview">
      <div className="cv-actions">
        <a href={pdfUrl} download className="btn">Download CV (PDF)</a>
      </div>
      <iframe
        src={`${pdfUrl}#view=FitH`}
        title="Bui Van Thanh CV"
        width="100%"
        height="1000px"
        frameBorder="0"
      ></iframe>
      <style>{`
        .cv-preview {
          margin-top: 2rem;
          background: #fff;
          border-radius: 0.5rem;
          overflow: hidden;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .cv-actions {
          padding: 1rem;
          background: #f1f5f9;
          display: flex;
          justify-content: flex-end;
        }
        .btn {
          background-color: #2563eb;
          color: white;
          padding: 0.5rem 1.5rem;
          border-radius: 0.375rem;
          font-weight: 600;
          transition: background-color 0.2s;
        }
        .btn:hover {
          background-color: #1d4ed8;
        }
      `}</style>
    </div>
  );
};

export default CVPreview;
