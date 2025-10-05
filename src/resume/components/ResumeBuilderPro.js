import React, { useState, useEffect } from 'react';
import { DEFAULT_RESUME } from '../types';

// Import all the new enhanced components
import PhotoUpload from './PhotoUpload';
import ResumeUpload from './ResumeUpload';
import SavedResumesViewer from './SavedResumesViewer';
import {
  PersonalInfoSection,
  CareerInfoSection,
  SkillsSection,
  LanguagesSection,
  InterestsSection
} from './EnhancedFormSections';
import {
  ExperienceSection,
  EducationSection,
  ProjectsSection
} from './DynamicSections';
import {
  InternshipsSection,
  AwardsSection,
  ActivitiesSection,
  ReferencesSection
} from './AdditionalSections';

/**
 * Enhanced Resume Builder Pro Component
 * 
 * Features:
 * - All recommended resume input fields for students
 * - Photo upload (disabled for ATS templates)
 * - Resume upload & parsing
 * - Save resume functionality
 * - View saved resumes
 * - Clean UI organization with tabbed sections
 * - Comprehensive form validation
 * - ATS template awareness
 */

const ResumeBuilderPro = ({ 
  selectedTemplate, 
  onResumeChange,
  initialResumeData = null 
}) => {
  const [resumeData, setResumeData] = useState(initialResumeData || DEFAULT_RESUME());
  const [activeTab, setActiveTab] = useState('personal');
  const [savedResumes, setSavedResumes] = useState([]);
  const [showSavedResumes, setShowSavedResumes] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  const [resumeName, setResumeName] = useState('');

  // Check if current template is ATS-friendly (for photo restrictions)
  const isATSTemplate = selectedTemplate && (
    selectedTemplate.name.toLowerCase().includes('ats') ||
    selectedTemplate.name.toLowerCase().includes('simple') ||
    selectedTemplate.name.toLowerCase().includes('minimal')
  );

  // Load saved resumes on component mount
  useEffect(() => {
    loadSavedResumes();
  }, []);

  // Update parent component when resume data changes
  useEffect(() => {
    if (onResumeChange) {
      onResumeChange(resumeData);
    }
  }, [resumeData, onResumeChange]);

  const loadSavedResumes = () => {
    try {
      const saved = localStorage.getItem('savedResumes');
      if (saved) {
        setSavedResumes(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading saved resumes:', error);
    }
  };

  const handleSaveResume = () => {
    if (!resumeName.trim()) {
      setSaveStatus('Please enter a name for your resume');
      return;
    }

    try {
      const resumeToSave = {
        id: Date.now().toString(),
        name: resumeName.trim(),
        data: resumeData,
        template: selectedTemplate?.name || 'Default',
        savedAt: new Date().toISOString(),
        lastModified: new Date().toISOString()
      };

      const updatedResumes = [...savedResumes, resumeToSave];
      localStorage.setItem('savedResumes', JSON.stringify(updatedResumes));
      setSavedResumes(updatedResumes);
      setSaveStatus('Resume saved successfully!');
      setResumeName('');
      
      // Clear status after 3 seconds
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      console.error('Error saving resume:', error);
      setSaveStatus('Error saving resume. Please try again.');
    }
  };

  const handleLoadResume = (resumeId) => {
    const resume = savedResumes.find(r => r.id === resumeId);
    if (resume) {
      setResumeData(resume.data);
      setShowSavedResumes(false);
      setSaveStatus('Resume loaded successfully!');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  const handleResumeUpload = (parsedData) => {
    // Merge parsed data with existing resume data
    const mergedData = {
      ...resumeData,
      ...parsedData
    };
    setResumeData(mergedData);
    setSaveStatus('Resume uploaded and parsed successfully!');
    setTimeout(() => setSaveStatus(''), 3000);
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    { id: 'career', label: 'Career Info', icon: '🎯' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'internships', label: 'Internships', icon: '🏢' },
    { id: 'awards', label: 'Awards', icon: '🏆' },
    { id: 'activities', label: 'Activities', icon: '🌟' },
    { id: 'languages', label: 'Languages', icon: '🌍' },
    { id: 'interests', label: 'Interests', icon: '❤️' },
    { id: 'references', label: 'References', icon: '📞' }
  ];

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  };

  const headerStyle = {
    marginBottom: '2rem',
    textAlign: 'center'
  };

  const titleStyle = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: '0.5rem'
  };

  const subtitleStyle = {
    fontSize: '1.125rem',
    color: '#6b7280',
    marginBottom: '2rem'
  };

  const actionBarStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
    padding: '1.5rem',
    backgroundColor: '#f9fafb',
    borderRadius: '8px',
    border: '1px solid #e5e7eb'
  };

  const saveControlsStyle = {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center'
  };

  const inputStyle = {
    flex: 1,
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '0.875rem'
  };

  const buttonStyle = {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#3b82f6',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'background-color 0.2s'
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#6b7280'
  };

  const tabsStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginBottom: '2rem',
    padding: '1rem',
    backgroundColor: '#f3f4f6',
    borderRadius: '8px',
    overflowX: 'auto'
  };

  const tabStyle = (isActive) => ({
    padding: '0.75rem 1rem',
    backgroundColor: isActive ? '#3b82f6' : '#ffffff',
    color: isActive ? '#ffffff' : '#374151',
    border: '1px solid',
    borderColor: isActive ? '#3b82f6' : '#d1d5db',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  });

  const contentStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    padding: '2rem',
    border: '1px solid #e5e7eb'
  };

  const statusStyle = {
    padding: '0.75rem',
    borderRadius: '6px',
    fontSize: '0.875rem',
    textAlign: 'center',
    marginBottom: '1rem',
    backgroundColor: saveStatus.includes('Error') ? '#fee2e2' : '#d1fae5',
    color: saveStatus.includes('Error') ? '#dc2626' : '#065f46',
    border: `1px solid ${saveStatus.includes('Error') ? '#fecaca' : '#a7f3d0'}`
  };

  const renderActiveSection = () => {
    const commonProps = {
      data: resumeData,
      onChange: setResumeData
    };

    switch (activeTab) {
      case 'personal':
        return (
          <div>
            {!isATSTemplate && (
              <PhotoUpload
                data={resumeData}
                onChange={setResumeData}
                disabled={isATSTemplate}
              />
            )}
            <PersonalInfoSection {...commonProps} />
          </div>
        );
      case 'career':
        return <CareerInfoSection {...commonProps} />;
      case 'experience':
        return <ExperienceSection {...commonProps} />;
      case 'education':
        return <EducationSection {...commonProps} />;
      case 'skills':
        return <SkillsSection {...commonProps} />;
      case 'projects':
        return <ProjectsSection {...commonProps} />;
      case 'internships':
        return <InternshipsSection {...commonProps} />;
      case 'awards':
        return <AwardsSection {...commonProps} />;
      case 'activities':
        return <ActivitiesSection {...commonProps} />;
      case 'languages':
        return <LanguagesSection {...commonProps} />;
      case 'interests':
        return <InterestsSection {...commonProps} />;
      case 'references':
        return <ReferencesSection {...commonProps} />;
      default:
        return <PersonalInfoSection {...commonProps} />;
    }
  };

  if (showSavedResumes) {
    return (
      <SavedResumesViewer
        onClose={() => setShowSavedResumes(false)}
        onLoadResume={handleLoadResume}
      />
    );
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Resume Builder Pro</h1>
        <p style={subtitleStyle}>
          Create professional resumes with comprehensive features designed for students
        </p>
        
        {isATSTemplate && (
          <div style={{
            padding: '0.75rem',
            backgroundColor: '#fef3c7',
            color: '#92400e',
            borderRadius: '6px',
            fontSize: '0.875rem',
            marginBottom: '1rem'
          }}>
            📋 <strong>ATS Template Selected:</strong> Photo upload is disabled for better ATS compatibility
          </div>
        )}
      </div>

      {/* Status Messages */}
      {saveStatus && (
        <div style={statusStyle}>
          {saveStatus}
        </div>
      )}

      {/* Action Bar */}
      <div style={actionBarStyle}>
        {/* Resume Upload */}
        <div>
          <h4 style={{ margin: '0 0 1rem 0', color: '#374151' }}>📄 Upload Existing Resume</h4>
          <ResumeUpload onResumeUploaded={handleResumeUpload} />
        </div>

        {/* Save Resume */}
        <div>
          <h4 style={{ margin: '0 0 1rem 0', color: '#374151' }}>💾 Save Resume</h4>
          <div style={saveControlsStyle}>
            <input
              type="text"
              value={resumeName}
              onChange={(e) => setResumeName(e.target.value)}
              placeholder="Enter resume name..."
              style={inputStyle}
            />
            <button
              onClick={handleSaveResume}
              style={buttonStyle}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#2563eb'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#3b82f6'}
            >
              Save
            </button>
          </div>
        </div>

        {/* Saved Resumes */}
        <div>
          <h4 style={{ margin: '0 0 1rem 0', color: '#374151' }}>📁 Saved Resumes</h4>
          <button
            onClick={() => setShowSavedResumes(true)}
            style={secondaryButtonStyle}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#4b5563'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#6b7280'}
          >
            View Saved ({savedResumes.length})
          </button>
        </div>
      </div>

      {/* Section Tabs */}
      <div style={tabsStyle}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={tabStyle(activeTab === tab.id)}
            onMouseEnter={(e) => {
              if (activeTab !== tab.id) {
                e.target.style.backgroundColor = '#f3f4f6';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== tab.id) {
                e.target.style.backgroundColor = '#ffffff';
              }
            }}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Section Content */}
      <div style={contentStyle}>
        {renderActiveSection()}
      </div>

      {/* Navigation Helpers */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '2rem',
        padding: '1rem',
        backgroundColor: '#f9fafb',
        borderRadius: '8px'
      }}>
        <button
          onClick={() => {
            const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
            const prevIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
            setActiveTab(tabs[prevIndex].id);
          }}
          style={secondaryButtonStyle}
        >
          ← Previous Section
        </button>
        
        <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>
          Section {tabs.findIndex(tab => tab.id === activeTab) + 1} of {tabs.length}
        </span>
        
        <button
          onClick={() => {
            const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
            const nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
            setActiveTab(tabs[nextIndex].id);
          }}
          style={buttonStyle}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#2563eb'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#3b82f6'}
        >
          Next Section →
        </button>
      </div>

      {/* Progress Indicator */}
      <div style={{
        marginTop: '1rem',
        fontSize: '0.75rem',
        color: '#6b7280',
        textAlign: 'center'
      }}>
        💡 <strong>Tip:</strong> Fill out all relevant sections to create a comprehensive resume. 
        You can save your progress at any time and return later.
      </div>
    </div>
  );
};

export default ResumeBuilderPro;