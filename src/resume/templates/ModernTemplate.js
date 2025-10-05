import React from 'react';

export default function ModernTemplate({ data, style }){
  const color = style?.color || '#2563eb';
  const accent = style?.accent || '#dbeafe';
  
  return (
    <div style={{fontFamily:'Inter, Arial, sans-serif', padding:'32px', lineHeight:1.4, background:'#ffffff'}}>
      <header style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        marginBottom: '32px',
        background: `linear-gradient(135deg, ${color}15 0%, ${accent} 100%)`,
        padding: '24px',
        borderRadius: '12px'
      }}>
        {/* Profile Photo */}
        {data.personalInfo.profilePhoto && (
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '12px',
            overflow: 'hidden',
            border: `3px solid ${color}`,
            flexShrink: 0
          }}>
            <img 
              src={data.personalInfo.profilePhoto} 
              alt="Profile"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>
        )}
        
        {/* Contact Information */}
        <div style={{flex: 1, textAlign: data.personalInfo.profilePhoto ? 'left' : 'center'}}>
          <h1 style={{margin:0, fontSize:32, color, fontWeight:700, letterSpacing:'-0.5px'}}>
            {data.personalInfo.name || 'Your Name'}
          </h1>
          <div style={{fontSize:14, marginTop:8, color:'#6b7280'}}>
            {[data.personalInfo.email, data.personalInfo.phone, data.personalInfo.linkedin].filter(Boolean).join(' • ')}
          </div>
          {data.personalInfo.address && <div style={{fontSize:12, marginTop:4, color:'#9ca3af'}}>{data.personalInfo.address}</div>}
          
          {/* Professional Links */}
          <div style={{marginTop:8, display:'flex', gap:12, flexWrap:'wrap', justifyContent: data.personalInfo.profilePhoto ? 'flex-start' : 'center'}}>
            {data.personalInfo.github && (
              <a href={data.personalInfo.github} style={{color, fontSize:12, textDecoration:'none'}}>
                🔗 GitHub
              </a>
            )}
            {data.personalInfo.portfolio && (
              <a href={data.personalInfo.portfolio} style={{color, fontSize:12, textDecoration:'none'}}>
                🌐 Portfolio
              </a>
            )}
          </div>
        </div>
      </header>
      
      {data.summary && (
        <section style={{marginBottom:28}}>
          <h2 style={sectionTitle(color)}>Professional Summary</h2>
          <div style={{background:accent, padding:'16px', borderRadius:'8px', borderLeft:`4px solid ${color}`}}>
            <p style={{margin:0, fontSize:14, lineHeight:1.6}}>{data.summary}</p>
          </div>
        </section>
      )}
      
      {!!data.experience.length && (
        <section style={{marginBottom:28}}>
          <h2 style={sectionTitle(color)}>Professional Experience</h2>
          {data.experience.map((e,i)=>(
            <div key={i} style={{marginBottom:20, padding:'16px', borderRadius:'8px', border:`1px solid ${accent}`, position:'relative'}}>
              <div style={{position:'absolute', left:'-2px', top:'16px', width:'4px', height:'calc(100% - 32px)', background:color, borderRadius:'2px'}}></div>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'start', marginBottom:8}}>
                <div>
                  <h3 style={{margin:0, fontSize:16, fontWeight:600, color:'#1f2937'}}>{e.position}</h3>
                  <div style={{fontSize:14, color, fontWeight:500}}>{e.company}</div>
                </div>
                <span style={{fontSize:12, color:'#6b7280', background:accent, padding:'4px 8px', borderRadius:'4px'}}>
                  {e.startDate} - {e.current ? 'Present' : e.endDate}
                </span>
              </div>
              {e.location && <div style={{fontSize:12, color:'#9ca3af', marginBottom:8}}>{e.location}</div>}
              <ul style={{margin:'8px 0 0 0', paddingLeft:20, listStyle:'none'}}>
                {(e.bullets||[]).filter(Boolean).map((b,j)=>
                  <li key={j} style={{marginBottom:4, fontSize:13, lineHeight:1.5, position:'relative'}}>
                    <span style={{position:'absolute', left:'-16px', color, fontWeight:'bold'}}>•</span>
                    {b}
                  </li>
                )}
              </ul>
            </div>
          ))}
        </section>
      )}
      
      {!!data.education.length && (
        <section style={{marginBottom:28}}>
          <h2 style={sectionTitle(color)}>Education</h2>
          <div style={{display:'grid', gap:12}}>
            {data.education.map((ed,i)=>(
              <div key={i} style={{padding:'12px 16px', background:accent, borderRadius:'8px', borderLeft:`4px solid ${color}`}}>
                <div style={{fontWeight:600, fontSize:15}}>{ed.degree}</div>
                <div style={{color, fontSize:14}}>{ed.institution}</div>
                {ed.field && <div style={{fontSize:12, color:'#6b7280'}}>{ed.field}</div>}
                <div style={{fontSize:12, color:'#9ca3af', marginTop:4}}>
                  {ed.endDate}{ed.gpa && ` • GPA: ${ed.gpa}`}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      
      {!!data.skills.technical.length && (
        <section style={{marginBottom:28}}>
          <h2 style={sectionTitle(color)}>Technical Skills</h2>
          <div style={{display:'flex',flexWrap:'wrap', gap:8}}>
            {data.skills.technical.map((s,i)=>
              <span key={i} style={{
                background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`, 
                color:'#fff', 
                padding:'6px 12px', 
                borderRadius:'16px', 
                fontSize:12,
                fontWeight:500,
                boxShadow:'0 2px 4px rgba(0,0,0,0.1)'
              }}>{s}</span>
            )}
          </div>
        </section>
      )}

      {!!data.projects?.length && (
        <section style={{marginBottom:28}}>
          <h2 style={sectionTitle(color)}>Projects</h2>
          {data.projects.map((p,i)=>(
            <div key={i} style={{marginBottom:16, padding:'16px', border:`1px solid ${accent}`, borderRadius:'8px'}}>
              <h3 style={{margin:'0 0 8px', fontSize:15, fontWeight:600, color}}>{p.name}</h3>
              <p style={{margin:'0 0 8px', fontSize:13, lineHeight:1.5}}>{p.description}</p>
              {p.technologies?.length > 0 && (
                <div style={{display:'flex', flexWrap:'wrap', gap:4}}>
                  {p.technologies.map((tech,j)=>
                    <span key={j} style={{fontSize:10, background:accent, color, padding:'2px 6px', borderRadius:'4px'}}>{tech}</span>
                  )}
                </div>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

function sectionTitle(color){
  return {
    fontSize:20, 
    margin:'0 0 16px', 
    color, 
    fontWeight:700,
    borderBottom:`2px solid ${color}`, 
    paddingBottom:8,
    position:'relative'
  };
}
