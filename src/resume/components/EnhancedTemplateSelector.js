import React, { useState } from 'react';

const EnhancedTemplateSelector = ({ selectedTemplate, onTemplateSelect }) => {
  const [hoveredTemplate, setHoveredTemplate] = useState(null);

  const templates = [
    {
      id: 'modern',
      name: 'Modern Professional',
      description: 'Clean, modern design perfect for tech roles',
      features: ['ATS-Friendly', 'Modern Typography', 'Clean Layout'],
      category: 'Professional',
      preview: '📄'
    },
    {
      id: 'classic',
      name: 'Classic Traditional',
      description: 'Traditional format for conservative industries',
      features: ['Traditional Layout', 'Professional', 'Timeless'],
      category: 'Traditional',
      preview: '📋'
    },
    {
      id: 'creative',
      name: 'Creative Design',
      description: 'Eye-catching design for creative professionals',
      features: ['Creative Layout', 'Visual Appeal', 'Unique Design'],
      category: 'Creative',
      preview: '🎨'
    },
    {
      id: 'minimal',
      name: 'Minimal Clean',
      description: 'Minimalist approach with maximum impact',
      features: ['Minimalist', 'Clean Lines', 'Focus on Content'],
      category: 'Modern',
      preview: '✨'
    },
    {
      id: 'executive',
      name: 'Executive Premium',
      description: 'Premium design for senior-level positions',
      features: ['Executive Level', 'Premium Look', 'Leadership Focus'],
      category: 'Executive',
      preview: '👔'
    },
    {
      id: 'tech',
      name: 'Tech Focused',
      description: 'Optimized for technology professionals',
      features: ['Tech Industry', 'Skills Focused', 'ATS Optimized'],
      category: 'Technology',
      preview: '💻'
    }
  ];

  const categoryColors = {
    'Professional': '#3b82f6',
    'Traditional': '#6b7280',
    'Creative': '#f59e0b',
    'Modern': '#10b981',
    'Executive': '#8b5cf6',
    'Technology': '#ef4444'
  };

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '32px',
      marginBottom: '24px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      border: '1px solid #f3f4f6'
    }}>
      <h3 style={{
        fontSize: '24px',
        fontWeight: '800',
        color: '#111827',
        marginBottom: '8px',
        fontFamily: 'Inter, sans-serif',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <span style={{ fontSize: '28px' }}>🎯</span>
        Choose Your Template
      </h3>
      
      <p style={{
        fontSize: '16px',
        color: '#6b7280',
        marginBottom: '32px',
        lineHeight: '1.6'
      }}>
        Select a professionally designed template that matches your industry and personal style.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '20px'
      }}>
        {templates.map((template) => (
          <div
            key={template.id}
            onClick={() => onTemplateSelect(template.id)}
            onMouseEnter={() => setHoveredTemplate(template.id)}
            onMouseLeave={() => setHoveredTemplate(null)}
            style={{
              border: `2px solid ${selectedTemplate === template.id ? '#3b82f6' : '#e5e7eb'}`,
              borderRadius: '12px',
              padding: '20px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backgroundColor: selectedTemplate === template.id ? '#f0f9ff' : '#ffffff',
              transform: hoveredTemplate === template.id ? 'translateY(-2px)' : 'translateY(0)',
              boxShadow: hoveredTemplate === template.id 
                ? '0 8px 25px -8px rgba(0, 0, 0, 0.15)' 
                : selectedTemplate === template.id 
                  ? '0 4px 12px -4px rgba(59, 130, 246, 0.15)'
                  : '0 2px 4px -2px rgba(0, 0, 0, 0.05)'
            }}
          >
            {/* Template Preview */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '80px',
              backgroundColor: '#f8fafc',
              borderRadius: '8px',
              marginBottom: '16px',
              fontSize: '32px'
            }}>
              {template.preview}
            </div>

            {/* Template Info */}
            <div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '8px'
              }}>
                <h4 style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  color: '#111827',
                  margin: 0,
                  fontFamily: 'Inter, sans-serif'
                }}>
                  {template.name}
                </h4>
                <span style={{
                  fontSize: '11px',
                  fontWeight: '600',
                  color: categoryColors[template.category],
                  backgroundColor: `${categoryColors[template.category]}15`,
                  padding: '4px 8px',
                  borderRadius: '12px',
                  border: `1px solid ${categoryColors[template.category]}30`
                }}>
                  {template.category}
                </span>
              </div>

              <p style={{
                fontSize: '14px',
                color: '#6b7280',
                marginBottom: '12px',
                lineHeight: '1.4',
                margin: '0 0 12px 0'
              }}>
                {template.description}
              </p>

              {/* Features */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
                marginBottom: '16px'
              }}>
                {template.features.map((feature, index) => (
                  <span
                    key={index}
                    style={{
                      fontSize: '11px',
                      fontWeight: '500',
                      color: '#374151',
                      backgroundColor: '#f3f4f6',
                      padding: '4px 8px',
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Selection Status */}
              {selectedTemplate === template.id && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#3b82f6',
                  fontSize: '14px',
                  fontWeight: '600'
                }}>
                  <span>✓</span>
                  Selected Template
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Template Recommendations */}
      <div style={{
        marginTop: '32px',
        padding: '20px',
        backgroundColor: '#f0f9ff',
        borderRadius: '12px',
        border: '1px solid #bfdbfe'
      }}>
        <h4 style={{
          fontSize: '16px',
          fontWeight: '700',
          color: '#1e40af',
          marginBottom: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span>💡</span>
          Template Recommendations
        </h4>
        <ul style={{
          fontSize: '14px',
          color: '#1e40af',
          margin: 0,
          paddingLeft: '20px',
          lineHeight: '1.6'
        }}>
          <li><strong>Tech/IT Professionals:</strong> Choose Modern Professional or Tech Focused</li>
          <li><strong>Finance/Banking:</strong> Classic Traditional or Executive Premium</li>
          <li><strong>Creative Industries:</strong> Creative Design or Minimal Clean</li>
          <li><strong>Senior Management:</strong> Executive Premium or Modern Professional</li>
        </ul>
      </div>
    </div>
  );
};

export default EnhancedTemplateSelector;