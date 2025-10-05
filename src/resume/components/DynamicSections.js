import React from 'react';

/**
 * Dynamic sections for managing multiple entries (Experience, Education, Projects, etc.)
 * Each section allows adding, editing, and removing multiple entries
 */

// Enhanced Experience Section
export const ExperienceSection = ({ data, onChange }) => {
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

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '0.875rem',
    marginBottom: '0.75rem'
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: '80px',
    resize: 'vertical'
  };

  const selectStyle = {
    ...inputStyle,
    cursor: 'pointer'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '0.5rem'
  };

  const cardStyle = {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '1.5rem',
    marginBottom: '1.5rem',
    backgroundColor: '#f9fafb'
  };

  const buttonStyle = {
    padding: '0.5rem 1rem',
    backgroundColor: '#ef4444',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.75rem'
  };

  const addButtonStyle = {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#10b981',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    marginTop: '1rem'
  };

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#111827' }}>Professional Experience</h3>
      
      {(data.experience || []).map((exp, index) => (
        <div key={index} style={cardStyle}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem'
          }}>
            <h4 style={{ margin: 0, color: '#374151' }}>Experience #{index + 1}</h4>
            <button
              type="button"
              onClick={() => removeExperience(index)}
              style={buttonStyle}
            >
              Remove
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1rem',
            marginBottom: '1rem'
          }}>
            <div>
              <label style={labelStyle}>Job Title *</label>
              <input
                type="text"
                value={exp.jobTitle || ''}
                onChange={(e) => handleExperienceChange(index, 'jobTitle', e.target.value)}
                placeholder="Software Engineer"
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Company *</label>
              <input
                type="text"
                value={exp.company || ''}
                onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                placeholder="Tech Company Inc."
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Location</label>
              <input
                type="text"
                value={exp.location || ''}
                onChange={(e) => handleExperienceChange(index, 'location', e.target.value)}
                placeholder="New York, NY"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Employment Type</label>
              <select
                value={exp.employmentType || 'full-time'}
                onChange={(e) => handleExperienceChange(index, 'employmentType', e.target.value)}
                style={selectStyle}
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
                <option value="freelance">Freelance</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Start Date</label>
              <input
                type="month"
                value={exp.startDate || ''}
                onChange={(e) => handleExperienceChange(index, 'startDate', e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>End Date</label>
              <input
                type="month"
                value={exp.endDate || ''}
                onChange={(e) => handleExperienceChange(index, 'endDate', e.target.value)}
                style={inputStyle}
                disabled={exp.current}
              />
              <label style={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem', color: '#6b7280' }}>
                <input
                  type="checkbox"
                  checked={exp.current || false}
                  onChange={(e) => {
                    handleExperienceChange(index, 'current', e.target.checked);
                    if (e.target.checked) {
                      handleExperienceChange(index, 'endDate', '');
                    }
                  }}
                  style={{ marginRight: '0.5rem' }}
                />
                Currently working here
              </label>
            </div>
          </div>

          <div>
            <label style={labelStyle}>Key Responsibilities & Achievements</label>
            {(exp.responsibilities || []).map((resp, respIndex) => (
              <div key={respIndex} style={{
                display: 'flex',
                gap: '0.5rem',
                marginBottom: '0.5rem',
                alignItems: 'start'
              }}>
                <textarea
                  value={resp}
                  onChange={(e) => handleResponsibilityChange(index, respIndex, e.target.value)}
                  placeholder="Describe your key responsibilities and achievements..."
                  style={{
                    ...textareaStyle,
                    marginBottom: 0,
                    flex: 1
                  }}
                />
                <button
                  type="button"
                  onClick={() => removeResponsibility(index, respIndex)}
                  style={{
                    ...buttonStyle,
                    padding: '0.5rem',
                    marginTop: '0.375rem'
                  }}
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addResponsibility(index)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#6366f1',
                color: '#ffffff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.75rem'
              }}
            >
              + Add Responsibility
            </button>
          </div>
        </div>
      ))}
      
      <button
        type="button"
        onClick={addExperience}
        style={addButtonStyle}
      >
        + Add Experience
      </button>
    </div>
  );
};

