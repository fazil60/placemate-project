import React from 'react';

// Enhanced ATS Template with improved parsing compatibility
export default function EnhancedATSTemplate({ data, style }){
  const primaryColor = style?.color || '#000000';
  
  return (
    <div style={styles.container}>
      {/* Header Section - ATS Friendly */}
      <header style={styles.header}>
        <h1 style={{...styles.name, color: primaryColor}}>
          {data.personalInfo.name || 'Your Name'}
        </h1>
        <div style={styles.contact}>
          {[
            data.personalInfo.email,
            data.personalInfo.phone,
            data.personalInfo.linkedin,
            data.personalInfo.github,
            data.personalInfo.address
          ].filter(Boolean).join(' | ')}
        </div>
      </header>

      {/* Professional Summary - Critical for ATS */}
      {data.summary && (
        <section style={styles.section}>
          <h2 style={{...styles.sectionTitle, color: primaryColor}}>PROFESSIONAL SUMMARY</h2>
          <p style={styles.summaryText}>{data.summary}</p>
        </section>
      )}

      {/* Core Competencies/Skills - High ATS Value */}
      {data.skills?.technical?.length > 0 && (
        <section style={styles.section}>
          <h2 style={{...styles.sectionTitle, color: primaryColor}}>CORE COMPETENCIES</h2>
          <div style={styles.skillsGrid}>
            {data.skills.technical.map((skill, i) => (
              <span key={i} style={styles.skillItem}>{skill}</span>
            ))}
          </div>
        </section>
      )}

      {/* Professional Experience - Most Important for ATS */}
      {data.experience?.length > 0 && (
        <section style={styles.section}>
          <h2 style={{...styles.sectionTitle, color: primaryColor}}>PROFESSIONAL EXPERIENCE</h2>
          {data.experience.map((exp, i) => (
            <div key={i} style={styles.experienceItem}>
              <div style={styles.experienceHeader}>
                <div style={styles.jobTitle}>{exp.position || 'Position Title'}</div>
                <div style={styles.dateRange}>
                  {exp.startDate && exp.endDate ? `${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}` : ''}
                </div>
              </div>
              <div style={styles.companyName}>{exp.company || 'Company Name'}</div>
              {exp.location && <div style={styles.location}>{exp.location}</div>}
              {exp.bullets && exp.bullets.length > 0 && (
                <ul style={styles.bulletList}>
                  {exp.bullets.filter(Boolean).map((bullet, j) => (
                    <li key={j} style={styles.bulletItem}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education - Essential ATS Section */}
      {data.education?.length > 0 && (
        <section style={styles.section}>
          <h2 style={{...styles.sectionTitle, color: primaryColor}}>EDUCATION</h2>
          {data.education.map((edu, i) => (
            <div key={i} style={styles.educationItem}>
              <div style={styles.educationHeader}>
                <div style={styles.degree}>{edu.degree || 'Degree'}</div>
                <div style={styles.dateRange}>{edu.endDate || ''}</div>
              </div>
              <div style={styles.institution}>{edu.institution || 'Institution'}</div>
              {edu.field && <div style={styles.field}>Major: {edu.field}</div>}
              {edu.gpa && <div style={styles.gpa}>GPA: {edu.gpa}</div>}
              {edu.honors && <div style={styles.honors}>{edu.honors}</div>}
            </div>
          ))}
        </section>
      )}

      {/* Projects - Good for Technical Roles */}
      {data.projects?.length > 0 && (
        <section style={styles.section}>
          <h2 style={{...styles.sectionTitle, color: primaryColor}}>PROJECTS</h2>
          {data.projects.map((project, i) => (
            <div key={i} style={styles.projectItem}>
              <div style={styles.projectName}>{project.name || 'Project Name'}</div>
              <div style={styles.projectDescription}>{project.description || ''}</div>
              {project.technologies && project.technologies.length > 0 && (
                <div style={styles.technologies}>
                  <strong>Technologies:</strong> {project.technologies.join(', ')}
                </div>
              )}
              {project.link && (
                <div style={styles.projectLink}>
                  <strong>Link:</strong> {project.link}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Certifications - High ATS Value */}
      {data.certifications?.length > 0 && (
        <section style={styles.section}>
          <h2 style={{...styles.sectionTitle, color: primaryColor}}>CERTIFICATIONS</h2>
          <ul style={styles.certificationsList}>
            {data.certifications.map((cert, i) => (
              <li key={i} style={styles.certificationItem}>{cert}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Custom Sections */}
      {data.customSections?.map((section, i) => (
        section.title && (
          <section key={i} style={styles.section}>
            <h2 style={{...styles.sectionTitle, color: primaryColor}}>{section.title.toUpperCase()}</h2>
            {section.items?.filter(Boolean).map((item, j) => (
              <div key={j} style={styles.customItem}>{item}</div>
            ))}
          </section>
        )
      ))}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    fontSize: '11pt',
    lineHeight: '1.4',
    color: '#000000',
    maxWidth: '8.5in',
    margin: '0 auto',
    padding: '0.5in',
    backgroundColor: '#ffffff'
  },
  header: {
    textAlign: 'center',
    marginBottom: '20pt',
    borderBottom: '1pt solid #000000',
    paddingBottom: '10pt'
  },
  name: {
    fontSize: '16pt',
    fontWeight: 'bold',
    margin: '0 0 5pt 0',
    textTransform: 'uppercase',
    letterSpacing: '1pt'
  },
  contact: {
    fontSize: '10pt',
    lineHeight: '1.2'
  },
  section: {
    marginBottom: '15pt'
  },
  sectionTitle: {
    fontSize: '12pt',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '0.5pt',
    margin: '0 0 8pt 0',
    borderBottom: '0.5pt solid #000000',
    paddingBottom: '2pt'
  },
  summaryText: {
    margin: '0',
    textAlign: 'justify'
  },
  skillsGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5pt'
  },
  skillItem: {
    fontSize: '10pt',
    padding: '2pt 6pt',
    border: '0.5pt solid #666666',
    borderRadius: '2pt',
    backgroundColor: '#f8f8f8'
  },
  experienceItem: {
    marginBottom: '12pt'
  },
  experienceHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '2pt'
  },
  jobTitle: {
    fontSize: '11pt',
    fontWeight: 'bold'
  },
  dateRange: {
    fontSize: '10pt',
    fontStyle: 'italic'
  },
  companyName: {
    fontSize: '10pt',
    fontWeight: '600',
    marginBottom: '2pt'
  },
  location: {
    fontSize: '9pt',
    color: '#666666',
    marginBottom: '4pt'
  },
  bulletList: {
    margin: '4pt 0 0 0',
    paddingLeft: '15pt'
  },
  bulletItem: {
    marginBottom: '2pt',
    fontSize: '10pt'
  },
  educationItem: {
    marginBottom: '8pt'
  },
  educationHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline'
  },
  degree: {
    fontSize: '11pt',
    fontWeight: 'bold'
  },
  institution: {
    fontSize: '10pt',
    fontWeight: '600'
  },
  field: {
    fontSize: '9pt',
    color: '#666666'
  },
  gpa: {
    fontSize: '9pt',
    color: '#666666'
  },
  honors: {
    fontSize: '9pt',
    fontStyle: 'italic'
  },
  projectItem: {
    marginBottom: '8pt'
  },
  projectName: {
    fontSize: '11pt',
    fontWeight: 'bold',
    marginBottom: '2pt'
  },
  projectDescription: {
    fontSize: '10pt',
    marginBottom: '2pt'
  },
  technologies: {
    fontSize: '9pt',
    color: '#666666'
  },
  projectLink: {
    fontSize: '9pt',
    color: '#0066cc'
  },
  certificationsList: {
    margin: '0',
    paddingLeft: '15pt'
  },
  certificationItem: {
    marginBottom: '2pt',
    fontSize: '10pt'
  },
  customItem: {
    fontSize: '10pt',
    marginBottom: '2pt'
  }
};