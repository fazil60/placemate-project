import React, { useState } from 'react';

/**
 * Modern, professional form sections inspired by leading resume builders
 * Features: Clean typography, subtle shadows, responsive design, and intuitive UX
 */

// Shared styles for consistent design across all sections
const modernStyles = {
  // Container styles for sections
  sectionContainer: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '28px',
    marginBottom: '20px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
    border: '1px solid #f1f3f4',
    transition: 'box-shadow 0.2s ease'
  },
  
  // Section headers
  sectionHeader: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '20px',
    borderBottom: '2px solid #f3f4f6',
    paddingBottom: '12px'
  },
  
  // Input field groups
  inputGroup: {
    marginBottom: '16px'
  },
  
  // Label styles
  label: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '500',
    color: '#4b5563',
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.025em'
  },
  
  // Input styles with focus states
  input: (isFocused) => ({
    width: '100%',
    padding: '12px 16px',
    border: `1px solid ${isFocused ? '#3b82f6' : '#d1d5db'}`,
    borderRadius: '8px',
    fontSize: '16px',
    lineHeight: '1.5',
    color: '#1f2937',
    backgroundColor: '#ffffff',
    outline: 'none',
    transition: 'all 0.2s ease',
    boxShadow: isFocused ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : 'none',
    '::placeholder': {
      color: '#9ca3af'
    }
  }),
  
  // Textarea styles
  textarea: (isFocused) => ({
    width: '100%',
    padding: '12px 16px',
    border: `1px solid ${isFocused ? '#3b82f6' : '#d1d5db'}`,
    borderRadius: '8px',
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#1f2937',
    backgroundColor: '#ffffff',
    outline: 'none',
    transition: 'all 0.2s ease',
    boxShadow: isFocused ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : 'none',
    minHeight: '100px',
    resize: 'vertical',
    fontFamily: 'inherit'
  }),
  
  // Grid layouts for responsive design
  gridTwo: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px'
  },
  
  gridThree: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr',
    gap: '16px'
  }
};

