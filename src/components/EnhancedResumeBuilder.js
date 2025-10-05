import React from 'react';
import { useNavigate } from 'react-router-dom';

// Import the enhanced resume builder components
import ResumeBuilderPro from '../resume/ResumeBuilderPro';

const EnhancedResumeBuilder = () => {
  const navigate = useNavigate();

  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
    padding: '2rem 0'
  };

  const headerStyle = {
    background: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: '1rem 2rem',
    marginBottom: '2rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  };

  const backButtonStyle = {
    background: '#6366f1',
    color: '#fff',
    border: 'none',
    borderRadius: '0.5rem',
    padding: '0.75rem 1.5rem',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
    marginRight: '1rem',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0.5rem 0',
    fontFamily: 'Inter, system-ui, sans-serif'
  };

  const subtitleStyle = {
    fontSize: '1.1rem',
    color: '#64748b',
    margin: '0',
    fontFamily: 'Inter, system-ui, sans-serif'
  };

  const contentContainerStyle = {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 1rem'
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <div style={contentContainerStyle}>
          <button 
            style={backButtonStyle}
            onClick={() => navigate('/student-dashboard')}
            onMouseOver={(e) => {
              e.target.style.background = '#4f46e5';
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseOut={(e) => {
              e.target.style.background = '#6366f1';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            <span>←</span> Back to Dashboard
          </button>
          <h1 style={titleStyle}>AI-Powered Resume Builder</h1>
          <p style={subtitleStyle}>
            Create ATS-optimized resumes with real-time analysis and professional templates
          </p>
        </div>
      </div>
      
      <div style={contentContainerStyle}>
        <ResumeBuilderPro />
      </div>
    </div>
  );
};

export default EnhancedResumeBuilder;