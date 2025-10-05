import React from 'react';

export default function CustomSectionsEditor({sections, onChange}){
  const addSection = () => {
    const id = 'cs_' + Date.now();
    onChange([...(sections||[]), { id, title:'New Section', items:[''] }]);
  };
  const updateSection = (idx, patch) => {
    const next = [...sections];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };
  const removeSection = (idx) => { const next=[...sections]; next.splice(idx,1); onChange(next); };
  const addItem = (sIdx) => { const next=[...sections]; next[sIdx].items.push(''); onChange(next); };
  const updateItem = (sIdx,iIdx,val) => { const next=[...sections]; next[sIdx].items[iIdx]=val; onChange(next); };
  const removeItem = (sIdx,iIdx) => { const next=[...sections]; next[sIdx].items.splice(iIdx,1); onChange(next); };

  return <div>
    <h3>Custom Sections</h3>
    {(sections||[]).map((s,i)=>(
      <div key={s.id} style={card}>
        <input value={s.title} onChange={e=>updateSection(i,{title:e.target.value})} placeholder='Section Title' />
        <div style={{marginTop:6}}>
          {s.items.map((it,j)=>(
            <div key={j} style={{display:'flex', gap:6, marginBottom:4}}>
              <input style={{flex:1}} value={it} onChange={e=>updateItem(i,j,e.target.value)} placeholder={`Item #${j+1}`} />
              {s.items.length>1 && <button type='button' onClick={()=>removeItem(i,j)} style={dangerBtn}>×</button>}
            </div>
          ))}
          <button type='button' onClick={()=>addItem(i)}>+ Item</button>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',marginTop:6}}>
          <button type='button' onClick={()=>removeSection(i)} style={dangerBtn}>Delete Section</button>
        </div>
      </div>
    ))}
    <button type='button' onClick={addSection}>+ Section</button>
  </div>;
}

const card={background:'#f8fafc',padding:12,border:'1px solid #e2e8f0',borderRadius:8,margin:'10px 0',display:'flex',flexDirection:'column'};
const dangerBtn={background:'#dc2626',color:'#fff',border:'none',padding:'4px 8px',borderRadius:4,cursor:'pointer'};