export const PersonalInfoSection = ({ data, onChange }) => {
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (field, value) => {
    onChange({
      ...data,
      personalInfo: {
        ...data.personalInfo,
        [field]: value
      }
    });
  };

  return (
    <div style={modernStyles.sectionContainer}>
      <h3 style={modernStyles.sectionHeader}>Personal Information</h3>
      
      {/* Full Name and Professional Title */}
      <div style={modernStyles.gridTwo}>
        <div style={modernStyles.inputGroup}>
          <label style={modernStyles.label}>Full Name *</label>
          <input
            type="text"
            placeholder="e.g., John Smith"
            value={data.personalInfo?.name || ''}
            onChange={(e) => handleChange('name', e.target.value)}
            onFocus={() => setFocusedField('name')}
            onBlur={() => setFocusedField(null)}
            style={modernStyles.input(focusedField === 'name')}
          />
        </div>
        <div style={modernStyles.inputGroup}>
          <label style={modernStyles.label}>Professional Title</label>
          <input
            type="text"
            placeholder="e.g., Software Engineer"
            value={data.personalInfo?.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            onFocus={() => setFocusedField('title')}
            onBlur={() => setFocusedField(null)}
            style={modernStyles.input(focusedField === 'title')}
          />
        </div>
      </div>

      {/* Email and Phone */}
      <div style={modernStyles.gridTwo}>
        <div style={modernStyles.inputGroup}>
          <label style={modernStyles.label}>Email Address *</label>
          <input
            type="email"
            placeholder="e.g., john.smith@email.com"
            value={data.personalInfo?.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            style={modernStyles.input(focusedField === 'email')}
          />
        </div>
        <div style={modernStyles.inputGroup}>
          <label style={modernStyles.label}>Phone Number</label>
          <input
            type="tel"
            placeholder="e.g., +1 (555) 123-4567"
            value={data.personalInfo?.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
            onFocus={() => setFocusedField('phone')}
            onBlur={() => setFocusedField(null)}
            style={modernStyles.input(focusedField === 'phone')}
          />
        </div>
      </div>

      {/* Location and LinkedIn */}
      <div style={modernStyles.gridTwo}>
        <div style={modernStyles.inputGroup}>
          <label style={modernStyles.label}>Location</label>
          <input
            type="text"
            placeholder="e.g., San Francisco, CA"
            value={data.personalInfo?.location || ''}
            onChange={(e) => handleChange('location', e.target.value)}
            onFocus={() => setFocusedField('location')}
            onBlur={() => setFocusedField(null)}
            style={modernStyles.input(focusedField === 'location')}
          />
        </div>
        <div style={modernStyles.inputGroup}>
          <label style={modernStyles.label}>LinkedIn Profile</label>
          <input
            type="url"
            placeholder="e.g., linkedin.com/in/johnsmith"
            value={data.personalInfo?.linkedin || ''}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            onFocus={() => setFocusedField('linkedin')}
            onBlur={() => setFocusedField(null)}
            style={modernStyles.input(focusedField === 'linkedin')}
          />
        </div>
      </div>

      {/* Professional Summary */}
      <div style={modernStyles.inputGroup}>
        <label style={modernStyles.label}>Professional Summary</label>
        <textarea
          placeholder="Write a brief summary of your professional background, key skills, and career objectives..."
          value={data.personalInfo?.summary || ''}
          onChange={(e) => handleChange('summary', e.target.value)}
          onFocus={() => setFocusedField('summary')}
          onBlur={() => setFocusedField(null)}
          style={modernStyles.textarea(focusedField === 'summary')}
          rows={4}
        />
      </div>
    </div>
  );
};

export const SkillsSection = ({ data, onChange }) => {
  const [focusedField, setFocusedField] = useState(null);
  const [newSkill, setNewSkill] = useState('');

  const handleSkillsChange = (field, value) => {
    onChange({
      ...data,
      skills: {
        ...data.skills,
        [field]: value
      }
    });
  };

  const addSkill = (category) => {
    if (!newSkill.trim()) return;
    
    const currentSkills = data.skills?.[category] || [];
    const updatedSkills = [...currentSkills, newSkill.trim()];
    
    handleSkillsChange(category, updatedSkills);
    setNewSkill('');
  };

  const removeSkill = (category, index) => {
    const currentSkills = data.skills?.[category] || [];
    const updatedSkills = currentSkills.filter((_, i) => i !== index);
    handleSkillsChange(category, updatedSkills);
  };

  const skillTagStyle = {
    display: 'inline-block',
    backgroundColor: '#e0f2fe',
    color: '#0369a1',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '13px',
    margin: '4px 6px 4px 0',
    border: '1px solid #0ea5e9'
  };

  const removeSkillButtonStyle = {
    marginLeft: '8px',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#0369a1',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold'
  };

  const addButtonStyle = {
    padding: '6px 16px',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    marginLeft: '8px'
  };

  const skillCategories = [
    { key: 'technical', label: 'Technical Skills', placeholder: 'e.g., JavaScript, Python, React' },
    { key: 'soft', label: 'Soft Skills', placeholder: 'e.g., Leadership, Communication, Problem-solving' },
    { key: 'tools', label: 'Tools & Software', placeholder: 'e.g., Git, Docker, Adobe Creative Suite' },
    { key: 'languages', label: 'Programming Languages', placeholder: 'e.g., Java, C++, TypeScript' }
  ];

  return (
    <div style={modernStyles.sectionContainer}>
      <h3 style={modernStyles.sectionHeader}>Skills & Expertise</h3>
      
      {skillCategories.map((category) => (
        <div key={category.key} style={modernStyles.inputGroup}>
          <label style={modernStyles.label}>{category.label}</label>
          
          {/* Display existing skills as tags */}
          <div style={{marginBottom: '12px', minHeight: '40px'}}>
            {(data.skills?.[category.key] || []).map((skill, index) => (
              <span key={index} style={skillTagStyle}>
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(category.key, index)}
                  style={removeSkillButtonStyle}
                  title="Remove skill"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          {/* Add new skill input */}
          <div style={{display: 'flex', alignItems: 'center'}}>
            <input
              type="text"
              placeholder={category.placeholder}
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addSkill(category.key);
                }
              }}
              onFocus={() => setFocusedField(`${category.key}-input`)}
              onBlur={() => setFocusedField(null)}
              style={{
                ...modernStyles.input(focusedField === `${category.key}-input`),
                marginBottom: 0,
                flex: 1
              }}
            />
            <button
              type="button"
              onClick={() => addSkill(category.key)}
              style={addButtonStyle}
            >
              Add Skill
            </button>
          </div>
        </div>
      ))}

      {/* Additional Skills as free text */}
      <div style={modernStyles.inputGroup}>
        <label style={modernStyles.label}>Additional Skills (Optional)</label>
        <textarea
          placeholder="Any other relevant skills, certifications, or areas of expertise..."
          value={data.skills?.additional || ''}
          onChange={(e) => handleSkillsChange('additional', e.target.value)}
          onFocus={() => setFocusedField('additional')}
          onBlur={() => setFocusedField(null)}
          style={modernStyles.textarea(focusedField === 'additional')}
          rows={3}
        />
      </div>
    </div>
  );
};

export const ExperienceSection = ({ data, onChange }) => {
  const [focusedField, setFocusedField] = useState(null);

  const handleExperienceChange = (index, field, value) => {
    const experience = [...(data.experience || [])];
    experience[index] = {
      ...experience[index],
      [field]: value
    };
    onChange({
      ...data,
      experience
    });
  };

  const handleResponsibilityChange = (expIndex, respIndex, value) => {
    const experience = [...(data.experience || [])];
    const responsibilities = [...(experience[expIndex].responsibilities || [])];
    responsibilities[respIndex] = value;
    experience[expIndex] = {
      ...experience[expIndex],
      responsibilities
    };
    onChange({
      ...data,
      experience
    });
  };

  const addExperience = () => {
    const experience = [...(data.experience || [])];
    experience.push({
      jobTitle: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      responsibilities: [''],
      employmentType: 'full-time'
    });
    onChange({
      ...data,
      experience
    });
  };

  const removeExperience = (index) => {
    const experience = [...(data.experience || [])];
    experience.splice(index, 1);
    onChange({
      ...data,
      experience
    });
  };

  const addResponsibility = (expIndex) => {
    const experience = [...(data.experience || [])];
    const responsibilities = [...(experience[expIndex].responsibilities || [])];
    responsibilities.push('');
    experience[expIndex] = {
      ...experience[expIndex],
      responsibilities
    };
    onChange({
      ...data,
      experience
    });
  };

  const removeResponsibility = (expIndex, respIndex) => {
    const experience = [...(data.experience || [])];
    const responsibilities = [...(experience[expIndex].responsibilities || [])];
    responsibilities.splice(respIndex, 1);
    experience[expIndex] = {
      ...experience[expIndex],
      responsibilities
    };
    onChange({
      ...data,
      experience
    });
  };

  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    marginTop: '16px'
  };

  const removeButtonStyle = {
    padding: '6px 12px',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '12px',
    cursor: 'pointer',
    marginLeft: '8px'
  };

  const addButtonStyle = {
    padding: '6px 12px',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '12px',
    cursor: 'pointer',
    marginLeft: '8px'
  };

  const experienceCardStyle = {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '16px',
    position: 'relative'
  };

  return (
    <div style={modernStyles.sectionContainer}>
      <h3 style={modernStyles.sectionHeader}>Work Experience</h3>
      
      {(data.experience || []).map((exp, expIndex) => (
        <div key={expIndex} style={experienceCardStyle}>
          {/* Job Title and Company */}
          <div style={modernStyles.gridTwo}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Job Title *</label>
              <input
                type="text"
                placeholder="e.g., Senior Software Engineer"
                value={exp.jobTitle || ''}
                onChange={(e) => handleExperienceChange(expIndex, 'jobTitle', e.target.value)}
                onFocus={() => setFocusedField(`jobTitle-${expIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `jobTitle-${expIndex}`)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Company *</label>
              <input
                type="text"
                placeholder="e.g., Google Inc."
                value={exp.company || ''}
                onChange={(e) => handleExperienceChange(expIndex, 'company', e.target.value)}
                onFocus={() => setFocusedField(`company-${expIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `company-${expIndex}`)}
              />
            </div>
          </div>

          {/* Location and Employment Type */}
          <div style={modernStyles.gridTwo}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Location</label>
              <input
                type="text"
                placeholder="e.g., San Francisco, CA"
                value={exp.location || ''}
                onChange={(e) => handleExperienceChange(expIndex, 'location', e.target.value)}
                onFocus={() => setFocusedField(`location-${expIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `location-${expIndex}`)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Employment Type</label>
              <select
                value={exp.employmentType || 'full-time'}
                onChange={(e) => handleExperienceChange(expIndex, 'employmentType', e.target.value)}
                style={modernStyles.input(false)}
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
                <option value="freelance">Freelance</option>
              </select>
            </div>
          </div>

          {/* Dates */}
          <div style={modernStyles.gridThree}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Start Date *</label>
              <input
                type="month"
                value={exp.startDate || ''}
                onChange={(e) => handleExperienceChange(expIndex, 'startDate', e.target.value)}
                style={modernStyles.input(false)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>End Date</label>
              <input
                type="month"
                value={exp.endDate || ''}
                onChange={(e) => handleExperienceChange(expIndex, 'endDate', e.target.value)}
                disabled={exp.current}
                style={{
                  ...modernStyles.input(false),
                  backgroundColor: exp.current ? '#f3f4f6' : '#ffffff'
                }}
              />
            </div>
            <div style={{...modernStyles.inputGroup, display: 'flex', alignItems: 'center', paddingTop: '20px'}}>
              <input
                type="checkbox"
                id={`current-${expIndex}`}
                checked={exp.current || false}
                onChange={(e) => handleExperienceChange(expIndex, 'current', e.target.checked)}
                style={{marginRight: '8px'}}
              />
              <label htmlFor={`current-${expIndex}`} style={{...modernStyles.label, margin: 0, fontSize: '14px'}}>
                Current Role
              </label>
            </div>
          </div>

          {/* Responsibilities */}
          <div style={modernStyles.inputGroup}>
            <label style={modernStyles.label}>Key Responsibilities & Achievements</label>
            {(exp.responsibilities || []).map((resp, respIndex) => (
              <div key={respIndex} style={{display: 'flex', alignItems: 'flex-start', marginBottom: '8px'}}>
                <textarea
                  placeholder="• Describe your key responsibility or achievement..."
                  value={resp}
                  onChange={(e) => handleResponsibilityChange(expIndex, respIndex, e.target.value)}
                  onFocus={() => setFocusedField(`resp-${expIndex}-${respIndex}`)}
                  onBlur={() => setFocusedField(null)}
                  style={{
                    ...modernStyles.textarea(focusedField === `resp-${expIndex}-${respIndex}`),
                    minHeight: '60px',
                    marginBottom: 0
                  }}
                  rows={2}
                />
                <button
                  type="button"
                  onClick={() => removeResponsibility(expIndex, respIndex)}
                  style={removeButtonStyle}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addResponsibility(expIndex)}
              style={addButtonStyle}
            >
              + Add Responsibility
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeExperience(expIndex)}
            style={{
              ...removeButtonStyle,
              position: 'absolute',
              top: '16px',
              right: '16px'
            }}
          >
            Remove Experience
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addExperience}
        style={buttonStyle}
      >
        + Add Work Experience
      </button>
    </div>
  );
};

export const EducationSection = ({ data, onChange }) => {
  const [focusedField, setFocusedField] = useState(null);

  const handleEducationChange = (index, field, value) => {
    const education = [...(data.education || [])];
    education[index] = {
      ...education[index],
      [field]: value
    };
    onChange({
      ...data,
      education
    });
  };

  const addEducation = () => {
    const education = [...(data.education || [])];
    education.push({
      degree: '',
      institution: '',
      location: '',
      graduationDate: '',
      gpa: '',
      description: '',
      relevantCoursework: []
    });
    onChange({
      ...data,
      education
    });
  };

  const removeEducation = (index) => {
    const education = [...(data.education || [])];
    education.splice(index, 1);
    onChange({
      ...data,
      education
    });
  };

  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    marginTop: '16px'
  };

  const removeButtonStyle = {
    padding: '6px 12px',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '12px',
    cursor: 'pointer',
    position: 'absolute',
    top: '16px',
    right: '16px'
  };

  const educationCardStyle = {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '16px',
    position: 'relative'
  };

  return (
    <div style={modernStyles.sectionContainer}>
      <h3 style={modernStyles.sectionHeader}>Education</h3>
      
      {(data.education || []).map((edu, eduIndex) => (
        <div key={eduIndex} style={educationCardStyle}>
          {/* Degree and Institution */}
          <div style={modernStyles.gridTwo}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Degree *</label>
              <input
                type="text"
                placeholder="e.g., Bachelor of Science in Computer Science"
                value={edu.degree || ''}
                onChange={(e) => handleEducationChange(eduIndex, 'degree', e.target.value)}
                onFocus={() => setFocusedField(`degree-${eduIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `degree-${eduIndex}`)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Institution *</label>
              <input
                type="text"
                placeholder="e.g., Stanford University"
                value={edu.institution || ''}
                onChange={(e) => handleEducationChange(eduIndex, 'institution', e.target.value)}
                onFocus={() => setFocusedField(`institution-${eduIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `institution-${eduIndex}`)}
              />
            </div>
          </div>

          {/* Location and Graduation Date */}
          <div style={modernStyles.gridTwo}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Location</label>
              <input
                type="text"
                placeholder="e.g., Stanford, CA"
                value={edu.location || ''}
                onChange={(e) => handleEducationChange(eduIndex, 'location', e.target.value)}
                onFocus={() => setFocusedField(`location-${eduIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `location-${eduIndex}`)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Graduation Date</label>
              <input
                type="month"
                value={edu.graduationDate || ''}
                onChange={(e) => handleEducationChange(eduIndex, 'graduationDate', e.target.value)}
                style={modernStyles.input(false)}
              />
            </div>
          </div>

          {/* GPA */}
          <div style={{...modernStyles.gridTwo, gridTemplateColumns: '1fr 2fr'}}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>GPA (Optional)</label>
              <input
                type="text"
                placeholder="e.g., 3.8/4.0"
                value={edu.gpa || ''}
                onChange={(e) => handleEducationChange(eduIndex, 'gpa', e.target.value)}
                onFocus={() => setFocusedField(`gpa-${eduIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `gpa-${eduIndex}`)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Relevant Coursework</label>
              <input
                type="text"
                placeholder="e.g., Data Structures, Algorithms, Machine Learning"
                value={edu.relevantCoursework || ''}
                onChange={(e) => handleEducationChange(eduIndex, 'relevantCoursework', e.target.value)}
                onFocus={() => setFocusedField(`coursework-${eduIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `coursework-${eduIndex}`)}
              />
            </div>
          </div>

          {/* Description */}
          <div style={modernStyles.inputGroup}>
            <label style={modernStyles.label}>Additional Details (Optional)</label>
            <textarea
              placeholder="Honors, awards, thesis topic, relevant projects, or other achievements..."
              value={edu.description || ''}
              onChange={(e) => handleEducationChange(eduIndex, 'description', e.target.value)}
              onFocus={() => setFocusedField(`description-${eduIndex}`)}
              onBlur={() => setFocusedField(null)}
              style={modernStyles.textarea(focusedField === `description-${eduIndex}`)}
              rows={3}
            />
          </div>

          <button
            type="button"
            onClick={() => removeEducation(eduIndex)}
            style={removeButtonStyle}
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addEducation}
        style={buttonStyle}
      >
        + Add Education
      </button>
    </div>
  );
};

export const LanguagesSection = ({ data, onChange }) => {
  const [focusedField, setFocusedField] = useState(null);

  const handleLanguageChange = (index, field, value) => {
    const languages = [...(data.languages || [])];
    languages[index] = {
      ...languages[index],
      [field]: value
    };
    onChange({
      ...data,
      languages
    });
  };

  const addLanguage = () => {
    const languages = [...(data.languages || [])];
    languages.push({
      language: '',
      proficiency: 'intermediate'
    });
    onChange({
      ...data,
      languages
    });
  };

  const removeLanguage = (index) => {
    const languages = [...(data.languages || [])];
    languages.splice(index, 1);
    onChange({
      ...data,
      languages
    });
  };

  const quickAddLanguages = ['English', 'Spanish', 'French', 'German', 'Chinese', 'Japanese', 'Portuguese', 'Italian', 'Russian', 'Arabic'];

  const quickAddButtonStyle = {
    padding: '8px 12px',
    backgroundColor: '#f3f4f6',
    color: '#374151',
    border: '1px solid #d1d5db',
    borderRadius: '20px',
    fontSize: '13px',
    cursor: 'pointer',
    margin: '4px 6px 4px 0',
    transition: 'all 0.2s ease'
  };

  const addButtonStyle = {
    padding: '10px 20px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    marginTop: '16px'
  };

  const removeButtonStyle = {
    padding: '4px 8px',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '11px',
    cursor: 'pointer',
    marginLeft: '8px'
  };

  const quickAddLanguage = (language) => {
    const languages = [...(data.languages || [])];
    // Check if language already exists
    if (!languages.some(lang => lang.language.toLowerCase() === language.toLowerCase())) {
      languages.push({
        language: language,
        proficiency: 'intermediate'
      });
      onChange({
        ...data,
        languages
      });
    }
  };

  return (
    <div style={modernStyles.sectionContainer}>
      <h3 style={modernStyles.sectionHeader}>Languages</h3>
      
      {/* Quick Add Common Languages */}
      <div style={modernStyles.inputGroup}>
        <label style={modernStyles.label}>Quick Add Common Languages</label>
        <div style={{marginBottom: '16px'}}>
          {quickAddLanguages.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => quickAddLanguage(lang)}
              style={quickAddButtonStyle}
            >
              + {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Language Entries */}
      {(data.languages || []).map((lang, langIndex) => (
        <div key={langIndex} style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '12px'
        }}>
          <div style={modernStyles.gridTwo}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Language *</label>
              <input
                type="text"
                placeholder="e.g., Spanish"
                value={lang.language || ''}
                onChange={(e) => handleLanguageChange(langIndex, 'language', e.target.value)}
                onFocus={() => setFocusedField(`language-${langIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `language-${langIndex}`)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Proficiency Level</label>
              <select
                value={lang.proficiency || 'intermediate'}
                onChange={(e) => handleLanguageChange(langIndex, 'proficiency', e.target.value)}
                style={modernStyles.input(false)}
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="fluent">Fluent</option>
                <option value="native">Native</option>
              </select>
            </div>
          </div>
          <button
            type="button"
            onClick={() => removeLanguage(langIndex)}
            style={removeButtonStyle}
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addLanguage}
        style={addButtonStyle}
      >
        + Add Language
      </button>
    </div>
  );
};

export const InterestsSection = ({ data, onChange }) => {
  const [focusedField, setFocusedField] = useState(null);
  const [newInterest, setNewInterest] = useState('');

  const handleInterestsChange = (interests) => {
    onChange({
      ...data,
      interests
    });
  };

  const addInterest = () => {
    if (!newInterest.trim()) return;
    
    const currentInterests = data.interests || [];
    const updatedInterests = [...currentInterests, newInterest.trim()];
    
    handleInterestsChange(updatedInterests);
    setNewInterest('');
  };

  const removeInterest = (index) => {
    const currentInterests = data.interests || [];
    const updatedInterests = currentInterests.filter((_, i) => i !== index);
    handleInterestsChange(updatedInterests);
  };

  const quickAddInterests = ['Travel', 'Photography', 'Reading', 'Cooking', 'Sports', 'Music', 'Gaming', 'Fitness', 'Volunteering', 'Technology'];

  const quickAddButtonStyle = {
    padding: '8px 12px',
    backgroundColor: '#f3f4f6',
    color: '#374151',
    border: '1px solid #d1d5db',
    borderRadius: '20px',
    fontSize: '13px',
    cursor: 'pointer',
    margin: '4px 6px 4px 0',
    transition: 'all 0.2s ease'
  };

  const interestTagStyle = {
    display: 'inline-block',
    backgroundColor: '#fef3c7',
    color: '#92400e',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '13px',
    margin: '4px 6px 4px 0',
    border: '1px solid #f59e0b'
  };

  const removeInterestButtonStyle = {
    marginLeft: '8px',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#92400e',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold'
  };

  const addButtonStyle = {
    padding: '6px 16px',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    marginLeft: '8px'
  };

  const quickAddInterest = (interest) => {
    const currentInterests = data.interests || [];
    if (!currentInterests.includes(interest)) {
      handleInterestsChange([...currentInterests, interest]);
    }
  };

  return (
    <div style={modernStyles.sectionContainer}>
      <h3 style={modernStyles.sectionHeader}>Interests & Hobbies</h3>
      
      {/* Quick Add Common Interests */}
      <div style={modernStyles.inputGroup}>
        <label style={modernStyles.label}>Quick Add Common Interests</label>
        <div style={{marginBottom: '16px'}}>
          {quickAddInterests.map((interest) => (
            <button
              key={interest}
              type="button"
              onClick={() => quickAddInterest(interest)}
              style={quickAddButtonStyle}
            >
              + {interest}
            </button>
          ))}
        </div>
      </div>

      {/* Display current interests as tags */}
      <div style={modernStyles.inputGroup}>
        <label style={modernStyles.label}>Your Interests</label>
        <div style={{marginBottom: '12px', minHeight: '40px'}}>
          {(data.interests || []).map((interest, index) => (
            <span key={index} style={interestTagStyle}>
              {interest}
              <button
                type="button"
                onClick={() => removeInterest(index)}
                style={removeInterestButtonStyle}
                title="Remove interest"
              >
                ×
              </button>
            </span>
          ))}
        </div>

        {/* Add custom interest */}
        <div style={{display: 'flex', alignItems: 'center'}}>
          <input
            type="text"
            placeholder="Add a custom interest or hobby..."
            value={newInterest}
            onChange={(e) => setNewInterest(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addInterest();
              }
            }}
            onFocus={() => setFocusedField('new-interest')}
            onBlur={() => setFocusedField(null)}
            style={{
              ...modernStyles.input(focusedField === 'new-interest'),
              marginBottom: 0,
              flex: 1
            }}
          />
          <button
            type="button"
            onClick={addInterest}
            style={addButtonStyle}
          >
            Add Interest
          </button>
        </div>
      </div>
    </div>
  );
};

export const CareerInfoSection = ({ data, onChange }) => {
  const [focusedField, setFocusedField] = useState(null);

  const handleCareerInfoChange = (field, value) => {
    onChange({
      ...data,
      careerInfo: {
        ...data.careerInfo,
        [field]: value
      }
    });
  };

  return (
    <div style={modernStyles.sectionContainer}>
      <h3 style={modernStyles.sectionHeader}>Career Information</h3>
      
      <div style={modernStyles.gridTwo}>
        <div style={modernStyles.inputGroup}>
          <label style={modernStyles.label}>Career Level</label>
          <select
            value={data.careerInfo?.level || ''}
            onChange={(e) => handleCareerInfoChange('level', e.target.value)}
            style={modernStyles.input(false)}
          >
            <option value="">Select career level</option>
            <option value="entry-level">Entry Level</option>
            <option value="mid-level">Mid Level</option>
            <option value="senior-level">Senior Level</option>
            <option value="executive">Executive</option>
          </select>
        </div>
        <div style={modernStyles.inputGroup}>
          <label style={modernStyles.label}>Industry</label>
          <input
            type="text"
            placeholder="e.g., Technology, Healthcare, Finance"
            value={data.careerInfo?.industry || ''}
            onChange={(e) => handleCareerInfoChange('industry', e.target.value)}
            onFocus={() => setFocusedField('industry')}
            onBlur={() => setFocusedField(null)}
            style={modernStyles.input(focusedField === 'industry')}
          />
        </div>
      </div>

      <div style={modernStyles.inputGroup}>
        <label style={modernStyles.label}>Career Objective</label>
        <textarea
          placeholder="Describe your career goals and what you're looking for in your next role..."
          value={data.careerInfo?.objective || ''}
          onChange={(e) => handleCareerInfoChange('objective', e.target.value)}
          onFocus={() => setFocusedField('objective')}
          onBlur={() => setFocusedField(null)}
          style={modernStyles.textarea(focusedField === 'objective')}
          rows={4}
        />
      </div>
    </div>
  );
};

// Simple Awards Section - Clean input fields without fancy styling
export const AwardsSection = ({ data, onChange }) => {
  const [focusedField, setFocusedField] = useState(null);

  const handleAwardChange = (index, field, value) => {
    const awards = [...(data.awards || [])];
    awards[index] = {
      ...awards[index],
      [field]: value
    };
    onChange({
      ...data,
      awards
    });
  };

  const addAward = () => {
    const awards = [...(data.awards || [])];
    awards.push({
      title: '',
      issuer: '',
      date: '',
      description: ''
    });
    onChange({
      ...data,
      awards
    });
  };

  const removeAward = (index) => {
    const awards = [...(data.awards || [])];
    awards.splice(index, 1);
    onChange({
      ...data,
      awards
    });
  };

  return (
    <div style={modernStyles.sectionContainer}>
      <h3 style={modernStyles.sectionHeader}>Awards & Recognition</h3>
      
      {(data.awards || []).map((award, awardIndex) => (
        <div key={awardIndex} style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '16px',
          position: 'relative'
        }}>
          <div style={modernStyles.gridTwo}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Award Title</label>
              <input
                type="text"
                placeholder="e.g., Employee of the Year"
                value={award.title || ''}
                onChange={(e) => handleAwardChange(awardIndex, 'title', e.target.value)}
                onFocus={() => setFocusedField(`award-title-${awardIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `award-title-${awardIndex}`)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Issuing Organization</label>
              <input
                type="text"
                placeholder="e.g., ABC Corporation"
                value={award.issuer || ''}
                onChange={(e) => handleAwardChange(awardIndex, 'issuer', e.target.value)}
                onFocus={() => setFocusedField(`award-issuer-${awardIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `award-issuer-${awardIndex}`)}
              />
            </div>
          </div>

          <div style={modernStyles.inputGroup}>
            <label style={modernStyles.label}>Date Received</label>
            <input
              type="date"
              value={award.date || ''}
              onChange={(e) => handleAwardChange(awardIndex, 'date', e.target.value)}
              style={modernStyles.input(false)}
            />
          </div>

          <div style={modernStyles.inputGroup}>
            <label style={modernStyles.label}>Description</label>
            <textarea
              placeholder="Describe the award and why you received it..."
              value={award.description || ''}
              onChange={(e) => handleAwardChange(awardIndex, 'description', e.target.value)}
              onFocus={() => setFocusedField(`award-desc-${awardIndex}`)}
              onBlur={() => setFocusedField(null)}
              style={modernStyles.textarea(focusedField === `award-desc-${awardIndex}`)}
              rows={3}
            />
          </div>

          <button
            type="button"
            onClick={() => removeAward(awardIndex)}
            style={{
              padding: '6px 12px',
              backgroundColor: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12px',
              cursor: 'pointer',
              position: 'absolute',
              top: '16px',
              right: '16px'
            }}
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addAward}
        style={{
          padding: '10px 20px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
          marginTop: '16px'
        }}
      >
        Add Award
      </button>
    </div>
  );
};

// Simple Publications Section
export const PublicationsSection = ({ data, onChange }) => {
  const [focusedField, setFocusedField] = useState(null);

  const handlePublicationChange = (index, field, value) => {
    const publications = [...(data.publications || [])];
    publications[index] = {
      ...publications[index],
      [field]: value
    };
    onChange({
      ...data,
      publications
    });
  };

  const addPublication = () => {
    const publications = [...(data.publications || [])];
    publications.push({
      title: '',
      publisher: '',
      date: '',
      description: '',
      url: ''
    });
    onChange({
      ...data,
      publications
    });
  };

  const removePublication = (index) => {
    const publications = [...(data.publications || [])];
    publications.splice(index, 1);
    onChange({
      ...data,
      publications
    });
  };

  return (
    <div style={modernStyles.sectionContainer}>
      <h3 style={modernStyles.sectionHeader}>Publications</h3>
      
      {(data.publications || []).map((pub, pubIndex) => (
        <div key={pubIndex} style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '16px',
          position: 'relative'
        }}>
          <div style={modernStyles.gridTwo}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Publication Title</label>
              <input
                type="text"
                placeholder="e.g., Machine Learning in Healthcare"
                value={pub.title || ''}
                onChange={(e) => handlePublicationChange(pubIndex, 'title', e.target.value)}
                onFocus={() => setFocusedField(`pub-title-${pubIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `pub-title-${pubIndex}`)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Publisher/Journal</label>
              <input
                type="text"
                placeholder="e.g., IEEE Journal of Biomedical Engineering"
                value={pub.publisher || ''}
                onChange={(e) => handlePublicationChange(pubIndex, 'publisher', e.target.value)}
                onFocus={() => setFocusedField(`pub-publisher-${pubIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `pub-publisher-${pubIndex}`)}
              />
            </div>
          </div>

          <div style={modernStyles.gridTwo}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Publication Date</label>
              <input
                type="date"
                value={pub.date || ''}
                onChange={(e) => handlePublicationChange(pubIndex, 'date', e.target.value)}
                style={modernStyles.input(false)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>URL/DOI (Optional)</label>
              <input
                type="url"
                placeholder="https://..."
                value={pub.url || ''}
                onChange={(e) => handlePublicationChange(pubIndex, 'url', e.target.value)}
                onFocus={() => setFocusedField(`pub-url-${pubIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `pub-url-${pubIndex}`)}
              />
            </div>
          </div>

          <div style={modernStyles.inputGroup}>
            <label style={modernStyles.label}>Description</label>
            <textarea
              placeholder="Brief description of the publication and its significance..."
              value={pub.description || ''}
              onChange={(e) => handlePublicationChange(pubIndex, 'description', e.target.value)}
              onFocus={() => setFocusedField(`pub-desc-${pubIndex}`)}
              onBlur={() => setFocusedField(null)}
              style={modernStyles.textarea(focusedField === `pub-desc-${pubIndex}`)}
              rows={3}
            />
          </div>

          <button
            type="button"
            onClick={() => removePublication(pubIndex)}
            style={{
              padding: '6px 12px',
              backgroundColor: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12px',
              cursor: 'pointer',
              position: 'absolute',
              top: '16px',
              right: '16px'
            }}
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addPublication}
        style={{
          padding: '10px 20px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
          marginTop: '16px'
        }}
      >
        Add Publication
      </button>
    </div>
  );
};

// Simple Speaking Section
export const SpeakingSection = ({ data, onChange }) => {
  const [focusedField, setFocusedField] = useState(null);

  const handleSpeakingChange = (index, field, value) => {
    const speaking = [...(data.speaking || [])];
    speaking[index] = {
      ...speaking[index],
      [field]: value
    };
    onChange({
      ...data,
      speaking
    });
  };

  const addSpeaking = () => {
    const speaking = [...(data.speaking || [])];
    speaking.push({
      title: '',
      event: '',
      date: '',
      location: '',
      description: ''
    });
    onChange({
      ...data,
      speaking
    });
  };

  const removeSpeaking = (index) => {
    const speaking = [...(data.speaking || [])];
    speaking.splice(index, 1);
    onChange({
      ...data,
      speaking
    });
  };

  return (
    <div style={modernStyles.sectionContainer}>
      <h3 style={modernStyles.sectionHeader}>Speaking Engagements</h3>
      
      {(data.speaking || []).map((speak, speakIndex) => (
        <div key={speakIndex} style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '16px',
          position: 'relative'
        }}>
          <div style={modernStyles.gridTwo}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Presentation Title</label>
              <input
                type="text"
                placeholder="e.g., The Future of AI in Software Development"
                value={speak.title || ''}
                onChange={(e) => handleSpeakingChange(speakIndex, 'title', e.target.value)}
                onFocus={() => setFocusedField(`speak-title-${speakIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `speak-title-${speakIndex}`)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Event/Conference</label>
              <input
                type="text"
                placeholder="e.g., TechCon 2024"
                value={speak.event || ''}
                onChange={(e) => handleSpeakingChange(speakIndex, 'event', e.target.value)}
                onFocus={() => setFocusedField(`speak-event-${speakIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `speak-event-${speakIndex}`)}
              />
            </div>
          </div>

          <div style={modernStyles.gridTwo}>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Date</label>
              <input
                type="date"
                value={speak.date || ''}
                onChange={(e) => handleSpeakingChange(speakIndex, 'date', e.target.value)}
                style={modernStyles.input(false)}
              />
            </div>
            <div style={modernStyles.inputGroup}>
              <label style={modernStyles.label}>Location</label>
              <input
                type="text"
                placeholder="e.g., San Francisco, CA"
                value={speak.location || ''}
                onChange={(e) => handleSpeakingChange(speakIndex, 'location', e.target.value)}
                onFocus={() => setFocusedField(`speak-location-${speakIndex}`)}
                onBlur={() => setFocusedField(null)}
                style={modernStyles.input(focusedField === `speak-location-${speakIndex}`)}
              />
            </div>
          </div>

          <div style={modernStyles.inputGroup}>
            <label style={modernStyles.label}>Description</label>
            <textarea
              placeholder="Brief description of the topic and audience..."
              value={speak.description || ''}
              onChange={(e) => handleSpeakingChange(speakIndex, 'description', e.target.value)}
              onFocus={() => setFocusedField(`speak-desc-${speakIndex}`)}
              onBlur={() => setFocusedField(null)}
              style={modernStyles.textarea(focusedField === `speak-desc-${speakIndex}`)}
              rows={3}
            />
          </div>

          <button
            type="button"
            onClick={() => removeSpeaking(speakIndex)}
            style={{
              padding: '6px 12px',
              backgroundColor: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12px',
              cursor: 'pointer',
              position: 'absolute',
              top: '16px',
              right: '16px'
            }}
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addSpeaking}
        style={{
          padding: '10px 20px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
          marginTop: '16px'
        }}
      >
        Add Speaking Engagement
      </button>
    </div>
  );
};

/**
 * Enhanced Internship Section Component
 * Modern, clean interface for managing internship experiences
 */
export const InternshipSection = ({ data, onChange }) => {
  const [internships, setInternships] = useState(data.internships || []);

  const addInternship = () => {
    const newInternship = {
      id: Date.now(),
      title: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      description: '',
      skills: []
    };
    const updated = [...internships, newInternship];
    setInternships(updated);
    onChange(prevData => ({ ...prevData, internships: updated }));
  };

  const updateInternship = (id, field, value) => {
    const updated = internships.map(internship =>
      internship.id === id ? { ...internship, [field]: value } : internship
    );
    setInternships(updated);
    onChange(prevData => ({ ...prevData, internships: updated }));
  };

  const removeInternship = (id) => {
    const updated = internships.filter(internship => internship.id !== id);
    setInternships(updated);
    onChange(prevData => ({ ...prevData, internships: updated }));
  };

  return (
    <div style={modernStyles.sectionContainer}>
      <h3 style={modernStyles.sectionHeader}>🎯 Internships</h3>
      
      {internships.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '32px',
          color: '#6b7280',
          backgroundColor: '#f9fafb',
          borderRadius: '8px',
          border: '2px dashed #d1d5db'
        }}>
          <p style={{ fontSize: '16px', marginBottom: '12px' }}>No internships added yet</p>
          <p style={{ fontSize: '14px', marginBottom: '20px' }}>Add your internship experiences to strengthen your resume</p>
        </div>
      ) : (
        <div style={{ marginBottom: '20px' }}>
          {internships.map((internship, index) => (
            <div key={internship.id} style={{
              backgroundColor: '#fafafa',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '20px',
              marginBottom: '16px',
              position: 'relative'
            }}>
              {/* Remove button */}
              <button
                onClick={() => removeInternship(internship.id)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  width: '24px',
                  height: '24px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ×
              </button>

              {/* Row 1: Title and Company */}
              <div style={modernStyles.formRow}>
                <div style={modernStyles.inputGroup}>
                  <label style={modernStyles.label}>Position Title *</label>
                  <input
                    type="text"
                    value={internship.title}
                    onChange={(e) => updateInternship(internship.id, 'title', e.target.value)}
                    placeholder="e.g., Software Development Intern"
                    style={modernStyles.input()}
                  />
                </div>
                <div style={modernStyles.inputGroup}>
                  <label style={modernStyles.label}>Company *</label>
                  <input
                    type="text"
                    value={internship.company}
                    onChange={(e) => updateInternship(internship.id, 'company', e.target.value)}
                    placeholder="e.g., Google"
                    style={modernStyles.input()}
                  />
                </div>
              </div>

              {/* Row 2: Location and Duration */}
              <div style={modernStyles.formRow}>
                <div style={modernStyles.inputGroup}>
                  <label style={modernStyles.label}>Location</label>
                  <input
                    type="text"
                    value={internship.location}
                    onChange={(e) => updateInternship(internship.id, 'location', e.target.value)}
                    placeholder="e.g., San Francisco, CA"
                    style={modernStyles.input()}
                  />
                </div>
                <div style={modernStyles.formRow}>
                  <div style={modernStyles.inputGroup}>
                    <label style={modernStyles.label}>Start Date</label>
                    <input
                      type="text"
                      value={internship.startDate}
                      onChange={(e) => updateInternship(internship.id, 'startDate', e.target.value)}
                      placeholder="e.g., June 2024"
                      style={modernStyles.input()}
                    />
                  </div>
                  <div style={modernStyles.inputGroup}>
                    <label style={modernStyles.label}>End Date</label>
                    <input
                      type="text"
                      value={internship.endDate}
                      onChange={(e) => updateInternship(internship.id, 'endDate', e.target.value)}
                      placeholder="e.g., August 2024"
                      style={modernStyles.input()}
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div style={modernStyles.inputGroup}>
                <label style={modernStyles.label}>Description</label>
                <textarea
                  value={internship.description}
                  onChange={(e) => updateInternship(internship.id, 'description', e.target.value)}
                  placeholder="Describe your internship responsibilities and achievements..."
                  style={{
                    ...modernStyles.textarea(),
                    minHeight: '100px'
                  }}
                />
              </div>

              {/* Skills Gained */}
              <div style={modernStyles.inputGroup}>
                <label style={modernStyles.label}>Skills Gained</label>
                <input
                  type="text"
                  value={internship.skills.join(', ')}
                  onChange={(e) => updateInternship(internship.id, 'skills', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                  placeholder="e.g., React, Node.js, Project Management"
                  style={modernStyles.input()}
                />
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                  Separate skills with commas
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={addInternship}
        style={{
          padding: '12px 24px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
          marginTop: '16px'
        }}
      >
        Add Internship
      </button>
    </div>
  );
};