import React, { useState, useRef } from 'react';

/**
 * ResumeUpload Component - Handles existing resume upload and parsing
 * Supports PDF and DOCX formats for analysis and data extraction
 */
const ResumeUpload = ({ onResumeData, onError }) => {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  // Simple text extraction from uploaded files
  const extractTextFromFile = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = async (e) => {
        try {
          const arrayBuffer = e.target.result;
          
          if (file.type === 'application/pdf') {
            // For PDF files, we'll use a simple approach
            // In a production environment, you'd use pdf-parse or similar library
            const text = await extractTextFromPDF(arrayBuffer);
            resolve(text);
          } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            // For DOCX files
            const text = await extractTextFromDOCX(arrayBuffer);
            resolve(text);
          } else {
            reject(new Error('Unsupported file format'));
          }
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = () => reject(new Error('File reading failed'));
      reader.readAsArrayBuffer(file);
    });
  };

  // Basic PDF text extraction (simplified approach)
  const extractTextFromPDF = async (arrayBuffer) => {
    // Note: In a real implementation, you'd use a PDF parsing library
    // For now, we'll return a placeholder that triggers manual input
    return "PDF content detected. Please review and update the extracted information below.";
  };

  // Basic DOCX text extraction (simplified approach)
  const extractTextFromDOCX = async (arrayBuffer) => {
    try {
      // Convert ArrayBuffer to text (basic approach)
      const text = new TextDecoder().decode(arrayBuffer);
      // Extract readable text (very basic approach)
      return text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    } catch (error) {
      return "DOCX content detected. Please review and update the information below.";
    }
  };

  // Parse extracted text into resume data structure
  const parseResumeText = (text) => {
    // This is a simplified parser. In production, you'd use more sophisticated NLP
    const lines = text.split('\n').filter(line => line.trim());
    
    const resumeData = {
      personalInfo: { name: '', email: '', phone: '', address: '' },
      careerInfo: { objective: '', summary: '' },
      experience: [],
      education: [],
      skills: { technical: [], soft: [] },
      projects: []
    };

    // Basic email extraction
    const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (emailMatch) {
      resumeData.personalInfo.email = emailMatch[0];
    }

    // Basic phone extraction
    const phoneMatch = text.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
    if (phoneMatch) {
      resumeData.personalInfo.phone = phoneMatch[0];
    }

    // Try to extract name (first few words, if not email/phone)
    const firstLine = lines[0];
    if (firstLine && !firstLine.includes('@') && !phoneMatch?.test(firstLine)) {
      resumeData.personalInfo.name = firstLine;
    }

    return resumeData;
  };

  const handleFileSelect = async (file) => {
    if (!file) return;

    // Validate file type
    const validTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'
    ];
    
    if (!validTypes.includes(file.type)) {
      onError?.('Please select a valid resume file (PDF or DOCX)');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      onError?.('Please select a file smaller than 10MB');
      return;
    }

    setUploading(true);

    try {
      const extractedText = await extractTextFromFile(file);
      const parsedData = parseResumeText(extractedText);
      
      // Add metadata about the uploaded file
      parsedData.metadata = {
        uploadedFileName: file.name,
        uploadedAt: new Date().toISOString(),
        extractedText: extractedText.substring(0, 500) + '...' // First 500 chars for reference
      };

      onResumeData?.(parsedData);
      
      // Show success message
      alert(`Resume uploaded successfully! Please review and update the extracted information.`);
      
    } catch (error) {
      console.error('Resume parsing error:', error);
      onError?.('Failed to parse resume. Please check the file format and try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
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

  const dropZoneStyle = {
    border: `2px dashed ${dragOver ? '#6366f1' : '#d1d5db'}`,
    borderRadius: '8px',
    padding: '2rem',
    textAlign: 'center',
    backgroundColor: dragOver ? '#f0f9ff' : '#f9fafb',
    cursor: uploading ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s ease',
    opacity: uploading ? 0.6 : 1
  };

  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{
        backgroundColor: '#eff6ff',
        border: '1px solid #3b82f6',
        borderRadius: '8px',
        padding: '1rem',
        marginBottom: '1rem'
      }}>
        <h3 style={{
          margin: '0 0 0.5rem',
          fontSize: '1rem',
          color: '#1e40af'
        }}>
          📄 Upload Existing Resume (Optional)
        </h3>
        <p style={{
          margin: 0,
          fontSize: '0.875rem',
          color: '#1e40af'
        }}>
          Upload your current resume to auto-fill fields and get AI-powered improvements
        </p>
      </div>

      <div
        style={dropZoneStyle}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !uploading && fileInputRef.current?.click()}
      >
        <div style={{
          fontSize: '3rem',
          color: uploading ? '#9ca3af' : '#6366f1',
          marginBottom: '1rem'
        }}>
          {uploading ? '⏳' : '📎'}
        </div>
        
        {uploading ? (
          <div>
            <p style={{
              margin: '0 0 0.5rem',
              fontSize: '1rem',
              color: '#374151'
            }}>
              Analyzing your resume...
            </p>
            <div style={{
              width: '200px',
              height: '4px',
              backgroundColor: '#e5e7eb',
              borderRadius: '2px',
              margin: '0 auto',
              overflow: 'hidden'
            }}>
              <div style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#6366f1',
                animation: 'pulse 1.5s infinite'
              }} />
            </div>
          </div>
        ) : (
          <div>
            <p style={{
              margin: '0 0 0.5rem',
              fontSize: '1rem',
              color: '#374151'
            }}>
              Click to upload or drag and drop your resume
            </p>
            <p style={{
              margin: 0,
              fontSize: '0.875rem',
              color: '#6b7280'
            }}>
              Supports PDF and DOCX files up to 10MB
            </p>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.doc"
        onChange={handleFileInputChange}
        style={{ display: 'none' }}
        disabled={uploading}
      />

      <div style={{
        marginTop: '1rem',
        padding: '0.75rem',
        backgroundColor: '#f3f4f6',
        borderRadius: '6px'
      }}>
        <p style={{
          margin: 0,
          fontSize: '0.75rem',
          color: '#6b7280'
        }}>
          <strong>Note:</strong> The resume parser will extract basic information. 
          Please review and enhance the extracted data for optimal results.
        </p>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default ResumeUpload;