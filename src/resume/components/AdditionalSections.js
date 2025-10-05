import React from 'react';

/**
 * Additional dynamic sections for comprehensive resume building
 * Includes Internships, Awards, Activities, and References sections
 */

// Enhanced Internships Section
export const InternshipsSection = ({ data, onChange }) => {
  const handleInternshipChange = (index, field, value) => {
    const internships = [...(data.internships || [])];
    internships[index] = {
      ...internships[index],
      [field]: value
    };
    onChange({
      ...data,
      internships
    });
  };

  const handleResponsibilityChange = (intIndex, respIndex, value) => {
    const internships = [...(data.internships || [])];
    const responsibilities = [...(internships[intIndex].responsibilities || [])];
    responsibilities[respIndex] = value;
    internships[intIndex] = {
      ...internships[intIndex],
      responsibilities
    };
    onChange({
      ...data,
      internships
    });
  };

  const addResponsibility = (intIndex) => {
    const internships = [...(data.internships || [])];
    const responsibilities = [...(internships[intIndex].responsibilities || [])];
    responsibilities.push('');
    internships[intIndex] = {
      ...internships[intIndex],
      responsibilities
    };
    onChange({
      ...data,
      internships
    });
  };

  const removeResponsibility = (intIndex, respIndex) => {
    const internships = [...(data.internships || [])];
    const responsibilities = [...(internships[intIndex].responsibilities || [])];
    responsibilities.splice(respIndex, 1);
    internships[intIndex] = {
      ...internships[intIndex],
      responsibilities
    };
    onChange({
      ...data,
      internships
    });
  };

  const addInternship = () => {
    const internships = [...(data.internships || [])];
    internships.push({
      position: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      supervisor: '',
      responsibilities: [''],
      impact: ''
    });
    onChange({
      ...data,
      internships
    });
  };

  const removeInternship = (index) => {
    const internships = [...(data.internships || [])];
    internships.splice(index, 1);
    onChange({
      ...data,
      internships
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
      <h3 style={{ marginBottom: '1.5rem', color: '#111827' }}>Internships</h3>
      
      {(data.internships || []).map((internship, index) => (
        <div key={index} style={cardStyle}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem'
          }}>
            <h4 style={{ margin: 0, color: '#374151' }}>Internship #{index + 1}</h4>
            <button
              type="button"
              onClick={() => removeInternship(index)}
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
              <label style={labelStyle}>Position *</label>
              <input
                type="text"
                value={internship.position || ''}
                onChange={(e) => handleInternshipChange(index, 'position', e.target.value)}
                placeholder="Software Engineering Intern"
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Company *</label>
              <input
                type="text"
                value={internship.company || ''}
                onChange={(e) => handleInternshipChange(index, 'company', e.target.value)}
                placeholder="Tech Company Inc."
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Location</label>
              <input
                type="text"
                value={internship.location || ''}
                onChange={(e) => handleInternshipChange(index, 'location', e.target.value)}
                placeholder="San Francisco, CA"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Supervisor</label>
              <input
                type="text"
                value={internship.supervisor || ''}
                onChange={(e) => handleInternshipChange(index, 'supervisor', e.target.value)}
                placeholder="John Smith, Senior Engineer"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Start Date</label>
              <input
                type="month"
                value={internship.startDate || ''}
                onChange={(e) => handleInternshipChange(index, 'startDate', e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>End Date</label>
              <input
                type="month"
                value={internship.endDate || ''}
                onChange={(e) => handleInternshipChange(index, 'endDate', e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Impact & Achievements</label>
            <textarea
              value={internship.impact || ''}
              onChange={(e) => handleInternshipChange(index, 'impact', e.target.value)}
              placeholder="Quantify your impact: projects completed, skills gained, recognition received..."
              style={textareaStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Key Responsibilities</label>
            {(internship.responsibilities || []).map((resp, respIndex) => (
              <div key={respIndex} style={{
                display: 'flex',
                gap: '0.5rem',
                marginBottom: '0.5rem',
                alignItems: 'start'
              }}>
                <textarea
                  value={resp}
                  onChange={(e) => handleResponsibilityChange(index, respIndex, e.target.value)}
                  placeholder="Describe your key responsibilities and tasks..."
                  style={{
                    ...textareaStyle,
                    marginBottom: 0,
                    flex: 1,
                    minHeight: '60px'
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
        onClick={addInternship}
        style={addButtonStyle}
      >
        + Add Internship
      </button>
    </div>
  );
};

// Enhanced Awards Section
export const AwardsSection = ({ data, onChange }) => {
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
      description: '',
      level: '',
      significance: ''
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
      <h3 style={{ marginBottom: '1.5rem', color: '#111827' }}>Awards & Honors</h3>
      
      {(data.awards || []).map((award, index) => (
        <div key={index} style={cardStyle}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem'
          }}>
            <h4 style={{ margin: 0, color: '#374151' }}>Award #{index + 1}</h4>
            <button
              type="button"
              onClick={() => removeAward(index)}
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
              <label style={labelStyle}>Award Title *</label>
              <input
                type="text"
                value={award.title || ''}
                onChange={(e) => handleAwardChange(index, 'title', e.target.value)}
                placeholder="Dean's List, Best Project Award, etc."
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Issuing Organization *</label>
              <input
                type="text"
                value={award.issuer || ''}
                onChange={(e) => handleAwardChange(index, 'issuer', e.target.value)}
                placeholder="University, Company, Organization"
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Date Received</label>
              <input
                type="month"
                value={award.date || ''}
                onChange={(e) => handleAwardChange(index, 'date', e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Level/Category</label>
              <select
                value={award.level || ''}
                onChange={(e) => handleAwardChange(index, 'level', e.target.value)}
                style={selectStyle}
              >
                <option value="">Select level</option>
                <option value="international">International</option>
                <option value="national">National</option>
                <option value="regional">Regional</option>
                <option value="state">State</option>
                <option value="university">University</option>
                <option value="departmental">Departmental</option>
                <option value="local">Local</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Description</label>
            <textarea
              value={award.description || ''}
              onChange={(e) => handleAwardChange(index, 'description', e.target.value)}
              placeholder="Brief description of the award and why you received it..."
              style={textareaStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Significance & Impact</label>
            <textarea
              value={award.significance || ''}
              onChange={(e) => handleAwardChange(index, 'significance', e.target.value)}
              placeholder="What this award represents, selection criteria, competitive nature..."
              style={textareaStyle}
            />
          </div>
        </div>
      ))}
      
      <button
        type="button"
        onClick={addAward}
        style={addButtonStyle}
      >
        + Add Award
      </button>
    </div>
  );
};

// Enhanced Activities Section
export const ActivitiesSection = ({ data, onChange }) => {
  const handleActivityChange = (index, field, value) => {
    const activities = [...(data.activities || [])];
    activities[index] = {
      ...activities[index],
      [field]: value
    };
    onChange({
      ...data,
      activities
    });
  };

  const addActivity = () => {
    const activities = [...(data.activities || [])];
    activities.push({
      title: '',
      organization: '',
      role: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      achievements: '',
      type: ''
    });
    onChange({
      ...data,
      activities
    });
  };

  const removeActivity = (index) => {
    const activities = [...(data.activities || [])];
    activities.splice(index, 1);
    onChange({
      ...data,
      activities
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
      <h3 style={{ marginBottom: '1.5rem', color: '#111827' }}>Extracurricular Activities</h3>
      
      {(data.activities || []).map((activity, index) => (
        <div key={index} style={cardStyle}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem'
          }}>
            <h4 style={{ margin: 0, color: '#374151' }}>Activity #{index + 1}</h4>
            <button
              type="button"
              onClick={() => removeActivity(index)}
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
              <label style={labelStyle}>Activity Title *</label>
              <input
                type="text"
                value={activity.title || ''}
                onChange={(e) => handleActivityChange(index, 'title', e.target.value)}
                placeholder="Chess Club, Debate Team, etc."
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Organization</label>
              <input
                type="text"
                value={activity.organization || ''}
                onChange={(e) => handleActivityChange(index, 'organization', e.target.value)}
                placeholder="University, Community Center, etc."
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Your Role</label>
              <input
                type="text"
                value={activity.role || ''}
                onChange={(e) => handleActivityChange(index, 'role', e.target.value)}
                placeholder="President, Member, Volunteer, etc."
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Activity Type</label>
              <select
                value={activity.type || ''}
                onChange={(e) => handleActivityChange(index, 'type', e.target.value)}
                style={selectStyle}
              >
                <option value="">Select type</option>
                <option value="club">Club/Society</option>
                <option value="volunteer">Volunteer Work</option>
                <option value="sports">Sports</option>
                <option value="arts">Arts & Culture</option>
                <option value="leadership">Leadership</option>
                <option value="community">Community Service</option>
                <option value="competition">Competition</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Start Date</label>
              <input
                type="month"
                value={activity.startDate || ''}
                onChange={(e) => handleActivityChange(index, 'startDate', e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>End Date</label>
              <input
                type="month"
                value={activity.endDate || ''}
                onChange={(e) => handleActivityChange(index, 'endDate', e.target.value)}
                style={inputStyle}
                disabled={activity.current}
              />
              <label style={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem', color: '#6b7280' }}>
                <input
                  type="checkbox"
                  checked={activity.current || false}
                  onChange={(e) => {
                    handleActivityChange(index, 'current', e.target.checked);
                    if (e.target.checked) {
                      handleActivityChange(index, 'endDate', '');
                    }
                  }}
                  style={{ marginRight: '0.5rem' }}
                />
                Currently active
              </label>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Description</label>
            <textarea
              value={activity.description || ''}
              onChange={(e) => handleActivityChange(index, 'description', e.target.value)}
              placeholder="Describe the activity and your involvement..."
              style={textareaStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Achievements & Impact</label>
            <textarea
              value={activity.achievements || ''}
              onChange={(e) => handleActivityChange(index, 'achievements', e.target.value)}
              placeholder="Awards won, events organized, leadership demonstrated, impact made..."
              style={textareaStyle}
            />
          </div>
        </div>
      ))}
      
      <button
        type="button"
        onClick={addActivity}
        style={addButtonStyle}
      >
        + Add Activity
      </button>
    </div>
  );
};

// Enhanced References Section
export const ReferencesSection = ({ data, onChange }) => {
  const handleReferenceChange = (index, field, value) => {
    const references = [...(data.references || [])];
    references[index] = {
      ...references[index],
      [field]: value
    };
    onChange({
      ...data,
      references
    });
  };

  const addReference = () => {
    const references = [...(data.references || [])];
    references.push({
      name: '',
      title: '',
      company: '',
      email: '',
      phone: '',
      relationship: '',
      knownDuration: ''
    });
    onChange({
      ...data,
      references
    });
  };

  const removeReference = (index) => {
    const references = [...(data.references || [])];
    references.splice(index, 1);
    onChange({
      ...data,
      references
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
      <h3 style={{ marginBottom: '1.5rem', color: '#111827' }}>References</h3>
      <p style={{ 
        color: '#6b7280', 
        fontSize: '0.875rem', 
        marginBottom: '1.5rem',
        fontStyle: 'italic'
      }}>
        Note: It's recommended to add "References available upon request" to your resume instead of listing them directly.
      </p>
      
      {(data.references || []).map((reference, index) => (
        <div key={index} style={cardStyle}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem'
          }}>
            <h4 style={{ margin: 0, color: '#374151' }}>Reference #{index + 1}</h4>
            <button
              type="button"
              onClick={() => removeReference(index)}
              style={buttonStyle}
            >
              Remove
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1rem'
          }}>
            <div>
              <label style={labelStyle}>Full Name *</label>
              <input
                type="text"
                value={reference.name || ''}
                onChange={(e) => handleReferenceChange(index, 'name', e.target.value)}
                placeholder="Dr. John Smith"
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Job Title</label>
              <input
                type="text"
                value={reference.title || ''}
                onChange={(e) => handleReferenceChange(index, 'title', e.target.value)}
                placeholder="Professor, Manager, etc."
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Company/Organization</label>
              <input
                type="text"
                value={reference.company || ''}
                onChange={(e) => handleReferenceChange(index, 'company', e.target.value)}
                placeholder="University, Company Name"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Relationship</label>
              <select
                value={reference.relationship || ''}
                onChange={(e) => handleReferenceChange(index, 'relationship', e.target.value)}
                style={selectStyle}
              >
                <option value="">Select relationship</option>
                <option value="supervisor">Former Supervisor</option>
                <option value="professor">Professor</option>
                <option value="mentor">Mentor</option>
                <option value="colleague">Colleague</option>
                <option value="client">Client</option>
                <option value="academic">Academic Advisor</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                value={reference.email || ''}
                onChange={(e) => handleReferenceChange(index, 'email', e.target.value)}
                placeholder="john.smith@example.com"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Phone</label>
              <input
                type="tel"
                value={reference.phone || ''}
                onChange={(e) => handleReferenceChange(index, 'phone', e.target.value)}
                placeholder="+1 (555) 123-4567"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>How Long Have You Known Them?</label>
              <input
                type="text"
                value={reference.knownDuration || ''}
                onChange={(e) => handleReferenceChange(index, 'knownDuration', e.target.value)}
                placeholder="2 years, Since 2020, etc."
                style={inputStyle}
              />
            </div>
          </div>
        </div>
      ))}
      
      <button
        type="button"
        onClick={addReference}
        style={addButtonStyle}
      >
        + Add Reference
      </button>
    </div>
  );
};