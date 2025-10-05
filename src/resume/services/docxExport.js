import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle } from 'docx';

// Template-specific styling configurations
const TEMPLATE_STYLES = {
  modern: {
    headingColor: '2563eb',
    accentColor: 'dbeafe',
    fontSize: 11,
    lineSpacing: 1.15
  },
  ats: {
    headingColor: '000000',
    accentColor: 'f8fafc', 
    fontSize: 11,
    lineSpacing: 1.0
  },
  creative: {
    headingColor: '7c3aed',
    accentColor: 'f3e8ff',
    fontSize: 11,
    lineSpacing: 1.2
  },
  minimal: {
    headingColor: '374151',
    accentColor: 'f9fafb',
    fontSize: 10,
    lineSpacing: 1.1
  },
  executive: {
    headingColor: '1f2937',
    accentColor: 'f3f4f6',
    fontSize: 12,
    lineSpacing: 1.25
  }
};

export async function exportResumeToDocx(resume, templateKey='modern'){
  const style = TEMPLATE_STYLES[templateKey] || TEMPLATE_STYLES.modern;
  
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            size: style.fontSize * 2, // Word uses half-points
            font: 'Calibri'
          },
          paragraph: {
            spacing: {
              line: Math.round(style.lineSpacing * 240) // 240 = single spacing in Word
            }
          }
        }
      },
      paragraphStyles: [
        {
          id: 'heading1',
          name: 'Heading 1',
          basedOn: 'Normal',
          next: 'Normal',
          run: {
            size: (style.fontSize + 4) * 2,
            bold: true,
            color: style.headingColor,
            font: 'Calibri'
          },
          paragraph: {
            spacing: { before: 240, after: 120 },
            border: {
              bottom: {
                color: style.headingColor,
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6
              }
            }
          }
        }
      ]
    },
    sections: [
      {
        children: buildChildren(resume, style)
      }
    ]
  });
  
  const blob = await Packer.toBlob(doc);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (resume.personalInfo?.name || 'resume') + `_${templateKey}.docx`;
  a.click();
  setTimeout(()=> URL.revokeObjectURL(a.href), 2000);
}

function buildChildren(resume, style){
  const out = [];
  
  // Header section with name
  const name = resume.personalInfo?.name || 'Your Name';
  out.push(new Paragraph({ 
    text: name, 
    heading: HeadingLevel.TITLE,
    alignment: AlignmentType.CENTER,
    children: [
      new TextRun({
        text: name,
        bold: true,
        size: (style.fontSize + 4) * 2,
        color: style.headingColor
      })
    ]
  }));
  
  // Contact information
  const contact = [
    resume.personalInfo?.email, 
    resume.personalInfo?.phone, 
    resume.personalInfo?.linkedin, 
    resume.personalInfo?.github
  ].filter(Boolean).join(' | ');
  
  if(contact) {
    out.push(new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: contact, italics: true })]
    }));
    out.push(p('')); // spacing
  }
  
  // Summary section
  if(resume.summary) { 
    out.push(h2('Professional Summary', style)); 
    out.push(p(resume.summary));
    out.push(p('')); // spacing
  }
  
  // Experience section
  if(resume.experience?.length){
    out.push(h2('Professional Experience', style));
    resume.experience.forEach(e=>{
      const title = `${e.position||''} - ${e.company||''}`;
      const duration = `${e.startDate||''} to ${e.endDate||''}`.trim();
      
      out.push(new Paragraph({ 
        children:[
          new TextRun({ text: title, bold: true }),
          new TextRun({ text: duration ? ` (${duration})` : '', italics: true })
        ] 
      }));
      
      (e.bullets||[]).filter(Boolean).forEach(b=> out.push(bullet(b)));
    });
    out.push(p('')); // spacing
  }
  
  // Education section
  if(resume.education?.length){
    out.push(h2('Education', style));
    resume.education.forEach(ed=> {
      const eduText = `${ed.degree||''} - ${ed.institution||''}`;
      const year = ed.endDate ? ` (${ed.endDate})` : '';
      out.push(p(eduText + year));
    });
    out.push(p('')); // spacing
  }
  
  // Skills section
  if(resume.skills?.technical?.length){
    out.push(h2('Technical Skills', style));
    out.push(p(resume.skills.technical.join(', ')));
    out.push(p('')); // spacing
  }
  
  // Custom sections
  (resume.customSections||[]).forEach(sec=>{
    if(!sec.title) return; 
    out.push(h2(sec.title, style)); 
    (sec.items||[]).filter(Boolean).forEach(it=> out.push(bullet(it)));
    out.push(p('')); // spacing
  });
  
  return out;
}

// Enhanced helper functions with styling
const p = (text)=> new Paragraph({
  text,
  spacing: { after: 120 } // small spacing after paragraphs
});

const bold = (text)=> new TextRun({ text, bold:true });

const h2 = (text, style)=> new Paragraph({ 
  children: [
    new TextRun({
      text,
      bold: true,
      size: (style.fontSize + 2) * 2,
      color: style.headingColor
    })
  ],
  heading: HeadingLevel.HEADING_2,
  spacing: { before: 240, after: 120 },
  border: {
    bottom: {
      style: BorderStyle.SINGLE,
      size: 1,
      color: style.headingColor
    }
  }
});

const bullet = (text)=> new Paragraph({ 
  text, 
  bullet:{ level:0 },
  spacing: { after: 60 }
});