// Enhanced Education Section
export const EducationSection = ({ data, onChange }) => {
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

  const handleAchievementChange = (eduIndex, achIndex, value) => {
    const education = [...(data.education || [])];
    const achievements = [...(education[eduIndex].achievements || [])];
    achievements[achIndex] = value;
    education[eduIndex] = {
      ...education[eduIndex],
      achievements
    };
    onChange({
      ...data,
      education
    });
  };

  const addAchievement = (eduIndex) => {
    const education = [...(data.education || [])];
    const achievements = [...(education[eduIndex].achievements || [])];
    achievements.push('');
    education[eduIndex] = {
      ...education[eduIndex],
      achievements
    };
    onChange({
      ...data,
      education
    });
  };

  const removeAchievement = (eduIndex, achIndex) => {
    const education = [...(data.education || [])];
    const achievements = [...(education[eduIndex].achievements || [])];
    achievements.splice(achIndex, 1);
    education[eduIndex] = {
      ...education[eduIndex],
      achievements
    };
    onChange({
      ...data,
      education
    });
  };

  const addEducation = () => {
    const education = [...(data.education || [])];
    education.push({
      institution: '',
      degree: '',
      major: '',
      startDate: '',
      endDate: '',
      current: false,
      gpa: '',
      achievements: [],
      location: ''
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

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '0.875rem',
    marginBottom: '0.75rem'
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: '60px',
    resize: 'vertical'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '0.5rem'
  };

  const cardStyle = {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '1.5rem',
    marginBottom: '1.5rem',
    backgroundColor: '#f9fafb'
  };

  const buttonStyle = {
    padding: '0.5rem 1rem',
    backgroundColor: '#ef4444',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.75rem'
  };

  const addButtonStyle = {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#10b981',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    marginTop: '1rem'
  };

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#111827' }}>Education</h3>
      
      {(data.education || []).map((edu, index) => (
        <div key={index} style={cardStyle}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem'
          }}>
            <h4 style={{ margin: 0, color: '#374151' }}>Education #{index + 1}</h4>
            <button
              type="button"
              onClick={() => removeEducation(index)}
              style={buttonStyle}
            >
              Remove
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1rem',
            marginBottom: '1rem'
          }}>
            <div>
              <label style={labelStyle}>Institution *</label>
              <input
                type="text"
                value={edu.institution || ''}
                onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                placeholder="University of Example"
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Degree *</label>
              <input
                type="text"
                value={edu.degree || ''}
                onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                placeholder="Bachelor of Science"
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Major/Field of Study</label>
              <input
                type="text"
                value={edu.major || ''}
                onChange={(e) => handleEducationChange(index, 'major', e.target.value)}
                placeholder="Computer Science"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Location</label>
              <input
                type="text"
                value={edu.location || ''}
                onChange={(e) => handleEducationChange(index, 'location', e.target.value)}
                placeholder="Boston, MA"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Start Date</label>
              <input
                type="month"
                value={edu.startDate || ''}
                onChange={(e) => handleEducationChange(index, 'startDate', e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>End Date</label>
              <input
                type="month"
                value={edu.endDate || ''}
                onChange={(e) => handleEducationChange(index, 'endDate', e.target.value)}
                style={inputStyle}
                disabled={edu.current}
              />
              <label style={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem', color: '#6b7280' }}>
                <input
                  type="checkbox"
                  checked={edu.current || false}
                  onChange={(e) => {
                    handleEducationChange(index, 'current', e.target.checked);
                    if (e.target.checked) {
                      handleEducationChange(index, 'endDate', '');
                    }
                  }}
                  style={{ marginRight: '0.5rem' }}
                />
                Currently studying
              </label>
            </div>

            <div>
              <label style={labelStyle}>GPA (Optional)</label>
              <input
                type="text"
                value={edu.gpa || ''}
                onChange={(e) => handleEducationChange(index, 'gpa', e.target.value)}
                placeholder="3.8/4.0"
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Academic Achievements & Honors</label>
            {(edu.achievements || []).map((achievement, achIndex) => (
              <div key={achIndex} style={{
                display: 'flex',
                gap: '0.5rem',
                marginBottom: '0.5rem',
                alignItems: 'start'
              }}>
                <textarea
                  value={achievement}
                  onChange={(e) => handleAchievementChange(index, achIndex, e.target.value)}
                  placeholder="Dean's List, Magna Cum Laude, relevant coursework, etc."
                  style={{
                    ...textareaStyle,
                    marginBottom: 0,
                    flex: 1
                  }}
                />
                <button
                  type="button"
                  onClick={() => removeAchievement(index, achIndex)}
                  style={{
                    ...buttonStyle,
                    padding: '0.5rem',
                    marginTop: '0.375rem'
                  }}
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addAchievement(index)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#6366f1',
                color: '#ffffff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.75rem'
              }}
            >
              + Add Achievement
            </button>
          </div>
        </div>
      ))}
      
      <button
        type="button"
        onClick={addEducation}
        style={addButtonStyle}
      >
        + Add Education
      </button>
    </div>
  );
};

// Enhanced Projects Section
export const ProjectsSection = ({ data, onChange }) => {
  const handleProjectChange = (index, field, value) => {
    const projects = [...(data.projects || [])];
    projects[index] = {
      ...projects[index],
      [field]: value
    };
    onChange({
      ...data,
      projects
    });
  };

  const handleTechnologyChange = (projIndex, techIndex, value) => {
    const projects = [...(data.projects || [])];
    const technologies = [...(projects[projIndex].technologies || [])];
    technologies[techIndex] = value;
    projects[projIndex] = {
      ...projects[projIndex],
      technologies
    };
    onChange({
      ...data,
      projects
    });
  };

  const addTechnology = (projIndex) => {
    const projects = [...(data.projects || [])];
    const technologies = [...(projects[projIndex].technologies || [])];
    technologies.push('');
    projects[projIndex] = {
      ...projects[projIndex],
      technologies
    };
    onChange({
      ...data,
      projects
    });
  };

  const removeTechnology = (projIndex, techIndex) => {
    const projects = [...(data.projects || [])];
    const technologies = [...(projects[projIndex].technologies || [])];
    technologies.splice(techIndex, 1);
    projects[projIndex] = {
      ...projects[projIndex],
      technologies
    };
    onChange({
      ...data,
      projects
    });
  };

  const addProject = () => {
    const projects = [...(data.projects || [])];
    projects.push({
      title: '',
      description: '',
      technologies: [],
      role: '',
      impact: '',
      link: '',
      github: '',
      duration: ''
    });
    onChange({
      ...data,
      projects
    });
  };

  const removeProject = (index) => {
    const projects = [...(data.projects || [])];
    projects.splice(index, 1);
    onChange({
      ...data,
      projects
    });
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '0.875rem',
    marginBottom: '0.75rem'
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: '100px',
    resize: 'vertical'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '0.5rem'
  };

  const cardStyle = {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '1.5rem',
    marginBottom: '1.5rem',
    backgroundColor: '#f9fafb'
  };

  const buttonStyle = {
    padding: '0.5rem 1rem',
    backgroundColor: '#ef4444',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.75rem'
  };

  const addButtonStyle = {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#10b981',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    marginTop: '1rem'
  };

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#111827' }}>Projects</h3>
      
      {(data.projects || []).map((project, index) => (
        <div key={index} style={cardStyle}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem'
          }}>
            <h4 style={{ margin: 0, color: '#374151' }}>Project #{index + 1}</h4>
            <button
              type="button"
              onClick={() => removeProject(index)}
              style={buttonStyle}
            >
              Remove
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1rem',
            marginBottom: '1rem'
          }}>
            <div>
              <label style={labelStyle}>Project Title *</label>
              <input
                type="text"
                value={project.title || ''}
                onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
                placeholder="E-commerce Website"
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Your Role</label>
              <input
                type="text"
                value={project.role || ''}
                onChange={(e) => handleProjectChange(index, 'role', e.target.value)}
                placeholder="Full-stack Developer, Team Lead, etc."
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Duration</label>
              <input
                type="text"
                value={project.duration || ''}
                onChange={(e) => handleProjectChange(index, 'duration', e.target.value)}
                placeholder="3 months, Jan 2024 - Mar 2024"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Project Link</label>
              <input
                type="url"
                value={project.link || ''}
                onChange={(e) => handleProjectChange(index, 'link', e.target.value)}
                placeholder="https://myproject.com"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>GitHub Repository</label>
              <input
                type="url"
                value={project.github || ''}
                onChange={(e) => handleProjectChange(index, 'github', e.target.value)}
                placeholder="https://github.com/username/project"
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Project Description *</label>
            <textarea
              value={project.description || ''}
              onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
              placeholder="Describe the project, its purpose, and what you built..."
              style={textareaStyle}
              required
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Impact & Results</label>
            <textarea
              value={project.impact || ''}
              onChange={(e) => handleProjectChange(index, 'impact', e.target.value)}
              placeholder="Quantify the impact: users gained, performance improvements, awards received, etc."
              style={textareaStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Technologies Used</label>
            {(project.technologies || []).map((tech, techIndex) => (
              <div key={techIndex} style={{
                display: 'flex',
                gap: '0.5rem',
                marginBottom: '0.5rem',
                alignItems: 'center'
              }}>
                <input
                  type="text"
                  value={tech}
                  onChange={(e) => handleTechnologyChange(index, techIndex, e.target.value)}
                  placeholder="React, Node.js, MongoDB, etc."
                  style={{
                    ...inputStyle,
                    marginBottom: 0,
                    flex: 1
                  }}
                />
                <button
                  type="button"
                  onClick={() => removeTechnology(index, techIndex)}
                  style={{
                    ...buttonStyle,
                    padding: '0.5rem'
                  }}
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addTechnology(index)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#6366f1',
                color: '#ffffff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.75rem'
              }}
            >
              + Add Technology
            </button>
          </div>
        </div>
      ))}
      
      <button
        type="button"
        onClick={addProject}
        style={addButtonStyle}
      >
        + Add Project
      </button>
    </div>
  );
};