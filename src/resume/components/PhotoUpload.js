import React, { useState, useRef } from 'react';

/**
 * PhotoUpload Component - Handles profile photo upload and preview
 * Disabled for ATS templates to maintain compatibility
 */
const PhotoUpload = ({ 
  photo, 
  onPhotoChange, 
  disabled = false, 
  templateType = 'modern' 
}) => {
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);
  
  // ATS templates should not include photos for compatibility
  const isATSTemplate = templateType === 'ats' || templateType === 'enhanced-ats';
  const isDisabled = disabled || isATSTemplate;

  const handleFileSelect = (file) => {
    if (!file || isDisabled) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      alert('Please select a valid image file (JPEG, PNG, GIF)');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Please select an image smaller than 5MB');
      return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onload = (e) => {
      onPhotoChange(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    
    if (isDisabled) return;
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!isDisabled) {
      setDragOver(true);
    }
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleRemovePhoto = () => {
    onPhotoChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const containerStyle = {
    marginBottom: '1.5rem',
    opacity: isDisabled ? 0.5 : 1,
    pointerEvents: isDisabled ? 'none' : 'auto'
  };

  const dropZoneStyle = {
    border: `2px dashed ${dragOver ? '#6366f1' : '#d1d5db'}`,
    borderRadius: '8px',
    padding: '2rem',
    textAlign: 'center',
    backgroundColor: dragOver ? '#f0f9ff' : '#f9fafb',
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s ease'
  };

  const previewStyle = {
    width: '120px',
    height: '120px',
    borderRadius: '8px',
    objectFit: 'cover',
    border: '2px solid #e5e7eb',
    margin: '0 auto 1rem'
  };

  if (isATSTemplate) {
    return (
      <div style={containerStyle}>
        <div style={{
          padding: '1rem',
          backgroundColor: '#fef3c7',
          border: '1px solid #f59e0b',
          borderRadius: '6px',
          marginBottom: '1rem'
        }}>
          <p style={{
            margin: 0,
            fontSize: '0.875rem',
            color: '#92400e'
          }}>
            ⚠️ Photo upload is disabled for ATS templates to ensure maximum compatibility with applicant tracking systems.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <label style={{
        display: 'block',
        fontSize: '0.875rem',
        fontWeight: '600',
        color: '#374151',
        marginBottom: '0.5rem'
      }}>
        Profile Photo (Optional)
      </label>
      
      {photo ? (
        <div style={{ textAlign: 'center' }}>
          <img 
            src={photo} 
            alt="Profile preview" 
            style={previewStyle}
          />
          <div style={{ marginTop: '0.5rem' }}>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              style={{
                backgroundColor: '#6366f1',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                padding: '0.5rem 1rem',
                fontSize: '0.875rem',
                cursor: 'pointer',
                marginRight: '0.5rem'
              }}
            >
              Change Photo
            </button>
            <button
              type="button"
              onClick={handleRemovePhoto}
              style={{
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                padding: '0.5rem 1rem',
                fontSize: '0.875rem',
                cursor: 'pointer'
              }}
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          style={dropZoneStyle}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
        >
          <div style={{
            fontSize: '3rem',
            color: '#9ca3af',
            marginBottom: '1rem'
          }}>
            📷
          </div>
          <p style={{
            margin: '0 0 0.5rem',
            fontSize: '1rem',
            color: '#374151'
          }}>
            Click to upload or drag and drop
          </p>
          <p style={{
            margin: 0,
            fontSize: '0.875rem',
            color: '#6b7280'
          }}>
            JPEG, PNG, GIF up to 5MB
          </p>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInputChange}
        style={{ display: 'none' }}
      />
      
      <p style={{
        margin: '0.5rem 0 0',
        fontSize: '0.75rem',
        color: '#6b7280'
      }}>
        Note: Photos are not recommended for ATS-optimized resumes
      </p>
    </div>
  );
};

export default PhotoUpload;