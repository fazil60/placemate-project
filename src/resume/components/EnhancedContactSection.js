import React, { useState } from 'react';

const EnhancedContactSection = ({ data, onChange }) => {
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

  const inputStyle = (fieldName) => ({
    width: '100%',
    padding: '14px 16px',
    border: `2px solid ${focusedField === fieldName ? '#3b82f6' : '#e5e7eb'}`,
    borderRadius: '12px',
    fontSize: '16px',
    fontFamily: 'Inter, sans-serif',
    backgroundColor: '#ffffff',
    transition: 'all 0.3s ease',
    outline: 'none',
    boxShadow: focusedField === fieldName ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : '0 1px 3px rgba(0, 0, 0, 0.1)',
    marginBottom: '1rem'
  });

  const cardStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '32px',
    marginBottom: '24px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    border: '1px solid #f3f4f6'
  };

  return (
    <div style={cardStyle}>
      <h3 style={{
        fontSize: '24px',
        fontWeight: '800',
        color: '#111827',
        marginBottom: '24px',
        fontFamily: 'Inter, sans-serif',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <span style={{ fontSize: '28px' }}>👤</span>
        Contact Information
      </h3>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        <div>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#374151'
          }}>
            <span>📝</span>
            Full Name *
          </label>
          <input
            type="text"
            placeholder="John Doe"
            value={data.personalInfo?.fullName || ''}
            onChange={(e) => handleChange('fullName', e.target.value)}
            onFocus={() => setFocusedField('fullName')}
            onBlur={() => setFocusedField(null)}
            style={inputStyle('fullName')}
          />
        </div>

        <div>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#374151'
          }}>
            <span>📧</span>
            Email Address *
          </label>
          <input
            type="email"
            placeholder="john.doe@email.com"
            value={data.personalInfo?.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            style={inputStyle('email')}
          />
        </div>

        <div>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#374151'
          }}>
            <span>📱</span>
            Phone Number *
          </label>
          <input
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={data.personalInfo?.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
            onFocus={() => setFocusedField('phone')}
            onBlur={() => setFocusedField(null)}
            style={inputStyle('phone')}
          />
        </div>

        <div>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#374151'
          }}>
            <span>🏠</span>
            Address
          </label>
          <input
            type="text"
            placeholder="123 Main St, City, State 12345"
            value={data.personalInfo?.address || ''}
            onChange={(e) => handleChange('address', e.target.value)}
            onFocus={() => setFocusedField('address')}
            onBlur={() => setFocusedField(null)}
            style={inputStyle('address')}
          />
        </div>

        <div>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#374151'
          }}>
            <span>💼</span>
            LinkedIn Profile
          </label>
          <input
            type="url"
            placeholder="https://linkedin.com/in/johndoe"
            value={data.personalInfo?.linkedin || ''}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            onFocus={() => setFocusedField('linkedin')}
            onBlur={() => setFocusedField(null)}
            style={inputStyle('linkedin')}
          />
        </div>

        <div>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#374151'
          }}>
            <span>🌐</span>
            Portfolio/Website
          </label>
          <input
            type="url"
            placeholder="https://johndoe.com"
            value={data.personalInfo?.website || ''}
            onChange={(e) => handleChange('website', e.target.value)}
            onFocus={() => setFocusedField('website')}
            onBlur={() => setFocusedField(null)}
            style={inputStyle('website')}
          />
        </div>
      </div>
    </div>
  );
};

export default EnhancedContactSection;