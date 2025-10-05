import React from 'react';
import { useNavigate } from 'react-router-dom';

function StudentDashboard() {
  const navigate = useNavigate();

  // Dummy profile info
  const profile = {
    name: "Student Name",
    department: "Computer Science",
    year: "3rd Year",
    email: "student@gmail.com"
  };

  return (
    <div style={dashboardContainer}>
      <header style={bannerStyle}>
        <h1>Welcome, {profile.name}!</h1>
        <p>{profile.department} | {profile.year}</p>
        <p>{profile.email}</p>
      </header>
      <nav style={navStyle}>
        <button style={navButton} onClick={() => navigate('/ai-resume-builder')}>AI Resume Builder</button>
        <button style={navButton} onClick={() => navigate('/mock-interview')}>Mock Interview</button>
        <button style={navButton} onClick={() => navigate('/aptitude-quiz')}>Aptitude & Quiz</button>
        <button style={navButton} onClick={() => navigate('/career-guidance-dashboard')}>Career Guidance</button>
      </nav>
      <section style={notifSection}>
        <h2>Notifications & Reminders</h2>
        <ul>
          <li>🆕 New AI Resume Builder available with ATS optimization!</li>
          <li>New job posted: Software Engineer at ABC Corp</li>
          <li>Upcoming exam: Aptitude Test on Friday</li>
          <li>Internship deadline: XYZ Ltd - 10th Sep</li>
        </ul>
      </section>
      
      <section style={featuresSection}>
        <h2>AI-Powered Resume Builder</h2>
        <div style={featureGrid}>
          <div style={featureCard}>
            <h3>🤖 Professional Resume Builder</h3>
            <p>Advanced AI-powered resume builder with ATS optimization, real-time analysis, multiple professional templates, and comprehensive styling options for maximum impact.</p>
            <ul style={{textAlign: 'left', margin: '1rem 0', paddingLeft: '1.5rem'}}>
              <li>6 Professional Templates (Modern, ATS, Creative, Minimal, Executive)</li>
              <li>Real-time ATS Compatibility Analysis</li>
              <li>6 Visual Style Options</li>
              <li>Keyword Optimization</li>
              <li>PDF & DOCX Export</li>
              <li>Section Completeness Analysis</li>
            </ul>
            <button style={featureButton} onClick={() => navigate('/ai-resume-builder')}>
              Start Building Your Resume
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

const dashboardContainer = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #f3f4f6 0%, #e0e7ff 100%)',
  fontFamily: 'Inter, system-ui, sans-serif',
  padding: '2rem'
};
const bannerStyle = {
  background: '#8b5cf6',
  color: '#fff',
  borderRadius: '1rem',
  padding: '2rem',
  marginBottom: '2rem',
  boxShadow: '0 4px 24px rgba(139,92,246,0.08)'
};
const navStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '1rem',
  marginBottom: '2rem',
  justifyContent: 'center'
};
const navButton = {
  background: '#6366f1',
  color: '#fff',
  border: 'none',
  borderRadius: '0.5rem',
  padding: '1rem 2rem',
  fontWeight: 'bold',
  fontSize: '1.1rem',
  cursor: 'pointer',
  boxShadow: '0 2px 8px rgba(139,92,246,0.08)'
};
const notifSection = {
  background: '#fff',
  borderRadius: '1rem',
  padding: '1.5rem',
  boxShadow: '0 2px 8px rgba(139,92,246,0.08)',
  marginBottom: '2rem'
};

const featuresSection = {
  background: '#fff',
  borderRadius: '1rem',
  padding: '1.5rem',
  boxShadow: '0 2px 8px rgba(139,92,246,0.08)'
};

const featureGrid = {
  display: 'flex',
  justifyContent: 'center',
  marginTop: '1rem'
};

const featureCard = {
  background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
  borderRadius: '0.75rem',
  padding: '2rem',
  border: '1px solid #e2e8f0',
  transition: 'transform 0.2s, box-shadow 0.2s',
  maxWidth: '600px',
  width: '100%'
};

const featureButton = {
  background: '#8b5cf6',
  color: '#fff',
  border: 'none',
  borderRadius: '0.5rem',
  padding: '0.75rem 1.5rem',
  fontWeight: '600',
  cursor: 'pointer',
  marginTop: '1rem',
  transition: 'background 0.2s'
};

export default StudentDashboard;

/* <Route path="/resume-builder" element={<ResumeBuilder />} /> */