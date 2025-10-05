// AI Resume Service Client
// Provides functions to interact with the Python FastAPI microservice.
// Configure endpoint via REACT_APP_AI_RESUME_BASE (e.g., http://localhost:8001)

const BASE = process.env.REACT_APP_AI_RESUME_BASE || 'http://localhost:8001';

async function postJSON(path, body){
  const res = await fetch(`${BASE}${path}`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)});
  if(!res.ok) throw new Error(`AI service error ${res.status}`);
  return res.json();
}

export async function analyzeResume(resume, jobDescription){
  const data = await postJSON('/analyze', { resume, jobDescription });
  return data.analysis;
}

export async function matchResume(resume, jobDescriptions){
  const data = await postJSON('/match', { resume, jobDescriptions });
  return data.similarities;
}

export async function keywordSuggestions(resume, jobDescription, topK=15){
  const data = await postJSON('/keywords', { resume, jobDescription, topK });
  return data;
}

export async function healthCheck(){
  try { const res = await fetch(`${BASE}/health`); return res.ok; } catch { return false; }
}
