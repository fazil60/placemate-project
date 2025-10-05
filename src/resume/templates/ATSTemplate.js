import React from 'react';

// ATS-focused: plain, left-aligned, minimal styling, explicit section titles.
export default function ATSTemplate({ data }){
  return (
    <div style={{fontFamily:'Arial, sans-serif', fontSize:13, lineHeight:1.35, color:'#111'}}>
      <h1 style={{fontSize:24, margin:'0 0 4px'}}>{data.personalInfo.name || 'Your Name'}</h1>
      <div style={{fontSize:11, marginBottom:10}}>
        {[data.personalInfo.email, data.personalInfo.phone, data.personalInfo.linkedin, data.personalInfo.github]
          .filter(Boolean).join(' | ')}
      </div>
      {data.summary && <Section title="PROFESSIONAL SUMMARY"><p style={{margin:0}}>{data.summary}</p></Section>}
      {!!data.experience.length && <Section title="EXPERIENCE">{data.experience.map((e,i)=>(
        <div key={i} style={{marginBottom:8}}>
          <div style={{fontWeight:600}}>{e.position} - {e.company}</div>
          <ul style={{margin:'2px 0 0 18px', padding:0}}>{(e.bullets||[]).filter(Boolean).map((b,j)=><li key={j}>{b}</li>)}</ul>
        </div>))}</Section>}
      {!!data.education.length && <Section title="EDUCATION">{data.education.map((ed,i)=>(<div key={i}>{ed.degree} - {ed.institution}</div>))}</Section>}
      {!!data.skills.technical.length && <Section title="SKILLS">{data.skills.technical.join(', ')}</Section>}
    </div>
  );
}

function Section({title, children}){
  return <section style={{marginBottom:14}}>
    <div style={{fontWeight:700, letterSpacing:0.5, fontSize:12, marginBottom:4}}>{title}</div>
    {children}
  </section>;
}
