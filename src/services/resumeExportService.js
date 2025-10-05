import { Document, Packer, Paragraph, TextRun, Header, Footer, AlignmentType, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

/**
 * Enhanced Resume Export Service
 * Provides high-quality PDF and DOCX export functionality
 * with professional formatting and template support
 */

class ResumeExportService {
  constructor() {
    this.defaultStyles = {
      font: 'Calibri',
      headerSize: 18,
      subHeaderSize: 14,
      normalSize: 11,
      lineSpacing: 1.15,
      margins: {
        top: 720,    // 0.5 inch
        right: 720,
        bottom: 720,
        left: 720
      }
    };
  }

  /**
   * Export resume as DOCX with professional formatting
   */
  async exportToDOCX(resumeData, templateType = 'modern', fileName = null) {
    try {
      const doc = await this.createDOCXDocument(resumeData, templateType);
      const buffer = await Packer.toBuffer(doc);
      
      const finalFileName = fileName || `${resumeData.personalInfo?.name || 'Resume'}_${new Date().toISOString().split('T')[0]}.docx`;
      const blob = new Blob([buffer], { 
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' 
      });
      
      saveAs(blob, finalFileName);
      return { success: true, fileName: finalFileName };
    } catch (error) {
      console.error('DOCX export error:', error);
      throw new Error('Failed to export DOCX: ' + error.message);
    }
  }

  /**
   * Create DOCX document with professional formatting
   */
  async createDOCXDocument(resumeData, templateType) {
    const sections = [];
    
    // Header section with contact info
    sections.push({
      properties: {
        page: {
          margin: this.defaultStyles.margins
        }
      },
      children: [
        // Name (Title)
        new Paragraph({
          children: [
            new TextRun({
              text: resumeData.personalInfo?.name || 'Your Name',
              bold: true,
              size: this.defaultStyles.headerSize * 2,
              font: this.defaultStyles.font
            })
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 }
        }),

        // Contact Information
        new Paragraph({
          children: [
            new TextRun({
              text: this.formatContactInfo(resumeData.personalInfo),
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            })
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 }
        }),

        // Professional Summary
        ...(resumeData.summary ? this.createSummarySection(resumeData.summary) : []),

        // Experience Section
        ...(resumeData.experience?.length > 0 ? this.createExperienceSection(resumeData.experience) : []),

        // Education Section
        ...(resumeData.education?.length > 0 ? this.createEducationSection(resumeData.education) : []),

        // Skills Section
        ...(resumeData.skills ? this.createSkillsSection(resumeData.skills) : []),

        // Projects Section
        ...(resumeData.projects?.length > 0 ? this.createProjectsSection(resumeData.projects) : []),

        // Additional Sections
        ...(resumeData.customSections?.length > 0 ? this.createCustomSections(resumeData.customSections) : [])
      ]
    });

    return new Document({
      sections,
      styles: {
        paragraphStyles: [
          {
            id: 'heading1',
            name: 'Heading 1',
            basedOn: 'Normal',
            next: 'Normal',
            run: {
              size: this.defaultStyles.subHeaderSize * 2,
              bold: true,
              font: this.defaultStyles.font
            },
            paragraph: {
              spacing: { before: 240, after: 120 }
            }
          },
          {
            id: 'normal',
            name: 'Normal',
            run: {
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            },
            paragraph: {
              spacing: { line: Math.round(this.defaultStyles.lineSpacing * 240) }
            }
          }
        ]
      }
    });
  }

  /**
   * Format contact information
   */
  formatContactInfo(personalInfo) {
    const contactParts = [];
    
    if (personalInfo?.email) contactParts.push(personalInfo.email);
    if (personalInfo?.phone) contactParts.push(personalInfo.phone);
    if (personalInfo?.linkedin) contactParts.push(personalInfo.linkedin);
    if (personalInfo?.github) contactParts.push(personalInfo.github);
    if (personalInfo?.address) contactParts.push(personalInfo.address);
    
    return contactParts.join(' • ');
  }

  /**
   * Create professional summary section
   */
  createSummarySection(summary) {
    return [
      new Paragraph({
        children: [
          new TextRun({
            text: 'PROFESSIONAL SUMMARY',
            bold: true,
            size: this.defaultStyles.subHeaderSize * 2,
            font: this.defaultStyles.font
          })
        ],
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 240, after: 120 }
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: summary,
            size: this.defaultStyles.normalSize * 2,
            font: this.defaultStyles.font
          })
        ],
        spacing: { after: 240 }
      })
    ];
  }

  /**
   * Create experience section
   */
  createExperienceSection(experience) {
    const paragraphs = [
      new Paragraph({
        children: [
          new TextRun({
            text: 'PROFESSIONAL EXPERIENCE',
            bold: true,
            size: this.defaultStyles.subHeaderSize * 2,
            font: this.defaultStyles.font
          })
        ],
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 240, after: 120 }
      })
    ];

    experience.forEach((exp, index) => {
      // Job title and company
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `${exp.position || 'Position'}`,
              bold: true,
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            }),
            new TextRun({
              text: ` | ${exp.company || 'Company'}`,
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            })
          ],
          spacing: { before: 120, after: 60 }
        })
      );

      // Dates and location
      const dateLocation = [];
      if (exp.startDate || exp.endDate) {
        const dates = `${exp.startDate || ''} - ${exp.current ? 'Present' : exp.endDate || ''}`;
        dateLocation.push(dates);
      }
      if (exp.location) dateLocation.push(exp.location);

      if (dateLocation.length > 0) {
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: dateLocation.join(' | '),
                italics: true,
                size: this.defaultStyles.normalSize * 2,
                font: this.defaultStyles.font
              })
            ],
            spacing: { after: 120 }
          })
        );
      }

      // Bullet points
      if (exp.bullets && exp.bullets.length > 0) {
        exp.bullets.forEach(bullet => {
          paragraphs.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: `• ${bullet}`,
                  size: this.defaultStyles.normalSize * 2,
                  font: this.defaultStyles.font
                })
              ],
              spacing: { after: 60 }
            })
          );
        });
      }

      // Add spacing after each experience except the last
      if (index < experience.length - 1) {
        paragraphs.push(
          new Paragraph({
            children: [],
            spacing: { after: 180 }
          })
        );
      }
    });

    paragraphs.push(
      new Paragraph({
        children: [],
        spacing: { after: 240 }
      })
    );

    return paragraphs;
  }

  /**
   * Create education section
   */
  createEducationSection(education) {
    const paragraphs = [
      new Paragraph({
        children: [
          new TextRun({
            text: 'EDUCATION',
            bold: true,
            size: this.defaultStyles.subHeaderSize * 2,
            font: this.defaultStyles.font
          })
        ],
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 240, after: 120 }
      })
    ];

    education.forEach((edu, index) => {
      // Degree and institution
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `${edu.degree || 'Degree'}`,
              bold: true,
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            }),
            new TextRun({
              text: ` | ${edu.institution || 'Institution'}`,
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            })
          ],
          spacing: { before: 120, after: 60 }
        })
      );

      // Dates and GPA
      const details = [];
      if (edu.startDate || edu.endDate) {
        const dates = `${edu.startDate || ''} - ${edu.current ? 'Present' : edu.endDate || ''}`;
        details.push(dates);
      }
      if (edu.gpa) details.push(`GPA: ${edu.gpa}`);
      if (edu.location) details.push(edu.location);

      if (details.length > 0) {
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: details.join(' | '),
                italics: true,
                size: this.defaultStyles.normalSize * 2,
                font: this.defaultStyles.font
              })
            ],
            spacing: { after: 120 }
          })
        );
      }

      // Achievements
      if (edu.achievements && edu.achievements.length > 0) {
        edu.achievements.forEach(achievement => {
          paragraphs.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: `• ${achievement}`,
                  size: this.defaultStyles.normalSize * 2,
                  font: this.defaultStyles.font
                })
              ],
              spacing: { after: 60 }
            })
          );
        });
      }

      // Add spacing after each education except the last
      if (index < education.length - 1) {
        paragraphs.push(
          new Paragraph({
            children: [],
            spacing: { after: 180 }
          })
        );
      }
    });

    paragraphs.push(
      new Paragraph({
        children: [],
        spacing: { after: 240 }
      })
    );

    return paragraphs;
  }

  /**
   * Create skills section
   */
  createSkillsSection(skills) {
    const paragraphs = [
      new Paragraph({
        children: [
          new TextRun({
            text: 'SKILLS',
            bold: true,
            size: this.defaultStyles.subHeaderSize * 2,
            font: this.defaultStyles.font
          })
        ],
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 240, after: 120 }
      })
    ];

    // Technical Skills
    if (skills.technical && skills.technical.length > 0) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: 'Technical: ',
              bold: true,
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            }),
            new TextRun({
              text: skills.technical.join(', '),
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            })
          ],
          spacing: { after: 120 }
        })
      );
    }

    // Soft Skills
    if (skills.soft && skills.soft.length > 0) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: 'Soft Skills: ',
              bold: true,
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            }),
            new TextRun({
              text: skills.soft.join(', '),
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            })
          ],
          spacing: { after: 120 }
        })
      );
    }

    // Certifications
    if (skills.certifications && skills.certifications.length > 0) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: 'Certifications: ',
              bold: true,
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            }),
            new TextRun({
              text: skills.certifications.join(', '),
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            })
          ],
          spacing: { after: 120 }
        })
      );
    }

    paragraphs.push(
      new Paragraph({
        children: [],
        spacing: { after: 240 }
      })
    );

    return paragraphs;
  }

  /**
   * Create projects section
   */
  createProjectsSection(projects) {
    const paragraphs = [
      new Paragraph({
        children: [
          new TextRun({
            text: 'PROJECTS',
            bold: true,
            size: this.defaultStyles.subHeaderSize * 2,
            font: this.defaultStyles.font
          })
        ],
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 240, after: 120 }
      })
    ];

    projects.forEach((project, index) => {
      // Project title
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: project.title || 'Project Title',
              bold: true,
              size: this.defaultStyles.normalSize * 2,
              font: this.defaultStyles.font
            })
          ],
          spacing: { before: 120, after: 60 }
        })
      );

      // Technologies and role
      const details = [];
      if (project.technologies && project.technologies.length > 0) {
        details.push(`Technologies: ${project.technologies.join(', ')}`);
      }
      if (project.role) details.push(`Role: ${project.role}`);
      if (project.duration) details.push(`Duration: ${project.duration}`);

      if (details.length > 0) {
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: details.join(' | '),
                italics: true,
                size: this.defaultStyles.normalSize * 2,
                font: this.defaultStyles.font
              })
            ],
            spacing: { after: 60 }
          })
        );
      }

      // Description
      if (project.description) {
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: project.description,
                size: this.defaultStyles.normalSize * 2,
                font: this.defaultStyles.font
              })
            ],
            spacing: { after: 60 }
          })
        );
      }

      // Impact
      if (project.impact) {
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `Impact: ${project.impact}`,
                size: this.defaultStyles.normalSize * 2,
                font: this.defaultStyles.font
              })
            ],
            spacing: { after: 120 }
          })
        );
      }

      // Links
      const links = [];
      if (project.link) links.push(`Demo: ${project.link}`);
      if (project.github) links.push(`GitHub: ${project.github}`);

      if (links.length > 0) {
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: links.join(' | '),
                size: this.defaultStyles.normalSize * 2,
                font: this.defaultStyles.font
              })
            ],
            spacing: { after: 120 }
          })
        );
      }

      // Add spacing after each project except the last
      if (index < projects.length - 1) {
        paragraphs.push(
          new Paragraph({
            children: [],
            spacing: { after: 180 }
          })
        );
      }
    });

    return paragraphs;
  }

  /**
   * Create custom sections
   */
  createCustomSections(customSections) {
    const paragraphs = [];

    customSections.forEach(section => {
      if (section.items && section.items.length > 0) {
        // Section title
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: (section.title || 'Additional Section').toUpperCase(),
                bold: true,
                size: this.defaultStyles.subHeaderSize * 2,
                font: this.defaultStyles.font
              })
            ],
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 240, after: 120 }
          })
        );

        // Section items
        section.items.forEach(item => {
          paragraphs.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: `• ${item}`,
                  size: this.defaultStyles.normalSize * 2,
                  font: this.defaultStyles.font
                })
              ],
              spacing: { after: 60 }
            })
          );
        });

        paragraphs.push(
          new Paragraph({
            children: [],
            spacing: { after: 240 }
          })
        );
      }
    });

    return paragraphs;
  }

  /**
   * Enhanced PDF export with better formatting
   */
  async exportToPDF(resumeElement, resumeData, options = {}) {
    const { default: html2pdf } = await import('html2pdf.js');
    
    if (!resumeElement) {
      throw new Error('Resume element not found for PDF export');
    }

    const defaultOptions = {
      margin: 0.3,
      filename: `${resumeData.personalInfo?.name || 'Resume'}_${new Date().toISOString().split('T')[0]}.pdf`,
      html2canvas: { 
        scale: 3, 
        useCORS: true, 
        logging: false,
        letterRendering: true,
        allowTaint: false
      },
      jsPDF: { 
        orientation: 'portrait', 
        unit: 'in', 
        format: 'letter', 
        compressPDF: true 
      }
    };

    const finalOptions = { ...defaultOptions, ...options };

    try {
      // Clone the element to avoid modifying the original
      const clonedElement = resumeElement.cloneNode(true);
      
      // Apply PDF-specific styles
      this.applyPDFStyles(clonedElement);

      // Generate PDF
      await html2pdf().from(clonedElement).set(finalOptions).save();
      
      return { 
        success: true, 
        fileName: finalOptions.filename 
      };
    } catch (error) {
      console.error('PDF export error:', error);
      throw new Error('Failed to export PDF: ' + error.message);
    }
  }

  /**
   * Apply PDF-specific styles for better print quality
   */
  applyPDFStyles(element) {
    // Ensure consistent font rendering
    element.style.fontFamily = 'Arial, sans-serif';
    element.style.fontSize = '14px';
    element.style.lineHeight = '1.4';
    element.style.color = '#000000';
    element.style.backgroundColor = '#ffffff';

    // Remove any interactive elements
    const interactiveElements = element.querySelectorAll('button, input, select, textarea');
    interactiveElements.forEach(el => el.remove());

    // Optimize images
    const images = element.querySelectorAll('img');
    images.forEach(img => {
      img.style.maxWidth = '100%';
      img.style.height = 'auto';
    });

    // Ensure proper spacing
    const sections = element.querySelectorAll('section, .section');
    sections.forEach(section => {
      section.style.marginBottom = '20px';
      section.style.pageBreakInside = 'avoid';
    });
  }
}

// Export singleton instance
export const resumeExportService = new ResumeExportService();

// Convenience functions for backward compatibility
export const exportResumeToDocx = (resumeData, templateType = 'modern', fileName = null) =>
  resumeExportService.exportToDOCX(resumeData, templateType, fileName);

export const exportResumeToPDF = (resumeElement, resumeData, options = {}) =>
  resumeExportService.exportToPDF(resumeElement, resumeData, options);