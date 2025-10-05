import React from 'react';

export default function ExecutiveTemplate({ data, visualStyle = {} }){
  const {
    primaryColor = '#1e293b',
    secondaryColor = '#475569',
    accentColor = '#0f172a',
    textColor = '#374151',
    headerStyle = 'executive',
    sectionStyle = 'professional'
  } = visualStyle;

  const getHeaderStyles = () => {
    switch (headerStyle) {
      case 'executive':
        return {
          borderBottom: `4px solid ${primaryColor}`,
          paddingBottom: '16px',
          marginBottom: '24px',
          background: `linear-gradient(135deg, ${primaryColor}05, transparent)`
        };
      case 'bold':
        return {
          background: primaryColor,
          color: '#fff',
          padding: '24px',
          marginBottom: '24px',
          borderRadius: '8px'
        };
      case 'minimal':
        return {
          borderBottom: `2px solid ${primaryColor}30`,
          paddingBottom: '12px',
          marginBottom: '20px'
        };
      default:
        return {
          borderBottom: `3px solid ${primaryColor}`,
          paddingBottom: '12px',
          marginBottom: '20px'
        };
    }
  };

  const getSectionTitleStyles = (color = primaryColor) => {
    const baseStyles = {
      margin: '0 0 12px',
      fontSize: 18,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      fontWeight: 700
    };

    switch (sectionStyle) {
      case 'professional':
        return {
          ...baseStyles,
          color,
          borderBottom: `2px solid ${color}`,
          paddingBottom: '6px',
          display: 'inline-block'
        };
      case 'boxed':
        return {
          ...baseStyles,
          color: '#fff',
          background: color,
          padding: '8px 16px',
          borderRadius: '4px',
          display: 'inline-block'
        };
      case 'gradient':
        return {
          ...baseStyles,
          background: `linear-gradient(135deg, ${color}, ${secondaryColor})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          borderBottom: `3px solid ${color}30`,
          paddingBottom: '4px'
        };
      default:
        return {
          ...baseStyles,
          color
        };
    }
  };

  const headerStyles = getHeaderStyles();
  const isHeaderBold = headerStyle === 'bold';

  return (
    <div style={{
      fontFamily: '"Times New Roman", serif', 
      padding: 40, 
      lineHeight: 1.4,
      color: textColor,
      maxWidth: '900px',
      margin: '0 auto'
    }}>
      {/* Enhanced Executive Header */}
      <header style={headerStyles}>
        <h1 style={{
          margin: 0,
          fontSize: 36,
          letterSpacing: '2px',
          fontWeight: 400,
          color: isHeaderBold ? '#fff' : primaryColor,
          textTransform: 'uppercase'
        }}>
          {data.personalInfo.name || 'Your Name'}
        </h1>
        <div style={{
          fontSize: 14, 
          color: isHeaderBold ? '#fff' : secondaryColor, 
          marginTop: 8,
          fontWeight: 500
        }}>
          {[data.personalInfo.email, data.personalInfo.phone, data.personalInfo.linkedin]
            .filter(Boolean).join(' • ')}
        </div>
        {(data.personalInfo.github || data.personalInfo.portfolio) && (
          <div style={{
            fontSize: 12,
            color: isHeaderBold ? '#fff' : accentColor,
            marginTop: 6
          }}>
            {[data.personalInfo.github, data.personalInfo.portfolio]
              .filter(Boolean).join(' • ')}
          </div>
        )}
      </header>

      {/* Executive Summary */}
      {data.summary && (
        <section style={{marginBottom: 28}}>
          <h2 style={getSectionTitleStyles(primaryColor)}>Executive Summary</h2>
          <div style={{
            padding: '16px 0',
            borderLeft: `4px solid ${primaryColor}`,
            paddingLeft: '20px',
            background: `${primaryColor}03`,
            borderRadius: '0 8px 8px 0'
          }}>
            <p style={{
              margin: 0,
              fontSize: 15,
              lineHeight: 1.6,
              fontStyle: 'italic',
              color: textColor
            }}>
              {data.summary}
            </p>
          </div>
        </section>
      )}

      {/* Leadership Experience */}
      {data.experience.length > 0 && (
        <section style={{marginBottom: 28}}>
          <h2 style={getSectionTitleStyles(primaryColor)}>Leadership Experience</h2>
          {data.experience.map((e, i) => (
            <div key={i} style={{
              marginBottom: 20,
              padding: '20px',
              border: `1px solid ${primaryColor}20`,
              borderRadius: '8px',
              background: `${primaryColor}02`
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 12,
                borderBottom: `1px solid ${primaryColor}15`,
                paddingBottom: '8px'
              }}>
                <div>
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
                    color: secondaryColor,
                    fontWeight: 600
                  }}>
                    {e.company} {e.location && `• ${e.location}`}
                  </div>
                </div>
                <div style={{
                  fontSize: 12,
                  color: accentColor,
                  textAlign: 'right',
                  fontWeight: 500
                }}>
                  {e.startDate} - {e.current ? 'Present' : e.endDate}
                </div>
              </div>
              {e.bullets && e.bullets.length > 0 && (
                <ul style={{
                  margin: 0,
                  paddingLeft: 20,
                  listStyle: 'none'
                }}>
                  {e.bullets.filter(Boolean).slice(0, 6).map((bullet, j) => (
                    <li key={j} style={{
                      marginBottom: 8,
                      fontSize: 13,
                      lineHeight: 1.5,
                      position: 'relative'
                    }}>
                      <span style={{
                        position: 'absolute',
                        left: -16,
                        color: primaryColor,
                        fontWeight: 'bold'
                      }}>
                        ▸
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Strategic Projects */}
      {data.projects.length > 0 && (
        <section style={{marginBottom: 28}}>
          <h2 style={getSectionTitleStyles('#0f766e')}>Strategic Initiatives</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '16px'
          }}>
            {data.projects.map((p, i) => (
              <div key={i} style={{
                padding: '16px',
                border: `1px solid #0f766e20`,
                borderRadius: '8px',
                background: '#0f766e05'
              }}>
                <div style={{
                  fontWeight: 600,
                  fontSize: 14,
                  color: '#0f766e',
                  marginBottom: 8
                }}>
                  {p.name}
                </div>
                <div style={{
                  fontSize: 12,
                  lineHeight: 1.4,
                  marginBottom: 8,
                  color: textColor
                }}>
                  {p.description}
                </div>
                {p.technologies && p.technologies.length > 0 && (
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '4px',
                    marginTop: 8
                  }}>
                    {p.technologies.slice(0, 4).map((tech, idx) => (
                      <span key={idx} style={{
                        background: '#0f766e',
                        color: '#fff',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: 10,
                        fontWeight: 500
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Credentials */}
      {data.education.length > 0 && (
        <section style={{marginBottom: 28}}>
          <h2 style={getSectionTitleStyles('#dc2626')}>Education & Credentials</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '12px'
          }}>
            {data.education.map((ed, i) => (
              <div key={i} style={{
                padding: '14px',
                border: `1px solid #dc262620`,
                borderRadius: '6px',
                background: '#dc262605'
              }}>
                <div style={{
                  fontWeight: 600,
                  fontSize: 13,
                  color: '#dc2626',
                  marginBottom: 4
                }}>
                  {ed.degree} {ed.field && `in ${ed.field}`}
                </div>
                <div style={{
                  fontSize: 12,
                  color: secondaryColor,
                  marginBottom: 4
                }}>
                  {ed.institution}
                </div>
                <div style={{
                  fontSize: 11,
                  color: accentColor
                }}>
                  {ed.startDate} - {ed.current ? 'Present' : ed.endDate}
                  {ed.gpa && ` • GPA: ${ed.gpa}`}
                </div>
                {ed.honors && (
                  <div style={{
                    fontSize: 11,
                    color: '#dc2626',
                    marginTop: 4,
                    fontStyle: 'italic'
                  }}>
                    {ed.honors}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Core Competencies */}
      {(data.skills.technical.length > 0 || (data.skills.soft && data.skills.soft.length > 0)) && (
        <section style={{marginBottom: 28}}>
          <h2 style={getSectionTitleStyles('#7c3aed')}>Core Competencies</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: data.skills.soft && data.skills.soft.length > 0 ? '1fr 1fr' : '1fr',
            gap: '24px'
          }}>
            {data.skills.technical.length > 0 && (
              <div>
                <h3 style={{
                  margin: '0 0 12px',
                  fontSize: 14,
                  color: '#7c3aed',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Technical Expertise
                </h3>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}>
                  {data.skills.technical.map((s, i) => (
                    <span key={i} style={{
                      background: '#7c3aed',
                      color: '#fff',
                      padding: '6px 14px',
                      borderRadius: 20,
                      fontSize: 11,
                      fontWeight: 500,
                      boxShadow: '0 2px 4px #7c3aed30'
                    }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {data.skills.soft && data.skills.soft.length > 0 && (
              <div>
                <h3 style={{
                  margin: '0 0 12px',
                  fontSize: 14,
                  color: '#7c3aed',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Leadership Skills
                </h3>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}>
                  {data.skills.soft.map((s, i) => (
                    <span key={i} style={{
                      background: secondaryColor,
                      color: '#fff',
                      padding: '6px 14px',
                      borderRadius: 20,
                      fontSize: 11,
                      fontWeight: 500,
                      boxShadow: `0 2px 4px ${secondaryColor}30`
                    }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Additional Professional Information */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginTop: '32px'
      }}>
        {data.certifications && data.certifications.length > 0 && (
          <div>
            <h3 style={{
              ...getSectionTitleStyles('#059669'),
              fontSize: 14,
              marginBottom: '8px'
            }}>
              Certifications
            </h3>
            <div style={{fontSize: 12, lineHeight: 1.4}}>
              {data.certifications.map((cert, i) => (
                <div key={i} style={{
                  marginBottom: 6,
                  padding: '4px 0',
                  borderBottom: i < data.certifications.length - 1 ? `1px solid #05966920` : 'none'
                }}>
                  {cert}
                </div>
              ))}
            </div>
          </div>
        )}

        {data.languages && data.languages.length > 0 && (
          <div>
            <h3 style={{
              ...getSectionTitleStyles('#dc2626'),
              fontSize: 14,
              marginBottom: '8px'
            }}>
              Languages
            </h3>
            <div style={{fontSize: 12}}>
              {data.languages.join(' • ')}
            </div>
          </div>
        )}

        {data.awards && data.awards.length > 0 && (
          <div>
            <h3 style={{
              ...getSectionTitleStyles('#ca8a04'),
              fontSize: 14,
              marginBottom: '8px'
            }}>
              Recognition
            </h3>
            <div style={{fontSize: 12, lineHeight: 1.4}}>
              {data.awards.map((award, i) => (
                <div key={i} style={{marginBottom: 4}}>
                  • {award}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
