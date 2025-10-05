import React from 'react';

export default function MinimalTemplate({ data, visualStyle = {} }){
  const {
    primaryColor = '#1f2937',
    secondaryColor = '#6b7280',
    accentColor = '#374151',
    textColor = '#111827',
    headerStyle = 'centered',
    sectionStyle = 'clean'
  } = visualStyle;

  const getHeaderStyles = () => {
    const baseStyles = {
      marginBottom: '24px'
    };

    switch (headerStyle) {
      case 'centered':
        return {
          ...baseStyles,
          textAlign: 'center',
          borderBottom: `1px solid ${primaryColor}30`,
          paddingBottom: '16px'
        };
      case 'left':
        return {
          ...baseStyles,
          textAlign: 'left'
        };
      case 'boxed':
        return {
          ...baseStyles,
          textAlign: 'center',
          border: `2px solid ${primaryColor}`,
          padding: '20px',
          borderRadius: '8px'
        };
      default:
        return baseStyles;
    }
  };

  const getSectionTitleStyles = () => {
    switch (sectionStyle) {
      case 'underlined':
        return {
          margin: '0 0 12px',
          fontSize: 16,
          fontWeight: 600,
          color: primaryColor,
          borderBottom: `2px solid ${primaryColor}`,
          paddingBottom: '4px',
          textTransform: 'uppercase',
          letterSpacing: '1px'
        };
      case 'clean':
        return {
          margin: '0 0 12px',
          fontSize: 15,
          fontWeight: 600,
          color: primaryColor
        };
      case 'boxed':
        return {
          margin: '0 0 12px',
          fontSize: 14,
          fontWeight: 600,
          color: '#fff',
          background: primaryColor,
          padding: '6px 12px',
          borderRadius: '4px',
          display: 'inline-block'
        };
      default:
        return {
          margin: '0 0 12px',
          fontSize: 14,
          fontWeight: 600,
          color: primaryColor
        };
    }
  };

  return (
    <div style={{
      fontFamily: 'Georgia, serif', 
      fontSize: 13, 
      lineHeight: 1.5, 
      padding: 32,
      color: textColor,
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      {/* Enhanced Header */}
      <div style={getHeaderStyles()}>
        <h1 style={{
          margin: 0,
          fontSize: 32,
          fontWeight: 400,
          color: primaryColor,
          letterSpacing: '2px'
        }}>
          {data.personalInfo.name || 'Your Name'}
        </h1>
        <div style={{
          fontSize: 12, 
          color: secondaryColor,
          marginTop: '8px',
          fontWeight: 400
        }}>
          {[data.personalInfo.email, data.personalInfo.phone, data.personalInfo.linkedin]
            .filter(Boolean).join(' • ')}
        </div>
        {(data.personalInfo.github || data.personalInfo.portfolio) && (
          <div style={{
            fontSize: 11,
            color: accentColor,
            marginTop: '6px'
          }}>
            {[data.personalInfo.github, data.personalInfo.portfolio]
              .filter(Boolean).join(' • ')}
          </div>
        )}
      </div>

      {/* Enhanced Summary */}
      {data.summary && (
        <div style={{
          marginTop: 20,
          padding: sectionStyle === 'boxed' ? '16px' : '12px 0',
          background: sectionStyle === 'boxed' ? `${primaryColor}05` : 'transparent',
          borderRadius: sectionStyle === 'boxed' ? '6px' : '0',
          borderLeft: sectionStyle === 'clean' ? `3px solid ${primaryColor}` : 'none',
          paddingLeft: sectionStyle === 'clean' ? '16px' : (sectionStyle === 'boxed' ? '16px' : '0')
        }}>
          <h3 style={getSectionTitleStyles()}>Summary</h3>
          <p style={{
            margin: 0,
            fontSize: 13,
            lineHeight: 1.6,
            color: textColor
          }}>
            {data.summary}
          </p>
        </div>
      )}

      {/* Experience Section */}
      {data.experience.length > 0 && (
        <Section title="Professional Experience" titleStyles={getSectionTitleStyles()}>
          {data.experience.map((e, i) => (
            <div key={i} style={{
              marginBottom: 18,
              paddingBottom: 12,
              borderBottom: i < data.experience.length - 1 ? `1px solid ${primaryColor}20` : 'none'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 6
              }}>
                <div>
                  <div style={{
                    fontWeight: 600,
                    fontSize: 14,
                    color: primaryColor
                  }}>
                    {e.position}
                  </div>
                  <div style={{
                    fontSize: 12,
                    color: secondaryColor,
                    fontStyle: 'italic'
                  }}>
                    {e.company} {e.location && `• ${e.location}`}
                  </div>
                </div>
                <div style={{
                  fontSize: 11,
                  color: accentColor,
                  textAlign: 'right',
                  minWidth: '120px'
                }}>
                  {e.startDate} - {e.current ? 'Present' : e.endDate}
                </div>
              </div>
              {e.bullets && e.bullets.length > 0 && (
                <ul style={{
                  margin: '8px 0 0 0',
                  paddingLeft: 18,
                  listStyle: 'none'
                }}>
                  {e.bullets.filter(Boolean).map((bullet, j) => (
                    <li key={j} style={{
                      marginBottom: 4,
                      fontSize: 12,
                      lineHeight: 1.4,
                      position: 'relative'
                    }}>
                      <span style={{
                        position: 'absolute',
                        left: -12,
                        color: primaryColor
                      }}>
                        –
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* Projects Section */}
      {data.projects.length > 0 && (
        <Section title="Notable Projects" titleStyles={getSectionTitleStyles()}>
          {data.projects.map((p, i) => (
            <div key={i} style={{
              marginBottom: 14,
              paddingBottom: 10,
              borderBottom: i < data.projects.length - 1 ? `1px solid ${primaryColor}15` : 'none'
            }}>
              <div style={{
                fontWeight: 600,
                fontSize: 13,
                color: primaryColor,
                marginBottom: 4
              }}>
                {p.name}
              </div>
              <div style={{
                fontSize: 12,
                lineHeight: 1.4,
                marginBottom: 6,
                color: textColor
              }}>
                {p.description}
              </div>
              {p.technologies && p.technologies.length > 0 && (
                <div style={{
                  fontSize: 11,
                  color: secondaryColor,
                  fontStyle: 'italic'
                }}>
                  Technologies: {p.technologies.join(', ')}
                </div>
              )}
              {(p.link || p.github) && (
                <div style={{
                  fontSize: 10,
                  color: accentColor,
                  marginTop: 4
                }}>
                  {p.link && <span>{p.link}</span>}
                  {p.github && <span style={{marginLeft: p.link ? ' • ' : ''}}>{p.github}</span>}
                </div>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* Education Section */}
      {data.education.length > 0 && (
        <Section title="Education" titleStyles={getSectionTitleStyles()}>
          {data.education.map((ed, i) => (
            <div key={i} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 10,
              paddingBottom: 8,
              borderBottom: i < data.education.length - 1 ? `1px solid ${primaryColor}15` : 'none'
            }}>
              <div>
                <div style={{
                  fontWeight: 600,
                  fontSize: 13,
                  color: primaryColor
                }}>
                  {ed.degree} {ed.field && `in ${ed.field}`}
                </div>
                <div style={{
                  fontSize: 12,
                  color: secondaryColor,
                  fontStyle: 'italic'
                }}>
                  {ed.institution}
                </div>
                {ed.honors && (
                  <div style={{
                    fontSize: 11,
                    color: accentColor,
                    marginTop: 2
                  }}>
                    {ed.honors}
                  </div>
                )}
              </div>
              <div style={{
                textAlign: 'right',
                fontSize: 11,
                color: accentColor
              }}>
                {ed.startDate} - {ed.current ? 'Present' : ed.endDate}
                {ed.gpa && <div style={{marginTop: 2}}>GPA: {ed.gpa}</div>}
              </div>
            </div>
          ))}
        </Section>
      )}

      {/* Skills Section */}
      {(data.skills.technical.length > 0 || (data.skills.soft && data.skills.soft.length > 0)) && (
        <Section title="Core Competencies" titleStyles={getSectionTitleStyles()}>
          {data.skills.technical.length > 0 && (
            <div style={{marginBottom: 10}}>
              <div style={{
                fontSize: 12,
                fontWeight: 600,
                color: secondaryColor,
                marginBottom: 4
              }}>
                Technical Skills:
              </div>
              <div style={{
                fontSize: 12,
                lineHeight: 1.4,
                color: textColor
              }}>
                {data.skills.technical.join(' • ')}
              </div>
            </div>
          )}
          {data.skills.soft && data.skills.soft.length > 0 && (
            <div>
              <div style={{
                fontSize: 12,
                fontWeight: 600,
                color: secondaryColor,
                marginBottom: 4
              }}>
                Core Strengths:
              </div>
              <div style={{
                fontSize: 12,
                lineHeight: 1.4,
                color: textColor
              }}>
                {data.skills.soft.join(' • ')}
              </div>
            </div>
          )}
        </Section>
      )}

      {/* Additional Sections */}
      {data.certifications && data.certifications.length > 0 && (
        <Section title="Certifications" titleStyles={getSectionTitleStyles()}>
          <div style={{fontSize: 12, lineHeight: 1.5}}>
            {data.certifications.map((cert, i) => (
              <div key={i} style={{marginBottom: 4}}>
                • {cert}
              </div>
            ))}
          </div>
        </Section>
      )}

      {data.languages && data.languages.length > 0 && (
        <Section title="Languages" titleStyles={getSectionTitleStyles()}>
          <div style={{fontSize: 12}}>
            {data.languages.join(' • ')}
          </div>
        </Section>
      )}

      {data.awards && data.awards.length > 0 && (
        <Section title="Recognition" titleStyles={getSectionTitleStyles()}>
          <div style={{fontSize: 12, lineHeight: 1.4}}>
            {data.awards.map((award, i) => (
              <div key={i} style={{marginBottom: 4}}>
                • {award}
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

function Section({ title, children, titleStyles }) {
  return (
    <section style={{marginTop: 24}}>
      <h3 style={titleStyles}>{title}</h3>
      {children}
    </section>
  );
}
