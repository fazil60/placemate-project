import React from 'react';

export default function CreativeTemplate({ data, visualStyle = {} }){
  const {
    primaryColor = '#6366f1',
    secondaryColor = '#ec4899',
    accentColor = '#f59e0b',
    textColor = '#222',
    headerStyle = 'gradient',
    sectionStyle = 'card'
  } = visualStyle;

  const getHeaderStyles = () => {
    const baseStyles = {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      padding: '24px',
      borderRadius: '16px',
      marginBottom: '24px'
    };

    switch (headerStyle) {
      case 'gradient':
        return {
          ...baseStyles,
          background: `linear-gradient(135deg, ${primaryColor}15, ${secondaryColor}15)`,
          border: `2px solid ${primaryColor}30`
        };
      case 'solid':
        return {
          ...baseStyles,
          background: primaryColor,
          color: '#fff'
        };
      case 'minimal':
        return {
          ...baseStyles,
          background: 'transparent',
          borderBottom: `3px solid ${primaryColor}`
        };
      default:
        return baseStyles;
    }
  };

  const getSectionStyles = (color) => {
    const baseStyles = {
      marginBottom: '24px',
      padding: sectionStyle === 'card' ? '20px' : '12px 0',
      borderRadius: sectionStyle === 'card' ? '12px' : '0'
    };

    switch (sectionStyle) {
      case 'card':
        return {
          ...baseStyles,
          background: `${color}08`,
          border: `1px solid ${color}20`,
          boxShadow: `0 2px 8px ${color}15`
        };
      case 'bordered':
        return {
          ...baseStyles,
          borderLeft: `4px solid ${color}`,
          paddingLeft: '16px'
        };
      case 'highlight':
        return {
          ...baseStyles,
          background: `linear-gradient(90deg, ${color}10, transparent)`
        };
      default:
        return baseStyles;
    }
  };

  return (
    <div style={{
      fontFamily: '"Helvetica Neue", sans-serif', 
      padding: 28, 
      background: '#ffffff', 
      color: textColor,
      minHeight: '100vh'
    }}>
      {/* Enhanced Header */}
      <div style={getHeaderStyles()}>
        <div>
          <h1 style={{
            margin: 0,
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: 1,
            background: headerStyle === 'gradient' ? 
              `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` : 'inherit',
            WebkitBackgroundClip: headerStyle === 'gradient' ? 'text' : 'inherit',
            WebkitTextFillColor: headerStyle === 'gradient' ? 'transparent' : 'inherit',
            color: headerStyle === 'solid' ? '#fff' : textColor
          }}>
            {data.personalInfo.name || 'Your Name'}
          </h1>
          <div style={{
            fontSize: 14,
            marginTop: 8,
            color: headerStyle === 'solid' ? '#fff' : '#666',
            fontWeight: 500
          }}>
            {[data.personalInfo.email, data.personalInfo.phone, data.personalInfo.linkedin]
              .filter(Boolean).join(' • ')}
          </div>
        </div>
        <div style={{
          textAlign: 'right', 
          fontSize: 12,
          color: headerStyle === 'solid' ? '#fff' : '#666'
        }}>
          {data.personalInfo.github && (
            <div style={{marginBottom: 4}}>
              <strong>GitHub:</strong> {data.personalInfo.github}
            </div>
          )}
          {data.personalInfo.portfolio && (
            <div>
              <strong>Portfolio:</strong> {data.personalInfo.portfolio}
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Summary */}
      {data.summary && (
        <div style={{
          ...getSectionStyles(primaryColor),
          background: `linear-gradient(135deg, ${primaryColor}10, ${accentColor}10)`,
          borderRadius: '16px',
          marginBottom: '32px'
        }}>
          <h3 style={{
            margin: '0 0 12px',
            fontSize: 18,
            color: primaryColor,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: 1
          }}>
            Profile Summary
          </h3>
          <p style={{
            margin: 0,
            lineHeight: 1.6,
            fontSize: 14,
            color: textColor
          }}>
            {data.summary}
          </p>
        </div>
      )}

      <FlexTwo style={{marginTop: 24}}>
        {/* Left Column */}
        <div>
          <Section 
            title="Professional Experience" 
            color={primaryColor}
            style={getSectionStyles(primaryColor)}
          >
            {data.experience.map((e, i) => (
              <div key={i} style={{
                marginBottom: 20,
                padding: '16px',
                background: `${primaryColor}05`,
                borderRadius: '12px',
                border: `1px solid ${primaryColor}15`
              }}>
                <div style={{
                  fontWeight: 700,
                  fontSize: 16,
                  color: primaryColor,
                  marginBottom: 4
                }}>
                  {e.position}
                </div>
                <div style={{
                  fontSize: 14,
                  color: '#666',
                  fontWeight: 500,
                  marginBottom: 8
                }}>
                  {e.company} {e.location && `• ${e.location}`}
                </div>
                <div style={{
                  fontSize: 12,
                  color: '#888',
                  marginBottom: 12
                }}>
                  {e.startDate} - {e.current ? 'Present' : e.endDate}
                </div>
                <ul style={{
                  margin: 0,
                  paddingLeft: 18,
                  listStyle: 'none'
                }}>
                  {(e.bullets || []).filter(Boolean).map((b, j) => (
                    <li key={j} style={{
                      marginBottom: 6,
                      position: 'relative',
                      fontSize: 13,
                      lineHeight: 1.5
                    }}>
                      <span style={{
                        position: 'absolute',
                        left: -12,
                        color: primaryColor,
                        fontWeight: 'bold'
                      }}>
                        •
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>

          <Section 
            title="Notable Projects" 
            color={secondaryColor}
            style={getSectionStyles(secondaryColor)}
          >
            {data.projects.map((p, i) => (
              <div key={i} style={{
                marginBottom: 16,
                padding: '14px',
                background: `${secondaryColor}05`,
                borderRadius: '10px',
                border: `1px solid ${secondaryColor}15`
              }}>
                <div style={{
                  fontWeight: 600,
                  fontSize: 15,
                  color: secondaryColor,
                  marginBottom: 6
                }}>
                  {p.name}
                </div>
                <div style={{
                  fontSize: 13,
                  lineHeight: 1.5,
                  marginBottom: 8
                }}>
                  {p.description}
                </div>
                {p.technologies && p.technologies.length > 0 && (
                  <div style={{marginTop: 8}}>
                    {p.technologies.map((tech, idx) => (
                      <span key={idx} style={{
                        display: 'inline-block',
                        background: secondaryColor,
                        color: '#fff',
                        padding: '3px 8px',
                        borderRadius: '12px',
                        fontSize: 10,
                        marginRight: '6px',
                        marginBottom: '4px'
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                {(p.link || p.github) && (
                  <div style={{
                    marginTop: 8,
                    fontSize: 11,
                    color: '#666'
                  }}>
                    {p.link && <span>🔗 {p.link}</span>}
                    {p.github && <span style={{marginLeft: 12}}>⚡ {p.github}</span>}
                  </div>
                )}
              </div>
            ))}
          </Section>
        </div>

        {/* Right Column */}
        <div>
          <Section 
            title="Technical Skills" 
            color={accentColor}
            style={getSectionStyles(accentColor)}
          >
            <div style={{marginBottom: 16}}>
              {data.skills.technical.map((s, i) => (
                <Tag key={i} color={accentColor}>{s}</Tag>
              ))}
            </div>
            {data.skills.soft && data.skills.soft.length > 0 && (
              <>
                <h4 style={{
                  margin: '16px 0 8px',
                  fontSize: 14,
                  color: accentColor,
                  fontWeight: 600
                }}>
                  Soft Skills
                </h4>
                {data.skills.soft.map((s, i) => (
                  <Tag key={i} color="#6b7280" style={{opacity: 0.8}}>{s}</Tag>
                ))}
              </>
            )}
          </Section>

          <Section 
            title="Education" 
            color="#10b981"
            style={getSectionStyles('#10b981')}
          >
            {data.education.map((ed, i) => (
              <div key={i} style={{
                marginBottom: 14,
                padding: '12px',
                background: '#10b98105',
                borderRadius: '8px'
              }}>
                <div style={{
                  fontWeight: 600,
                  fontSize: 14,
                  color: '#10b981'
                }}>
                  {ed.degree}
                </div>
                <div style={{fontSize: 12, color: '#666'}}>
                  {ed.institution}
                </div>
                {ed.gpa && (
                  <div style={{fontSize: 11, color: '#888', marginTop: 4}}>
                    GPA: {ed.gpa}
                  </div>
                )}
              </div>
            ))}
          </Section>

          {/* Additional Sections */}
          {data.certifications && data.certifications.length > 0 && (
            <Section 
              title="Certifications" 
              color="#8b5cf6"
              style={getSectionStyles('#8b5cf6')}
            >
              {data.certifications.map((cert, i) => (
                <div key={i} style={{
                  fontSize: 12,
                  marginBottom: 8,
                  padding: '8px',
                  background: '#8b5cf605',
                  borderRadius: '6px'
                }}>
                  {cert}
                </div>
              ))}
            </Section>
          )}

          {data.languages && data.languages.length > 0 && (
            <Section 
              title="Languages" 
              color="#ef4444"
              style={getSectionStyles('#ef4444')}
            >
              {data.languages.map((lang, i) => (
                <Tag key={i} color="#ef4444" style={{margin: '2px'}}>{lang}</Tag>
              ))}
            </Section>
          )}
        </div>
      </FlexTwo>
    </div>
  );
}

function Section({ title, children, color, style }) {
  return (
    <section style={style}>
      <h3 style={{
        margin: '0 0 16px',
        fontSize: 16,
        letterSpacing: 0.5,
        color,
        fontWeight: 700,
        textTransform: 'uppercase',
        borderBottom: `2px solid ${color}30`,
        paddingBottom: '8px'
      }}>
        {title}
      </h3>
      {children}
    </section>
  );
}

function Tag({ children, color = '#312e81', style = {} }) {
  return (
    <span style={{
      display: 'inline-block',
      background: color,
      color: '#fff',
      padding: '5px 12px',
      borderRadius: 16,
      fontSize: 11,
      fontWeight: 500,
      margin: '2px 4px 4px 0',
      boxShadow: `0 2px 4px ${color}30`,
      ...style
    }}>
      {children}
    </span>
  );
}

function FlexTwo({ children, style }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 320px',
      gap: 32,
      ...style
    }}>
      {children}
    </div>
  );
}
