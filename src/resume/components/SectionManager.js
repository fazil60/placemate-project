import React from 'react';
import DragDropList from './DragDropList';

// Enhanced list management UI with drag-drop and button fallback
export function ExperienceEditor({data, onChange}){
  const update = (idx, patch) => {
    const next = [...data];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };
  const add = () => onChange([...data, { company:'', position:'', location:'', startDate:'', endDate:'', current:false, bullets:[''] }]);
  const move = (i,dir)=>{ const j=i+dir; if(j<0||j>=data.length) return; const next=[...data]; const tmp=next[i]; next[i]=next[j]; next[j]=tmp; onChange(next); };
  
  const renderExperience = (e, i, helpers) => (
    <div style={card}>
      <div style={{display:'flex', alignItems:'center', marginBottom:6}}>
        {helpers?.dragHandle}
        <span style={{fontSize:12, color:'#6b7280'}}>Experience #{i+1}</span>
        <div style={{marginLeft:'auto', display:'flex', gap:6}}>
          <button type='button' onClick={()=>move(i,-1)} disabled={i===0} style={smallBtn}>↑</button>
          <button type='button' onClick={()=>move(i,1)} disabled={i===data.length-1} style={smallBtn}>↓</button>
        </div>
      </div>
      <input placeholder='Company' value={e.company} onChange={ev=>update(i,{company:ev.target.value})} />
      <input placeholder='Position' value={e.position} onChange={ev=>update(i,{position:ev.target.value})} />
      {(e.bullets||[]).map((b,j)=>(<input key={j} placeholder={`Bullet #${j+1}`} value={b} onChange={ev=>{ const bullets=[...e.bullets]; bullets[j]=ev.target.value; update(i,{bullets}); }} />))}
      <button type='button' onClick={()=>{ update(i,{bullets:[...(e.bullets||[]), '']}); }}>+ Bullet</button>
    </div>
  );

  return <div>
    <h3>Experience</h3>
    <DragDropList
      items={data}
      onReorder={onChange}
      renderItem={renderExperience}
      keyExtractor={(item, index) => `exp-${index}`}
    />
    <button type='button' onClick={add} style={{marginTop:12}}>+ Experience</button>
  </div>;
}

export function EducationEditor({data, onChange}){
  const update=(idx, patch)=>{ const next=[...data]; next[idx]={...next[idx],...patch}; onChange(next); };
  const add=()=>onChange([...data,{ institution:'', degree:'', field:'', startDate:'', endDate:'', current:false, gpa:'', honors:'' }]);
  const move=(i,dir)=>{ const j=i+dir; if(j<0||j>=data.length) return; const next=[...data]; const tmp=next[i]; next[i]=next[j]; next[j]=tmp; onChange(next); };
  
  const renderEducation = (ed, i, helpers) => (
    <div style={card}>
      <div style={{display:'flex', alignItems:'center', marginBottom:6}}>
        {helpers?.dragHandle}
        <span style={{fontSize:12, color:'#6b7280'}}>Education #{i+1}</span>
        <div style={{marginLeft:'auto', display:'flex', gap:6}}>
          <button type='button' onClick={()=>move(i,-1)} disabled={i===0} style={smallBtn}>↑</button>
          <button type='button' onClick={()=>move(i,1)} disabled={i===data.length-1} style={smallBtn}>↓</button>
        </div>
      </div>
      <input placeholder='Institution' value={ed.institution} onChange={e=>update(i,{institution:e.target.value})} />
      <input placeholder='Degree' value={ed.degree} onChange={e=>update(i,{degree:e.target.value})} />
      <input placeholder='Field' value={ed.field} onChange={e=>update(i,{field:e.target.value})} />
    </div>
  );

  return <div>
    <h3>Education</h3>
    <DragDropList
      items={data}
      onReorder={onChange}
      renderItem={renderEducation}
      keyExtractor={(item, index) => `edu-${index}`}
    />
    <button type='button' onClick={add} style={{marginTop:12}}>+ Education</button>
  </div>;
}

export function SkillsEditor({data, onChange}){
  return <div>
    <h3>Skills</h3>
    <input placeholder='Technical skills comma separated' value={data.technical.join(', ')} onChange={e=>onChange({...data, technical:e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} />
    <input placeholder='Soft skills comma separated' style={{marginTop:6}} value={data.soft.join(', ')} onChange={e=>onChange({...data, soft:e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} />
  </div>;
}

const card = {background:'#f8fafc', padding:12, border:'1px solid #e2e8f0', borderRadius:8, display:'flex', flexDirection:'column', gap:6, margin:'8px 0'};

const smallBtn = {
  background:'#e2e8f0',
  border:'none',
  padding:'4px 8px',
  borderRadius:4,
  fontSize:12,
  cursor:'pointer'
};
