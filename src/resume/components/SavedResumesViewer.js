import React, { useState, useEffect, useCallback } from 'react';

/**
 * SavedResumesViewer Component - Displays and manages saved resumes
 * Allows users to view, edit, delete, and create new resumes from saved ones
 */
const SavedResumesViewer = ({ 
  onLoadResume, 
  onNewResume, 
  onClose,
  currentUserId = 'default_user' 
}) => {
  const [savedResumes, setSavedResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedResume, setSelectedResume] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Load saved resumes from localStorage (in production, this would be from a database)
  const loadSavedResumes = useCallback(() => {
    try {
      const saved = localStorage.getItem(`resumeBuilder_savedResumes_${currentUserId}`);
      const resumes = saved ? JSON.parse(saved) : [];
      setSavedResumes(resumes);
    } catch (error) {
      console.error('Error loading saved resumes:', error);
      setSavedResumes([]);
    } finally {
      setLoading(false);
    }
  }, [currentUserId]);

  useEffect(() => {
    loadSavedResumes();
  }, [loadSavedResumes]);

  // Delete a saved resume
  const deleteResume = (resumeId) => {
    if (window.confirm('Are you sure you want to delete this resume? This action cannot be undone.')) {
      const updatedResumes = savedResumes.filter(resume => resume.id !== resumeId);
      setSavedResumes(updatedResumes);
      localStorage.setItem(`resumeBuilder_savedResumes_${currentUserId}`, JSON.stringify(updatedResumes));
      
      if (selectedResume?.id === resumeId) {
        setSelectedResume(null);
      }
    }
  };

  // Duplicate a resume
  const duplicateResume = (resumeData) => {
    const newResume = {
      ...resumeData,
      id: Date.now().toString(),
      title: `${resumeData.title} (Copy)`,
      metadata: {
        ...resumeData.metadata,
        createdAt: new Date().toISOString(),
        lastModified: new Date().toISOString()
      }
    };

    const updatedResumes = [newResume, ...savedResumes];
    setSavedResumes(updatedResumes);
    localStorage.setItem(`resumeBuilder_savedResumes_${currentUserId}`, JSON.stringify(updatedResumes));
  };

  // Filter resumes based on search term
  const filteredResumes = savedResumes.filter(resume =>
    resume.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resume.data?.personalInfo?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resume.data?.careerInfo?.targetRole?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Format date for display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get resume preview info
  const getResumePreview = (resumeData) => {
    const data = resumeData.data || {};
    const personalInfo = data.personalInfo || {};
    const careerInfo = data.careerInfo || {};
    
    return {
      name: personalInfo.name || 'Unnamed Resume',
      email: personalInfo.email || '',
      targetRole: careerInfo.targetRole || 'No target role specified',
      experienceCount: (data.experience || []).length,
      educationCount: (data.education || []).length,
      projectCount: (data.projects || []).length
    };
  };

  const modalStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '1rem'
  };

  const contentStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    width: '100%',
    maxWidth: '900px',
    maxHeight: '90vh',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
  };

  const headerStyle = {
    padding: '1.5rem',
    borderBottom: '1px solid #e5e7eb',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f9fafb'
  };

  const bodyStyle = {
    display: 'flex',
    flex: 1,
    overflow: 'hidden'
  };

  const sidebarStyle = {
    width: '320px',
    borderRight: '1px solid #e5e7eb',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#f9fafb'
  };

  const mainStyle = {
    flex: 1,
    padding: '1.5rem',
    overflow: 'auto'
  };

  const resumeCardStyle = {
    padding: '1rem',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    margin: '0.5rem',
    cursor: 'pointer',
    transition: 'all 0.2s',
    backgroundColor: '#ffffff'
  };

  if (loading) {
    return (
      <div style={modalStyle}>
        <div style={{
          backgroundColor: '#ffffff',
          padding: '2rem',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
          <p>Loading saved resumes...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={modalStyle}>
      <div style={contentStyle}>
        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.5rem', color: '#111827' }}>
              My Saved Resumes
            </h2>
            <p style={{ margin: 0, color: '#6b7280', fontSize: '0.875rem' }}>
              {savedResumes.length} resume{savedResumes.length !== 1 ? 's' : ''} saved
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: '#6b7280',
              padding: '0.25rem'
            }}
          >
            ✕
          </button>
        </div>

        <div style={bodyStyle}>
          {/* Sidebar - Resume List */}
          <div style={sidebarStyle}>
            <div style={{ padding: '1rem' }}>
              <input
                type="text"
                placeholder="Search resumes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '0.875rem'
                }}
              />
            </div>

            <div style={{ flex: 1, overflow: 'auto' }}>
              {filteredResumes.length === 0 ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
                  {searchTerm ? 'No matching resumes found' : 'No saved resumes yet'}
                </div>
              ) : (
                filteredResumes.map((resume) => {
                  const preview = getResumePreview(resume);
                  const isSelected = selectedResume?.id === resume.id;
                  
                  return (
                    <div
                      key={resume.id}
                      style={{
                        ...resumeCardStyle,
                        backgroundColor: isSelected ? '#eff6ff' : '#ffffff',
                        borderColor: isSelected ? '#3b82f6' : '#e5e7eb'
                      }}
                      onClick={() => setSelectedResume(resume)}
                    >
                      <h4 style={{
                        margin: '0 0 0.5rem',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#111827'
                      }}>
                        {resume.title || preview.name}
                      </h4>
                      <p style={{
                        margin: '0 0 0.25rem',
                        fontSize: '0.75rem',
                        color: '#6b7280'
                      }}>
                        {preview.targetRole}
                      </p>
                      <p style={{
                        margin: '0 0 0.5rem',
                        fontSize: '0.75rem',
                        color: '#9ca3af'
                      }}>
                        Modified: {formatDate(resume.metadata?.lastModified || resume.createdAt)}
                      </p>
                      <div style={{
                        display: 'flex',
                        gap: '0.5rem',
                        fontSize: '0.75rem',
                        color: '#6b7280'
                      }}>
                        <span>📝 {preview.experienceCount}</span>
                        <span>🎓 {preview.educationCount}</span>
                        <span>🚀 {preview.projectCount}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div style={{ padding: '1rem', borderTop: '1px solid #e5e7eb' }}>
              <button
                onClick={onNewResume}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: '#6366f1',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                + Create New Resume
              </button>
            </div>
          </div>

          {/* Main - Resume Details */}
          <div style={mainStyle}>
            {selectedResume ? (
              <div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <h3 style={{
                    margin: '0 0 0.5rem',
                    fontSize: '1.25rem',
                    color: '#111827'
                  }}>
                    {selectedResume.title || getResumePreview(selectedResume).name}
                  </h3>
                  <p style={{
                    margin: '0 0 1rem',
                    color: '#6b7280',
                    fontSize: '0.875rem'
                  }}>
                    Last modified: {formatDate(selectedResume.metadata?.lastModified || selectedResume.createdAt)}
                  </p>
                </div>

                {/* Resume Preview */}
                <div style={{
                  backgroundColor: '#f9fafb',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '1.5rem',
                  marginBottom: '1.5rem'
                }}>
                  <h4 style={{ margin: '0 0 1rem', color: '#374151' }}>Resume Summary</h4>
                  
                  {(() => {
                    const preview = getResumePreview(selectedResume);
                    const data = selectedResume.data || {};
                    
                    return (
                      <div style={{ fontSize: '0.875rem', lineHeight: '1.5' }}>
                        <p><strong>Name:</strong> {preview.name}</p>
                        {preview.email && <p><strong>Email:</strong> {preview.email}</p>}
                        <p><strong>Target Role:</strong> {preview.targetRole}</p>
                        <p><strong>Experience Entries:</strong> {preview.experienceCount}</p>
                        <p><strong>Education Entries:</strong> {preview.educationCount}</p>
                        <p><strong>Projects:</strong> {preview.projectCount}</p>
                        <p><strong>Template:</strong> {selectedResume.metadata?.templateUsed || 'Unknown'}</p>
                        
                        {data.careerInfo?.summary && (
                          <div style={{ marginTop: '1rem' }}>
                            <strong>Summary:</strong>
                            <p style={{ 
                              marginTop: '0.5rem', 
                              padding: '0.75rem',
                              backgroundColor: '#ffffff',
                              borderRadius: '4px',
                              fontStyle: 'italic'
                            }}>
                              {data.careerInfo.summary.substring(0, 200)}
                              {data.careerInfo.summary.length > 200 ? '...' : ''}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>

                {/* Action Buttons */}
                <div style={{
                  display: 'flex',
                  gap: '0.75rem',
                  flexWrap: 'wrap'
                }}>
                  <button
                    onClick={() => onLoadResume(selectedResume)}
                    style={{
                      padding: '0.75rem 1.5rem',
                      backgroundColor: '#10b981',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    📝 Edit Resume
                  </button>
                  
                  <button
                    onClick={() => duplicateResume(selectedResume)}
                    style={{
                      padding: '0.75rem 1.5rem',
                      backgroundColor: '#6366f1',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    📋 Duplicate
                  </button>
                  
                  <button
                    onClick={() => deleteResume(selectedResume.id)}
                    style={{
                      padding: '0.75rem 1.5rem',
                      backgroundColor: '#ef4444',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ) : (
              <div style={{
                textAlign: 'center',
                color: '#6b7280',
                marginTop: '2rem'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
                <h3 style={{ margin: '0 0 0.5rem' }}>Select a Resume</h3>
                <p style={{ margin: 0 }}>
                  Choose a resume from the list to view details and manage it
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavedResumesViewer;