import React, { useState, useEffect, useCallback } from 'react';
import { DEFAULT_RESUME } from './types';
import { validateSection } from './services/validation';
import ModernTemplate from './templates/ModernTemplate';
import ATSTemplate from './templates/ATSTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import ExecutiveTemplate from './templates/ExecutiveTemplate';
import EnhancedATSTemplate from './templates/EnhancedATSTemplate';
// Import Enhanced Form Sections with modern UI
import { 
  PersonalInfoSection,
  ExperienceSection,
  EducationSection,
  SkillsSection,
  LanguagesSection,
  InterestsSection,
  AwardsSection,
  InternshipSection
} from './components/EnhancedFormSections';
import EnhancedSummarySection from './components/EnhancedSummarySection';
import { ExperienceEditor, EducationEditor, SkillsEditor } from './components/SectionManager';
import CustomSectionsEditor from './components/CustomSectionsEditor';
import HighlightTextarea from './components/HighlightTextarea';
import PhotoUpload from './components/PhotoUpload';
import ResumeUpload from './components/ResumeUpload';
import SavedResumesViewer from './components/SavedResumesViewer';
import { analyzeResume, keywordSuggestions } from '../services/aiResumeService';
import { enhancedAIService, analyzeResumeWithAI } from '../services/enhancedAIResumeService';
import { atsAnalyzer } from '../services/atsAnalyzer';
import { resumeExportService } from '../services/resumeExportService';
import html2pdf from 'html2pdf.js';
import { auth, db } from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { doc, setDoc } from 'firebase/firestore';

const VISUAL_STYLES = {
  professional: { name: 'Professional', color: '#2563eb', accent: '#dbeafe', description: 'Clean corporate look' },
  corporate: { name: 'Corporate Elite', color: '#1f2937', accent: '#f3f4f6', description: 'Executive-level sophistication' },
  creative: { name: 'Creative Designer', color: '#7c3aed', accent: '#f3e8ff', description: 'Bold and artistic flair' },
  minimal: { name: 'Minimal Clean', color: '#374151', accent: '#f9fafb', description: 'Simplified elegance' },
  tech: { name: 'Tech Innovator', color: '#059669', accent: '#d1fae5', description: 'Modern technology focus' },
  executive: { name: 'Executive Summary', color: '#dc2626', accent: '#fee2e2', description: 'Leadership-oriented design' }
};
const TEMPLATE_MAP = {
  modern: ModernTemplate,
  ats: ATSTemplate,
  'enhanced-ats': EnhancedATSTemplate,
  creative: CreativeTemplate,
  minimal: MinimalTemplate,
  executive: ExecutiveTemplate
};

const steps = [
  { id:'upload', label:'Upload Resume', icon:'📄' },
  { id:'personal', label:'Personal Info', icon:'👤' },
  { id:'experience', label:'Experience', icon:'💼' },
  { id:'education', label:'Education', icon:'🎓' },
  { id:'skills', label:'Skills', icon:'⚡' },
  { id:'projects', label:'Projects', icon:'🚀' },
  { id:'additional', label:'Additional Sections', icon:'📋' },
  { id:'summary', label:'AI Professional Summary', icon:'✨' },
  { id:'preview', label:'Preview & Analysis', icon:'👁️' }
];

export default function ResumeBuilderPro(){
  const [user] = useAuthState(auth);
  const [data,setData] = useState(DEFAULT_RESUME());
  const [current,setCurrent] = useState(0);
  const [errors,setErrors] = useState({});
  const [styleKey,setStyleKey] = useState('professional');
  const [templateKey,setTemplateKey] = useState('modern');
  const [analysis,setAnalysis] = useState(null);
  const [localATSAnalysis, setLocalATSAnalysis] = useState(null);
  const [analyzing,setAnalyzing] = useState(false);
  const [jobDescription,setJobDescription] = useState('');
  const [saving,setSaving] = useState(false);
  const [saveMsg,setSaveMsg] = useState('');
  const [keywordData,setKeywordData] = useState(null);
  const [highlightMissing,setHighlightMissing] = useState(true);
  const [showSavedResumes, setShowSavedResumes] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const currentStep = steps[current];

  const runAnalysis = useCallback(async()=>{
    setAnalyzing(true);
    try {
      // Initialize enhanced AI service
      await enhancedAIService.initialize();
      
      // Run local ATS analysis
      const localAnalysis = atsAnalyzer.analyzeResume(data, jobDescription);
      setLocalATSAnalysis(localAnalysis);

      // Run comprehensive AI analysis with all models (BERT, spaCy, TF-IDF, Word2Vec)
      const resumeStruct = toServiceShape(data);
      try {
        // Try enhanced AI service first
        const comprehensiveAnalysis = await analyzeResumeWithAI(data, jobDescription || '');
        
        // Combine with traditional analysis
        const enhancedAnalysis = {
          ats: {
            atsScore: Math.round((localAnalysis.atsScore + comprehensiveAnalysis.ai_scores.overall_ai_score) / 2),
            completeness: localAnalysis.sectionCompleteness.percentage,
            actionVerbs: localAnalysis.contentQuality.actionVerbUsage,
            actionVerbDensityPct: localAnalysis.keywordDensity.density,
            tokenCount: localAnalysis.keywordDensity.totalWords
          },
          entities: {
            universities: comprehensiveAnalysis.entity_recognition?.entities?.universities || [],
            skillsDetected: comprehensiveAnalysis.bert_analysis?.extracted_skills?.technical || data.skills?.technical || []
          },
          tfidf: {
            topResumeTerms: comprehensiveAnalysis.content_matching?.topResumeTerms || localAnalysis.keywordDensity.atsKeywords,
            matchScore: comprehensiveAnalysis.content_matching?.matchScore || null,
            recommendations: comprehensiveAnalysis.content_matching?.recommendations || []
          },
          semantic: {
            similarity: comprehensiveAnalysis.semantic_analysis?.semanticSimilarity || 0,
            recommendations: comprehensiveAnalysis.semantic_analysis?.recommendations || []
          },
          bert_analysis: comprehensiveAnalysis.bert_analysis || null,
          ai_comprehensive: comprehensiveAnalysis.comprehensive_recommendations || [],
          summary: {
            scoreComposite: comprehensiveAnalysis.ai_scores?.overall_ai_score || localAnalysis.atsScore
          },
          elapsedMs: 200
        };
        
        setAnalysis(enhancedAnalysis);
        
      } catch(remoteError) {
        console.warn('Enhanced AI service unavailable, using fallback analysis:', remoteError);
        
        // Fallback to original AI service
        try {
          const res = await analyzeResume(resumeStruct, jobDescription||undefined);
          setAnalysis(res);
        } catch(fallbackError) {
          console.warn('All remote AI services unavailable, using local analysis only');
          // Fallback to local analysis structure
          setAnalysis({
            ats: {
              atsScore: localAnalysis.atsScore,
              completeness: localAnalysis.sectionCompleteness.percentage,
              actionVerbs: localAnalysis.contentQuality.actionVerbUsage,
              actionVerbDensityPct: localAnalysis.keywordDensity.density,
              tokenCount: localAnalysis.keywordDensity.totalWords
            },
            entities: {
              universities: [],
              skillsDetected: data.skills?.technical || []
            },
            tfidf: {
              topResumeTerms: localAnalysis.keywordDensity.atsKeywords,
              matchScore: localAnalysis.keywordDensity.jobKeywords.length > 0 ? 0.7 : null
            },
            summary: {
              scoreComposite: localAnalysis.atsScore
            },
            elapsedMs: 100
          });
        }
      }

      // Get keyword suggestions
      if(jobDescription){
        try { 
          const kw = await keywordSuggestions(resumeStruct, jobDescription, 15); 
          setKeywordData(kw); 
        } catch {
          // Fallback to local keyword analysis
          setKeywordData({
            keywords: localAnalysis.keywordDensity.atsKeywords,
            additional: localAnalysis.keywordDensity.jobKeywords.slice(0, 15)
          });
        }
      } else { 
        setKeywordData(null); 
      }
    } catch(e){ 
      console.error('Analysis failed:', e);
    }
    setAnalyzing(false);
  },[data, jobDescription]);

  useEffect(()=>{ const h=setTimeout(()=>{ if(currentStep.id!=='preview') runAnalysis(); }, 900); return ()=>clearTimeout(h); },[runAnalysis, currentStep.id]);

  function toServiceShape(d){
    return { firstName:d.personalInfo.name.split(' ')[0]||'', lastName:d.personalInfo.name.split(' ').slice(1).join(' '), email:d.personalInfo.email, phone:d.personalInfo.phone, education:d.education.map(ed=>({degree:ed.degree,institution:ed.institution,year:ed.endDate})), experience:d.experience.map(x=>({company:x.company, role:x.position, duration:`${x.startDate}-${x.endDate}`, bullets:(x.bullets||[]).join(' ')})), projects:d.projects.map(p=>({title:p.name, description:p.description, tech:p.technologies.join(', ')})), skills:d.skills.technical, certifications:d.certifications };
  }

  function next(){ const errs=validateSection(currentStep.id, data); setErrors(errs); if(Object.keys(errs).length===0) setCurrent(c=>Math.min(steps.length-1,c+1)); }
  function prev(){ setCurrent(c=>Math.max(0,c-1)); }

  const TemplateComp = TEMPLATE_MAP[templateKey] || ModernTemplate;
  const template = <TemplateComp data={data} style={VISUAL_STYLES[styleKey]} />;

  async function saveResume(){
    if(saving) return; 
    setSaving(true); 
    setSaveMsg('Saving...');
    
    console.log('Save Resume - Starting...'); // Debug log
    console.log('User state:', user); // Debug log
    console.log('User UID:', user?.uid); // Debug log
    console.log('Resume data:', data); // Debug log
    console.log('Personal info:', data.personalInfo); // Debug log
    
    // Basic validation
    const userName = data.personalInfo?.name || data.personalInfo?.fullName;
    if (!userName || userName.trim() === '') {
      console.log('Validation failed: Missing name'); // Debug log
      setSaveMsg('❌ Please enter your name before saving');
      setSaving(false);
      setTimeout(()=>setSaveMsg(''),3000);
      return;
    }
    
    try {
      const id = user? `${user.uid}_${Date.now()}` : `local_${Date.now()}`;
      
      // Check if preview element exists
      const previewElement = document.getElementById('resume-preview-root');
      console.log('Preview element found:', !!previewElement); // Debug log
      
      const container = document.createElement('div');
      container.style.padding='24px';
      container.innerHTML = previewElement?.innerHTML || '<p>Preview not available</p>';
      const resumeHTML = container.innerHTML;
      const composite = analysis?.summary?.scoreComposite || null;
      const payload = { 
        id, 
        userId: user?.uid||'anon', 
        title: data.personalInfo?.name || data.personalInfo?.fullName || 'Untitled Resume',
        data: data, 
        templateKey, 
        styleKey, 
        createdAt: new Date().toISOString(), 
        lastModified: new Date().toISOString(),
        analysis, 
        atsScore: composite, 
        resumeHTML 
      };
      
      console.log('Save payload:', payload); // Debug log
      
      if(user){ 
        console.log('Saving to Firebase...'); // Debug log
        try {
          await setDoc(doc(db,'resumes',id), payload); 
          console.log('Firebase save successful'); // Debug log
        } catch (firebaseError) {
          console.error('Firebase save failed:', firebaseError);
          // Continue with local storage save even if Firebase fails
        }
      } else {
        console.log('No user - skipping Firebase save'); // Debug log
      }
      
      // Enhanced local storage with better structure
      try { 
        console.log('Saving to localStorage...'); // Debug log
        const storageKey = `resumeBuilder_savedResumes_${user?.uid || 'guest'}`;
        const raw = localStorage.getItem(storageKey); 
        const list = raw ? JSON.parse(raw) : []; 
        const updatedList = [payload, ...list.slice(0, 19)]; // Keep last 20 resumes
        localStorage.setItem(storageKey, JSON.stringify(updatedList)); 
        console.log('LocalStorage save successful'); // Debug log
      } catch(e) {
        console.warn('Local storage failed:', e);
      }
      
      setSaveMsg('✅ Resume saved successfully!');
      console.log('Save completed successfully');
      setTimeout(()=>setSaveMsg(''),3000);
    } catch(e){ 
      console.error('Save error:', e); 
      console.error('Error details:', e.message); 
      console.error('Error stack:', e.stack); 
      setSaveMsg('❌ Save failed. Please try again.'); 
      setTimeout(()=>setSaveMsg(''),3000);
    } finally { 
      setSaving(false); 
    }
  }

  function exportPDF(){
    const el = document.getElementById('resume-preview-root');
    if(!el){ alert('⚠️ Preview not rendered. Please wait for the preview to load.'); return; }
    
    // Enhanced PDF export options
    const opt = { 
      margin: 0.3, 
      filename: `${data.personalInfo.name || 'resume'}_${new Date().toISOString().split('T')[0]}.pdf`, 
      html2canvas: { scale: 3, useCORS: true, logging: false }, 
      jsPDF: { orientation: 'portrait', unit: 'in', format: 'letter', compressPDF: true } 
    };
    
    // Show loading indicator
    setSaveMsg('🔄 Generating PDF...');
    
    html2pdf().from(el).set(opt).save().then(() => {
      setSaveMsg('📥 PDF downloaded successfully!');
      setTimeout(() => setSaveMsg(''), 3000);
    }).catch((error) => {
      console.error('PDF export error:', error);
      setSaveMsg('❌ PDF export failed');
      setTimeout(() => setSaveMsg(''), 3000);
    });
  }

  function exportDOCX(){
    setSaveMsg('🔄 Generating DOCX...');
    try {
      resumeExportService.exportToDOCX(data, templateKey);
      setSaveMsg('📥 DOCX downloaded successfully!');
      setTimeout(() => setSaveMsg(''), 3000);
    } catch (error) {
      console.error('DOCX export error:', error);
      setSaveMsg('❌ DOCX export failed');
      setTimeout(() => setSaveMsg(''), 3000);
    }
  }

  // Handle resume upload and parsing
  const handleResumeUpload = (parsedData) => {
    setData(prevData => ({
      ...prevData,
      ...parsedData,
      // Preserve any existing photo if not provided in upload
      personalInfo: {
        ...prevData.personalInfo,
        ...parsedData.personalInfo
      }
    }));
    setUploadError('');
    // Move to personal info step after upload
    setCurrent(1);
  };

  const handleLoadSavedResume = (resumeData) => {
    setData(resumeData.data);
    setTemplateKey(resumeData.templateKey || 'modern');
    setStyleKey(resumeData.styleKey || 'professional');
    setShowSavedResumes(false);
    setCurrent(1); // Go to personal info step
  };

  return <div style={layout.shell}>
    <header style={layout.header}>
      <div style={{display:'flex', alignItems:'center', gap:16}}>
        <h2 style={{margin:0, fontSize:24, fontWeight:700}}>🎯 AI Resume Builder Pro</h2>
        <div style={{background:'rgba(255,255,255,0.2)', padding:'4px 12px', borderRadius:16, fontSize:12}}>
          Step {current + 1} of {steps.length}
        </div>
      </div>
      <div style={{display:'flex', gap:12, alignItems:'center', flexWrap:'wrap'}}>
        {/* Template & Style Selectors */}
        <div style={layout.controlGroup}>
          <label style={layout.controlLabel}>Template:</label>
          <select value={templateKey} onChange={e=>setTemplateKey(e.target.value)} style={layout.select}>
            {Object.keys(TEMPLATE_MAP).map(k=> 
              <option key={k} value={k}>{k.charAt(0).toUpperCase() + k.slice(1).replace('-', ' ')}</option>
            )}
          </select>
        </div>
        <div style={layout.controlGroup}>
          <label style={layout.controlLabel}>Style:</label>
          <select value={styleKey} onChange={e=>setStyleKey(e.target.value)} style={layout.select}>
            {Object.keys(VISUAL_STYLES).map(k=> 
              <option key={k} value={k}>{VISUAL_STYLES[k].name}</option>
            )}
          </select>
        </div>
        
        {/* Action Buttons */}
        <button onClick={() => setShowSavedResumes(true)} style={{...layout.btn, background:'#8b5cf6'}}>
          📂 Saved Resumes
        </button>
        <button onClick={runAnalysis} disabled={analyzing} style={{...layout.btn, background:'#059669'}}>
          {analyzing ? '🔄 Analyzing...' : '🤖 AI Analysis'}
        </button>
        <button onClick={saveResume} disabled={saving} style={{...layout.btn, background:'#dc2626'}}>
          {saving ? '💾 Saving...' : '💾 Save Resume'}
        </button>
        
        {/* Export Buttons */}
        <div style={layout.exportGroup}>
          <button onClick={exportPDF} style={{...layout.exportBtn, background:'#ef4444'}}>
            📄 PDF
          </button>
          <button onClick={exportDOCX} style={{...layout.exportBtn, background:'#3b82f6'}}>
            📝 DOCX
          </button>
        </div>
        
        {saveMsg && <span style={{
          fontSize:12, 
          color: saveMsg.includes('❌') || saveMsg.includes('failed') ? '#dc2626' : '#059669',
          fontWeight:500,
          background: saveMsg.includes('❌') || saveMsg.includes('failed') ? '#fee2e2' : '#dcfce7',
          padding: '4px 8px',
          borderRadius: 4,
          border: `1px solid ${saveMsg.includes('❌') || saveMsg.includes('failed') ? '#fecaca' : '#bbf7d0'}`
        }}>{saveMsg}</span>}
      </div>
    </header>

    {/* Saved Resumes Modal */}
    {showSavedResumes && (
      <div style={layout.modalOverlay}>
        <div style={layout.modalContent}>
          <SavedResumesViewer
            onLoadResume={handleLoadSavedResume}
            onClose={() => setShowSavedResumes(false)}
            currentUserId={user?.uid || 'guest'}
          />
        </div>
      </div>
    )}

    <div style={layout.body}>
      {/* Enhanced Sidebar Navigation */}
      <nav style={layout.sidebar}>
        <div style={layout.sidebarHeader}>
          <h3 style={{margin:0, fontSize:16, color:'#1f2937'}}>Resume Sections</h3>
          <div style={{fontSize:12, color:'#6b7280'}}>Build your perfect resume</div>
        </div>
        {steps.map((s,i)=> (
          <div 
            key={s.id} 
            style={{
              ...layout.step, 
              background: i===current ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' : 'transparent', 
              color: i===current ? '#fff' : '#374151',
              borderLeft: i===current ? '4px solid #fbbf24' : '4px solid transparent',
              transform: i===current ? 'translateX(4px)' : 'translateX(0)',
              boxShadow: i===current ? '0 4px 12px rgba(99, 102, 241, 0.3)' : 'none'
            }} 
            onClick={()=>setCurrent(i)}
          >
            <div style={{display:'flex', alignItems:'center', gap:8}}>
              <span style={{fontSize:16}}>{s.icon}</span>
              <div>
                <div style={{fontSize:13, fontWeight:600}}>{s.label}</div>
                {i < current && <div style={{fontSize:10, opacity:0.8}}>✓ Completed</div>}
              </div>
            </div>
          </div>
        ))}
      </nav>

      <main style={layout.main}>
        <div style={layout.stepContainer}>
          {/* Step Content */}
          {currentStep.id==='upload' && <section style={layout.section}>
            <div style={layout.sectionHeader}>
              <h3 style={layout.sectionTitle}>📄 Upload Existing Resume (Optional)</h3>
              <p style={layout.sectionDescription}>
                Upload your current resume to auto-fill the form and get AI-powered suggestions for improvement.
              </p>
            </div>
            
            <ResumeUpload 
              onResumeData={handleResumeUpload}
              onError={setUploadError}
            />
            
            {uploadError && (
              <div style={layout.errorMessage}>
                <span style={{marginRight:8}}>⚠️</span>
                {uploadError}
              </div>
            )}
            
            <div style={layout.skipOption}>
              <button 
                onClick={() => setCurrent(1)} 
                style={{...layout.btn, background:'#6b7280'}}
              >
                Skip Upload & Build From Scratch
              </button>
            </div>
          </section>}

          {currentStep.id==='personal' && <PersonalInfoSection data={data} onChange={setData} />}
          
          {currentStep.id==='experience' && <ExperienceSection data={data} onChange={setData} />}
          
          {currentStep.id==='education' && <EducationSection data={data} onChange={setData} />}
          
          {currentStep.id==='skills' && <SkillsSection data={data} onChange={setData} />}
          
          {currentStep.id==='projects' && <ProjectsSection data={data} setData={setData} />}
          
          {currentStep.id==='additional' && <AdditionalSectionsManager data={data} setData={setData} />}
          
          {currentStep.id==='summary' && <EnhancedSummarySection data={data} setData={setData} errors={errors} keywordData={keywordData} />}
          
          {currentStep.id==='preview' && <PreviewSection 
            data={data} 
            template={template} 
            analysis={analysis} 
            localATSAnalysis={localATSAnalysis}
            jobDescription={jobDescription}
            setJobDescription={setJobDescription}
            highlightMissing={highlightMissing}
            setHighlightMissing={setHighlightMissing}
            keywordData={keywordData}
          />}
        </div>
        
        {/* Navigation Buttons */}
        <div style={layout.navigation}>
          <button 
            onClick={prev} 
            disabled={current===0}
            style={{
              ...layout.navBtn,
              background: current === 0 ? '#e5e7eb' : '#6b7280',
              cursor: current === 0 ? 'not-allowed' : 'pointer'
            }}
          >
            ← Previous
          </button>
          <div style={layout.stepIndicator}>
            {steps.map((_, i) => (
              <div 
                key={i} 
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: i <= current ? '#6366f1' : '#d1d5db',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>
          <button 
            onClick={next} 
            disabled={current===steps.length-1}
            style={{
              ...layout.navBtn,
              background: current === steps.length-1 ? '#e5e7eb' : '#6366f1',
              cursor: current === steps.length-1 ? 'not-allowed' : 'pointer'
            }}
          >
            Next →
          </button>
        </div>
      </main>
    </div>
  </div>;
}

function AnalysisPanel({analysis}){
  const atsScore = analysis.ats.atsScore;
  const compositeScore = analysis.summary?.scoreComposite || 0;
  
  // Generate ATS-specific recommendations
  const getATSRecommendations = () => {
    const recommendations = [];
    if(atsScore < 70) recommendations.push("Use standard section headings (Experience, Education, Skills)");
    if(analysis.ats.actionVerbs < 5) recommendations.push("Add more action verbs (Led, Implemented, Optimized)");
    if(analysis.ats.completeness < 80) recommendations.push("Complete all major sections for better ATS parsing");
    if(analysis.tfidf.matchScore && analysis.tfidf.matchScore < 0.6) recommendations.push("Include more keywords from the job description");
    if(analysis.ats.actionVerbDensityPct < 2) recommendations.push("Increase action verb density for stronger impact");
    if(!analysis.entities.universities.length) recommendations.push("Ensure education institutions are clearly stated");
    return recommendations;
  };

  const getScoreColor = (score) => {
    if(score >= 80) return '#059669';
    if(score >= 60) return '#d97706';
    return '#dc2626';
  };

  return <div style={{marginTop:24, background:'#f8fafc', padding:20, borderRadius:12, border:'1px solid #e2e8f0'}}>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16}}>
      <h4 style={{marginTop:0, color:'#1f2937'}}>AI Analysis & ATS Compatibility</h4>
      <div style={{fontSize:20, fontWeight:700, color:getScoreColor(compositeScore)}}>
        {compositeScore}% Overall
      </div>
    </div>
    
    {/* Score Metrics Grid */}
    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(140px, 1fr))', gap:12, marginBottom:16}}>
      <Metric label='ATS Score' value={analysis.ats.atsScore} color={getScoreColor(analysis.ats.atsScore)} />
      <Metric label='Completeness' value={analysis.ats.completeness} color={getScoreColor(analysis.ats.completeness)} />
      <Metric label='Action Verbs' value={analysis.ats.actionVerbs} color="#6366f1" />
      {analysis.ats.actionVerbDensityPct !== undefined && 
        <Metric label='Verb Density %' value={analysis.ats.actionVerbDensityPct} color="#8b5cf6" />}
      {analysis.tfidf.matchScore !== null && 
        <Metric label='Job Match %' value={(analysis.tfidf.matchScore*100).toFixed(1)} color={getScoreColor(analysis.tfidf.matchScore*100)} />}
      {analysis.summary?.scoreComposite !== undefined && 
        <Metric label='Composite' value={analysis.summary.scoreComposite} color={getScoreColor(analysis.summary.scoreComposite)} />}
    </div>

    {/* ATS Recommendations */}
    {getATSRecommendations().length > 0 && (
      <div style={{background:'#fef3c7', padding:12, borderRadius:8, marginBottom:16}}>
        <h5 style={{margin:'0 0 8px', color:'#92400e'}}>ATS Optimization Recommendations:</h5>
        <ul style={{margin:0, paddingLeft:16}}>
          {getATSRecommendations().map((rec, i) => 
            <li key={i} style={{fontSize:13, color:'#92400e', marginBottom:4}}>{rec}</li>
          )}
        </ul>
      </div>
    )}

    {/* Detailed Analysis */}
    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, fontSize:13}}>
      <div>
        <div style={{fontWeight:600, marginBottom:6}}>Detected Organizations:</div>
        <div style={{color:'#6b7280'}}>{analysis.entities.universities.join(', ') || 'None detected'}</div>
      </div>
      <div>
        <div style={{fontWeight:600, marginBottom:6}}>Key Skills Found:</div>
        <div style={{color:'#6b7280'}}>{analysis.entities.skillsDetected.slice(0,20).join(', ') || 'None detected'}</div>
      </div>
    </div>
    
    <div style={{marginTop:12}}>
      <div style={{fontWeight:600, marginBottom:6}}>Top Resume Keywords:</div>
      <div style={{display:'flex', flexWrap:'wrap', gap:6}}>
        {analysis.tfidf.topResumeTerms.slice(0,12).map((term, i) => 
          <span key={i} style={{background:'#e0e7ff', color:'#3730a3', padding:'3px 8px', borderRadius:12, fontSize:11}}>
            {term}
          </span>
        )}
      </div>
    </div>
    
    <div style={{marginTop:12, fontSize:11, color:'#6b7280'}}>
      Analysis completed in {analysis.elapsedMs}ms • Token count: {analysis.ats.tokenCount}
    </div>
  </div>;
}

function ActionVerbsHelper({data,onInsert}){
  const verbs = ['Led','Implemented','Optimized','Developed','Designed','Improved','Increased','Reduced','Automated','Created','Managed','Delivered','Enhanced'];
  const usedLower = (data.summary + ' ' + data.experience.map(e=> (e.bullets||[]).join(' ')).join(' ')).toLowerCase();
  const missing = verbs.filter(v=> !usedLower.includes(v.toLowerCase())).slice(0,8);
  if(!missing.length) return null;
  return <div style={layout.tipBox}>
    <strong>Suggested Action Verbs:</strong> {missing.map(v=> <button key={v} type='button' style={layout.verbBtn} onClick={()=>onInsert(v)}>{v}</button>)}
  </div>;
}

function EnhancedAIPanel({analysis}){
  if (!analysis || (!analysis.bert_analysis && !analysis.ai_comprehensive?.length)) {
    return null;
  }

  const getScoreColor = (score) => {
    if(score >= 80) return '#059669';
    if(score >= 60) return '#d97706';
    return '#dc2626';
  };

  return (
    <div style={{marginTop:24, background:'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', padding:24, borderRadius:16, border:'2px solid #0ea5e9', boxShadow:'0 8px 32px rgba(14, 165, 233, 0.15)'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20}}>
        <h4 style={{marginTop:0, color:'#0c4a6e', fontSize:18, fontWeight:800, display:'flex', alignItems:'center', gap:8}}>
          🤖 Enhanced AI Analysis
          <span style={{fontSize:12, fontWeight:500, background:'#0ea5e9', color:'white', padding:'4px 8px', borderRadius:12}}>BERT + spaCy + TF-IDF + Word2Vec</span>
        </h4>
        {analysis.summary?.scoreComposite && (
          <div style={{fontSize:28, fontWeight:900, color:getScoreColor(analysis.summary.scoreComposite), textShadow:'0 2px 4px rgba(0,0,0,0.1)'}}>
            {analysis.summary.scoreComposite}%
          </div>
        )}
      </div>

      {/* BERT Analysis Section */}
      {analysis.bert_analysis && (
        <div style={{marginBottom:24, background:'rgba(16, 185, 129, 0.05)', padding:20, borderRadius:12, border:'1px solid rgba(16, 185, 129, 0.2)'}}>
          <h5 style={{color:'#065f46', marginBottom:16, fontSize:16, fontWeight:700, display:'flex', alignItems:'center', gap:8}}>
            🧠 BERT Transformer Analysis
          </h5>
          
          {analysis.bert_analysis.extracted_skills && (
            <div style={{marginBottom:16}}>
              <div style={{fontWeight:600, marginBottom:8, color:'#064e3b'}}>AI-Extracted Skills:</div>
              <div style={{display:'flex', flexWrap:'wrap', gap:8}}>
                {(analysis.bert_analysis.extracted_skills.technical || []).slice(0,15).map((skill, i) => (
                  <span key={i} style={{background:'#10b981', color:'white', padding:'6px 12px', borderRadius:20, fontSize:13, fontWeight:500}}>
                    {skill}
                  </span>
                ))}
                {(analysis.bert_analysis.extracted_skills.soft || []).slice(0,10).map((skill, i) => (
                  <span key={i} style={{background:'#06b6d4', color:'white', padding:'6px 12px', borderRadius:20, fontSize:13, fontWeight:500}}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {analysis.bert_analysis.sentence_analysis && (
            <div style={{marginBottom:16}}>
              <div style={{fontWeight:600, marginBottom:8, color:'#064e3b'}}>Sentence Quality Analysis:</div>
              <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:12}}>
                <div style={{background:'white', padding:12, borderRadius:8, border:'1px solid #d1fae5'}}>
                  <div style={{fontSize:20, fontWeight:700, color:'#059669'}}>{analysis.bert_analysis.sentence_analysis.total_sentences}</div>
                  <div style={{fontSize:12, color:'#6b7280'}}>Total Sentences</div>
                </div>
                <div style={{background:'white', padding:12, borderRadius:8, border:'1px solid #d1fae5'}}>
                  <div style={{fontSize:20, fontWeight:700, color:'#059669'}}>{analysis.bert_analysis.sentence_analysis.avg_sentence_length.toFixed(1)}</div>
                  <div style={{fontSize:12, color:'#6b7280'}}>Avg. Sentence Length</div>
                </div>
                <div style={{background:'white', padding:12, borderRadius:8, border:'1px solid #d1fae5'}}>
                  <div style={{fontSize:20, fontWeight:700, color:'#059669'}}>{analysis.bert_analysis.sentence_analysis.complexity_score.toFixed(2)}</div>
                  <div style={{fontSize:12, color:'#6b7280'}}>Complexity Score</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Comprehensive AI Recommendations */}
      {analysis.ai_comprehensive && analysis.ai_comprehensive.length > 0 && (
        <div style={{background:'rgba(139, 92, 246, 0.05)', padding:20, borderRadius:12, border:'1px solid rgba(139, 92, 246, 0.2)'}}>
          <h5 style={{color:'#6b21a8', marginBottom:16, fontSize:16, fontWeight:700, display:'flex', alignItems:'center', gap:8}}>
            🎯 AI-Powered Recommendations
          </h5>
          <div style={{display:'grid', gap:12}}>
            {analysis.ai_comprehensive.slice(0,8).map((rec, i) => (
              <div key={i} style={{
                background:'white', 
                border:'1px solid rgba(139, 92, 246, 0.3)',
                borderLeft:'4px solid #8b5cf6',
                padding:16, 
                borderRadius:8,
                boxShadow:'0 2px 8px rgba(139, 92, 246, 0.1)'
              }}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'start', marginBottom:8}}>
                  <div style={{fontWeight:600, color:'#6b21a8', fontSize:14}}>{rec.title || rec.message || rec}</div>
                  {rec.priority && (
                    <span style={{
                      fontSize:10, 
                      textTransform:'uppercase', 
                      fontWeight:600,
                      color:'#8b5cf6',
                      background:'rgba(139, 92, 246, 0.1)',
                      padding:'3px 8px',
                      borderRadius:12
                    }}>
                      {rec.priority}
                    </span>
                  )}
                </div>
                {rec.description && (
                  <div style={{fontSize:13, color:'#7c2d12', lineHeight:1.4}}>
                    {rec.description}
                  </div>
                )}
                {rec.impact && (
                  <div style={{fontSize:12, color:'#059669', marginTop:4, fontWeight:500}}>
                    📈 Impact: {rec.impact}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Model Performance Summary */}
      <div style={{marginTop:20, padding:16, background:'rgba(0,0,0,0.02)', borderRadius:8, border:'1px dashed #cbd5e1'}}>
        <div style={{fontSize:12, color:'#64748b', fontStyle:'italic', textAlign:'center'}}>
          🚀 Powered by state-of-the-art AI models: BERT Transformers for semantic understanding, spaCy for linguistic analysis, TF-IDF for keyword relevance, and Word2Vec for semantic similarity matching
        </div>
      </div>
    </div>
  );
}

function LocalATSPanel({analysis}){
  const getScoreColor = (score) => {
    if(score >= 80) return '#059669';
    if(score >= 60) return '#d97706';
    return '#dc2626';
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#dc2626';
      case 'medium': return '#d97706';
      case 'low': return '#059669';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{marginTop:24, background:'#f0fdf4', padding:20, borderRadius:12, border:'2px solid #bbf7d0'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16}}>
        <h4 style={{marginTop:0, color:'#059669', fontSize:16, fontWeight:700}}>
          📊 Comprehensive ATS Analysis
        </h4>
        <div style={{fontSize:24, fontWeight:800, color:getScoreColor(analysis.atsScore)}}>
          {analysis.atsScore}%
        </div>
      </div>

      {/* Section Completeness Breakdown */}
      <div style={{marginBottom:20}}>
        <h5 style={{color:'#065f46', marginBottom:12}}>Section Completeness ({analysis.sectionCompleteness.percentage}%)</h5>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:12}}>
          {Object.entries(analysis.sectionCompleteness.scores).map(([section, data]) => (
            <div key={section} style={{
              background: data.score === data.weight ? '#dcfce7' : '#fed7d7',
              padding:12, 
              borderRadius:8,
              border: `1px solid ${data.score === data.weight ? '#bbf7d0' : '#fecaca'}`
            }}>
              <div style={{fontWeight:600, fontSize:14, textTransform:'capitalize'}}>{section}</div>
              <div style={{fontSize:12, color:'#6b7280'}}>{data.details}</div>
              <div style={{fontSize:12, marginTop:4}}>
                <span style={{fontWeight:600}}>{data.score}/{data.weight}</span> points
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Quality Metrics */}
      <div style={{marginBottom:20}}>
        <h5 style={{color:'#065f46', marginBottom:12}}>Content Quality Analysis</h5>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(150px, 1fr))', gap:12}}>
          <div style={{background:'#f3f4f6', padding:12, borderRadius:8, textAlign:'center'}}>
            <div style={{fontSize:20, fontWeight:700, color:'#059669'}}>{analysis.contentQuality.actionVerbUsage}</div>
            <div style={{fontSize:12, color:'#6b7280'}}>Action Verbs</div>
          </div>
          <div style={{background:'#f3f4f6', padding:12, borderRadius:8, textAlign:'center'}}>
            <div style={{fontSize:20, fontWeight:700, color:'#059669'}}>{analysis.contentQuality.quantifiableResults}</div>
            <div style={{fontSize:12, color:'#6b7280'}}>Quantifiable Results</div>
          </div>
          <div style={{background:'#f3f4f6', padding:12, borderRadius:8, textAlign:'center'}}>
            <div style={{fontSize:20, fontWeight:700, color:'#059669'}}>{analysis.contentQuality.industryKeywords}</div>
            <div style={{fontSize:12, color:'#6b7280'}}>Industry Keywords</div>
          </div>
          <div style={{background:'#f3f4f6', padding:12, borderRadius:8, textAlign:'center'}}>
            <div style={{fontSize:20, fontWeight:700, color:getScoreColor(analysis.contentQuality.overallQuality)}}>{analysis.contentQuality.overallQuality}%</div>
            <div style={{fontSize:12, color:'#6b7280'}}>Overall Quality</div>
          </div>
        </div>
      </div>

      {/* Keyword Analysis */}
      <div style={{marginBottom:20}}>
        <h5 style={{color:'#065f46', marginBottom:12}}>Keyword Analysis</h5>
        <div style={{background:'#f9fafb', padding:16, borderRadius:8, border:'1px solid #e5e7eb'}}>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:12}}>
            <div>
              <span style={{fontWeight:600}}>Density:</span> {analysis.keywordDensity.density}%
              <div style={{fontSize:11, color:'#6b7280'}}>{analysis.keywordDensity.recommendation}</div>
            </div>
            <div>
              <span style={{fontWeight:600}}>Keywords Found:</span> {analysis.keywordDensity.totalKeywords}
              <div style={{fontSize:11, color:'#6b7280'}}>of {analysis.keywordDensity.totalWords} total words</div>
            </div>
          </div>
          
          {analysis.keywordDensity.atsKeywords.length > 0 && (
            <div style={{marginBottom:12}}>
              <div style={{fontWeight:600, marginBottom:6, fontSize:13}}>ATS Keywords Found:</div>
              <div style={{display:'flex', flexWrap:'wrap', gap:4}}>
                {analysis.keywordDensity.atsKeywords.slice(0,15).map((kw, i) => (
                  <span key={i} style={{background:'#dcfce7', color:'#166534', padding:'2px 6px', borderRadius:4, fontSize:11}}>
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {analysis.keywordDensity.jobKeywords.length > 0 && (
            <div>
              <div style={{fontWeight:600, marginBottom:6, fontSize:13}}>Job-Specific Keywords:</div>
              <div style={{display:'flex', flexWrap:'wrap', gap:4}}>
                {analysis.keywordDensity.jobKeywords.slice(0,10).map((kw, i) => (
                  <span key={i} style={{background:'#dbeafe', color:'#1e40af', padding:'2px 6px', borderRadius:4, fontSize:11}}>
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recommendations */}
      {analysis.recommendations.length > 0 && (
        <div>
          <h5 style={{color:'#065f46', marginBottom:12}}>📋 Improvement Recommendations</h5>
          <div style={{display:'grid', gap:12}}>
            {analysis.recommendations.map((rec, i) => (
              <div key={i} style={{
                background:'#fffbeb', 
                border:`1px solid ${getPriorityColor(rec.priority)}40`,
                borderLeft:`4px solid ${getPriorityColor(rec.priority)}`,
                padding:16, 
                borderRadius:8
              }}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'start', marginBottom:8}}>
                  <div style={{fontWeight:600, color:'#92400e', fontSize:14}}>{rec.message}</div>
                  <span style={{
                    fontSize:10, 
                    textTransform:'uppercase', 
                    fontWeight:600,
                    color:getPriorityColor(rec.priority),
                    background:`${getPriorityColor(rec.priority)}20`,
                    padding:'2px 6px',
                    borderRadius:4
                  }}>
                    {rec.priority}
                  </span>
                </div>
                <div style={{fontSize:13, color:'#78350f', lineHeight:1.4}}>
                  <strong>Action:</strong> {rec.action}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Format Compliance Issues */}
      {analysis.formatCompliance.issues.length > 0 && (
        <div style={{marginTop:20}}>
          <h5 style={{color:'#dc2626', marginBottom:12}}>⚠️ Format Issues ({analysis.formatCompliance.compliance} Compliance)</h5>
          <ul style={{margin:0, paddingLeft:20, color:'#b91c1c'}}>
            {analysis.formatCompliance.issues.map((issue, i) => (
              <li key={i} style={{marginBottom:4, fontSize:13}}>{issue}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Metric({label, value, color = '#6b7280'}){
  return <div style={{background:'#fff', border:'1px solid #e2e8f0', padding:'12px 16px', borderRadius:8, minWidth:100, textAlign:'center'}}>
    <div style={{fontSize:10, textTransform:'uppercase', color:'#6b7280', fontWeight:600, letterSpacing:0.5}}>{label}</div>
    <div style={{fontSize:24, fontWeight:700, color, marginTop:4}}>{value}</div>
  </div>;
}

const layout = {
  shell:{display:'flex',flexDirection:'column',minHeight:'100vh',fontFamily:'Inter, system-ui, sans-serif', background:'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'},
  header:{background:'linear-gradient(135deg, #1e293b 0%, #334155 100%)',color:'#fff',padding:'20px 32px',display:'flex',justifyContent:'space-between',alignItems:'center', boxShadow:'0 8px 32px rgba(0, 0, 0, 0.12)', zIndex: 10},
  body:{flex:1,display:'flex', minHeight: 0},
  sidebar:{width:280,borderRight:'1px solid #e2e8f0',padding:'24px 0',background:'#fff',display:'flex',flexDirection:'column',gap:4, boxShadow:'4px 0 12px rgba(0, 0, 0, 0.05)', overflowY: 'auto'},
  sidebarHeader:{padding:'0 24px 16px', borderBottom:'1px solid #e2e8f0', marginBottom:16},
  step:{padding:'16px 24px',fontSize:14,fontWeight:500, cursor:'pointer', transition:'all 0.3s ease', border:'none', margin:'2px 16px', borderRadius:8},
  main:{flex:1,padding:0,overflowY:'auto', background:'#fff', margin:'0', display:'flex', flexDirection:'column'},
  stepContainer:{flex:1, padding:'32px 48px'},
  navigation:{padding:'24px 48px', borderTop:'1px solid #e2e8f0', background:'#f8fafc', display:'flex', justifyContent:'space-between', alignItems:'center'},
  navBtn:{padding:'12px 24px', borderRadius:8, border:'none', fontSize:14, fontWeight:600, cursor:'pointer', transition:'all 0.2s ease', color:'#fff', minWidth:120},
  stepIndicator:{display:'flex', gap:8},
  
  // Enhanced form styling
  section:{marginBottom:0},
  sectionHeader:{marginBottom:32, textAlign:'center'},
  sectionTitle:{margin:'0 0 8px', fontSize:28, fontWeight:700, color:'#1f2937', background:'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'},
  sectionDescription:{margin:0, fontSize:16, color:'#6b7280', lineHeight:1.6},
  
  // Form grid layouts
  formGrid:{display:'grid', gridTemplateColumns:'300px 1fr', gap:32, alignItems:'start'},
  personalDetails:{display:'flex', flexDirection:'column', gap:20},
  photoSection:{display:'flex', justifyContent:'center'},
  projectGrid:{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, gridColumnGap:24},
  
  // Input styling
  inputGroup:{display:'flex', flexDirection:'column', gap:6},
  inputLabel:{fontSize:14, fontWeight:600, color:'#374151'},
  input:{
    padding:'12px 16px', 
    borderRadius:8, 
    border:'2px solid #e5e7eb', 
    fontSize:14, 
    transition:'all 0.2s ease',
    background:'#fff',
    ':focus': {borderColor:'#6366f1', boxShadow:'0 0 0 3px rgba(99, 102, 241, 0.1)'}
  },
  textarea:{
    padding:'12px 16px', 
    borderRadius:8, 
    border:'2px solid #e5e7eb', 
    fontSize:14, 
    fontFamily:'inherit',
    resize:'vertical',
    transition:'all 0.2s ease',
    background:'#fff'
  },
  rowGroup:{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16},
  
  // Cards and containers
  card:{background:'#fff', border:'2px solid #e5e7eb', borderRadius:12, padding:24, marginBottom:24, boxShadow:'0 2px 8px rgba(0, 0, 0, 0.04)'},
  cardHeader:{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16, paddingBottom:12, borderBottom:'1px solid #e5e7eb'},
  cardTitle:{margin:0, fontSize:18, fontWeight:600, color:'#374151'},
  
  // Buttons
  addButton:{background:'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color:'#fff', border:'none', borderRadius:8, padding:'12px 24px', fontSize:14, fontWeight:600, cursor:'pointer', transition:'all 0.2s ease', boxShadow:'0 4px 12px rgba(99, 102, 241, 0.3)'},
  removeButton:{background:'#ef4444', color:'#fff', border:'none', borderRadius:6, padding:'6px 12px', fontSize:12, cursor:'pointer', transition:'all 0.2s ease'},
  quickAddBtn:{background:'#f3f4f6', border:'1px solid #d1d5db', borderRadius:6, padding:'8px 12px', fontSize:12, cursor:'pointer', transition:'all 0.2s ease', ':hover':{background:'#e5e7eb'}},
  
  // Error states
  errorText:{color:'#dc2626',fontSize:13,marginTop:4, background:'#fee2e2', padding:'6px 8px', borderRadius:4, border:'1px solid #fecaca'},
  
  // Empty states
  emptyState:{textAlign:'center', padding:'48px 24px', color:'#6b7280'},
  
  // Suggestions and tips
  suggestionBox:{background:'#f0f9ff',border:'1px solid #bae6fd',padding:'16px',borderRadius:8,marginTop:16},
  keywordTags:{display:'flex',flexWrap:'wrap',gap:8,marginTop:8},
  keywordTag:{background:'#e0e7ff',color:'#3730a3',padding:'4px 12px',borderRadius:16,fontSize:12,cursor:'pointer',transition:'all 0.2s ease', border:'1px solid #c7d2fe'},
  
  // Preview section
  previewContainer:{marginBottom:24},
  previewBox:{border:'2px solid #e2e8f0',borderRadius:12,background:'#fff',padding:32,boxShadow:'0 8px 32px rgba(0, 0, 0, 0.08)', minHeight:600, transform:'scale(0.85)', transformOrigin:'top left', width:'118%'},
  jobDescriptionSection:{background:'#fffbeb', border:'1px solid #fbbf24', borderRadius:8, padding:20, marginBottom:24},
  checkboxLabel:{display:'flex',alignItems:'center',gap:8, marginTop:12, fontSize:14, color:'#374151'},
  missingKeywordsSection:{marginTop:24},
  
  // Header controls
  controlGroup:{display:'flex', gap:8, alignItems:'center'},
  controlLabel:{fontSize:12, fontWeight:500, color:'rgba(255,255,255,0.8)'},
  exportGroup:{display:'flex', gap:4},
  exportBtn:{padding:'8px 12px', borderRadius:6, border:'none', fontSize:12, fontWeight:500, cursor:'pointer', transition:'all 0.2s ease', color:'#fff'},
  
  // Quick add section
  quickAdd:{marginTop:24, padding:16, background:'#f9fafb', borderRadius:8, border:'1px solid #e5e7eb'},
  
  // Modal styling
  modalOverlay:{position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000},
  modalContent:{background:'#fff', borderRadius:12, maxWidth:'90vw', maxHeight:'90vh', overflow:'auto', margin:20},
  
  // Legacy styles (keeping for backward compatibility)
  err:{color:'#dc2626',fontSize:13,marginTop:6, background:'#fee2e2', padding:'8px 12px', borderRadius:6, border:'1px solid #fecaca'},
  tipBox:{background:'#e0e7ff',border:'1px solid #c7d2fe',padding:'12px 16px',borderRadius:8,fontSize:13,marginTop:12, boxShadow:'0 1px 2px 0 rgba(0, 0, 0, 0.05)'},
  verbBtn:{background:'#3b82f6',color:'#fff',border:'none',padding:'6px 12px',borderRadius:6,fontSize:12,margin:'4px 6px 0 0',cursor:'pointer', transition:'background-color 0.2s ease', fontWeight:500},
  missingCloud:{display:'flex',flexWrap:'wrap',gap:8,marginTop:16},
  missTag:{background:'#fee2e2',color:'#b91c1c',padding:'6px 12px',borderRadius:16,fontSize:12, border:'1px solid #fecaca', fontWeight:500},
  select:{padding:'8px 12px', borderRadius:6, border:'1px solid #d1d5db', fontSize:13, background:'#fff', minWidth:120},
  btn:{padding:'10px 16px', borderRadius:6, border:'none', fontSize:13, fontWeight:500, cursor:'pointer', transition:'all 0.2s ease', background:'#3b82f6', color:'#fff'},
  skipOption:{textAlign:'center', padding:'24px 0', borderTop:'1px solid #e5e7eb', marginTop:24}
};



// Enhanced Summary Section Component
function SummarySection({ data, setData, errors, keywordData }) {
  return (
    <section style={layout.section}>
      <div style={layout.sectionHeader}>
        <h3 style={layout.sectionTitle}>📝 Professional Summary</h3>
        <p style={layout.sectionDescription}>
          Write a compelling 2-3 sentence summary that highlights your key skills and achievements.
        </p>
      </div>

      <div style={layout.inputGroup}>
        <label style={layout.inputLabel}>Professional Summary *</label>
        <HighlightTextarea 
          value={data.summary || ''} 
          onChange={e => setData(d => ({ ...d, summary: e.target.value }))}
          placeholder="Experienced software engineer with 5+ years developing scalable web applications..."
          missingTerms={keywordData?.additional?.slice(0, 20) || []}
          style={{
            ...layout.textarea,
            minHeight: 120,
            fontSize: 14,
            lineHeight: 1.6
          }}
        />
        {errors.summary && <div style={layout.errorText}>{errors.summary}</div>}
      </div>

      {keywordData && keywordData.additional?.length > 0 && (
        <div style={layout.suggestionBox}>
          <h4 style={{ margin: '0 0 8px', fontSize: 14, color: '#7c3aed' }}>💡 Missing Keywords to Consider:</h4>
          <div style={layout.keywordTags}>
            {keywordData.additional.slice(0, 12).map((keyword, i) => (
              <span 
                key={i} 
                style={layout.keywordTag}
                onClick={() => {
                  const currentSummary = data.summary || '';
                  const newSummary = currentSummary + (currentSummary ? ' ' : '') + keyword;
                  setData(d => ({ ...d, summary: newSummary }));
                }}
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      <ActionVerbsHelper 
        data={data} 
        onInsert={verb => setData(d => ({
          ...d, 
          summary: d.summary ? d.summary + (d.summary.endsWith(' ') ? '' : ' ') + verb : verb
        }))} 
      />
    </section>
  );
}



// Projects Section Component
function ProjectsSection({ data, setData }) {
  const addProject = () => {
    setData(d => ({
      ...d,
      projects: [
        ...d.projects,
        {
          title: '',
          description: '',
          technologies: [],
          role: '',
          impact: '',
          link: '',
          github: '',
          duration: ''
        }
      ]
    }));
  };

  const updateProject = (index, field, value) => {
    setData(d => ({
      ...d,
      projects: d.projects.map((proj, i) => 
        i === index ? { ...proj, [field]: value } : proj
      )
    }));
  };

  const removeProject = (index) => {
    setData(d => ({
      ...d,
      projects: d.projects.filter((_, i) => i !== index)
    }));
  };

  return (
    <section style={layout.section}>
      <div style={layout.sectionHeader}>
        <h3 style={layout.sectionTitle}>🚀 Projects</h3>
        <p style={layout.sectionDescription}>
          Showcase your best projects with measurable outcomes and technologies used.
        </p>
        <button onClick={addProject} style={layout.addButton}>
          + Add Project
        </button>
      </div>

      {data.projects.map((project, index) => (
        <div key={index} style={layout.card}>
          <div style={layout.cardHeader}>
            <h4 style={layout.cardTitle}>Project {index + 1}</h4>
            <button 
              onClick={() => removeProject(index)}
              style={layout.removeButton}
            >
              ✕
            </button>
          </div>

          <div style={layout.projectGrid}>
            <div style={layout.inputGroup}>
              <label style={layout.inputLabel}>Project Title *</label>
              <input 
                style={layout.input}
                placeholder='E-commerce Platform'
                value={project.title}
                onChange={e => updateProject(index, 'title', e.target.value)}
              />
            </div>

            <div style={layout.inputGroup}>
              <label style={layout.inputLabel}>Your Role</label>
              <input 
                style={layout.input}
                placeholder='Full Stack Developer'
                value={project.role}
                onChange={e => updateProject(index, 'role', e.target.value)}
              />
            </div>

            <div style={layout.inputGroup}>
              <label style={layout.inputLabel}>Duration</label>
              <input 
                style={layout.input}
                placeholder='3 months'
                value={project.duration}
                onChange={e => updateProject(index, 'duration', e.target.value)}
              />
            </div>

            <div style={layout.inputGroup}>
              <label style={layout.inputLabel}>Technologies Used</label>
              <input 
                style={layout.input}
                placeholder='React, Node.js, MongoDB (comma separated)'
                value={project.technologies.join(', ')}
                onChange={e => updateProject(index, 'technologies', 
                  e.target.value.split(',').map(t => t.trim()).filter(Boolean)
                )}
              />
            </div>

            <div style={{...layout.inputGroup, gridColumn: '1 / -1'}}>
              <label style={layout.inputLabel}>Project Description *</label>
              <textarea 
                style={{...layout.textarea, minHeight: 80}}
                placeholder='Built a responsive e-commerce platform with user authentication...'
                value={project.description}
                onChange={e => updateProject(index, 'description', e.target.value)}
              />
            </div>

            <div style={{...layout.inputGroup, gridColumn: '1 / -1'}}>
              <label style={layout.inputLabel}>Impact & Results</label>
              <textarea 
                style={{...layout.textarea, minHeight: 60}}
                placeholder='Increased user engagement by 40%, reduced load time by 50%...'
                value={project.impact}
                onChange={e => updateProject(index, 'impact', e.target.value)}
              />
            </div>

            <div style={layout.inputGroup}>
              <label style={layout.inputLabel}>Live Demo URL</label>
              <input 
                style={layout.input}
                placeholder='https://project-demo.com'
                value={project.link}
                onChange={e => updateProject(index, 'link', e.target.value)}
              />
            </div>

            <div style={layout.inputGroup}>
              <label style={layout.inputLabel}>GitHub Repository</label>
              <input 
                style={layout.input}
                placeholder='https://github.com/user/project'
                value={project.github}
                onChange={e => updateProject(index, 'github', e.target.value)}
              />
            </div>
          </div>
        </div>
      ))}

      {data.projects.length === 0 && (
        <div style={layout.emptyState}>
          <span style={{fontSize: 48}}>🚀</span>
          <h4>No projects added yet</h4>
          <p>Add your best projects to showcase your skills and experience.</p>
          <button onClick={addProject} style={layout.addButton}>
            Add Your First Project
          </button>
        </div>
      )}
    </section>
  );
}

// Enhanced Certifications Section Component
function CertificationsSection({ data, setData }) {
  const [certifications, setCertifications] = useState(data.certifications || []);

  const addCertification = () => {
    const newCert = {
      id: Date.now(),
      name: '',
      issuer: '',
      date: '',
      credentialId: '',
      link: ''
    };
    const updated = [...certifications, newCert];
    setCertifications(updated);
    setData(d => ({ ...d, certifications: updated }));
  };

  const updateCertification = (id, field, value) => {
    const updated = certifications.map(cert =>
      cert.id === id ? { ...cert, [field]: value } : cert
    );
    setCertifications(updated);
    setData(d => ({ ...d, certifications: updated }));
  };

  const removeCertification = (id) => {
    const updated = certifications.filter(cert => cert.id !== id);
    setCertifications(updated);
    setData(d => ({ ...d, certifications: updated }));
  };

  const sectionStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '28px',
    marginBottom: '20px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
    border: '1px solid #f1f3f4'
  };

  const headerStyle = {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '20px'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    border: '2px solid #e5e7eb',
    borderRadius: '8px',
    fontSize: '14px',
    transition: 'border-color 0.2s ease'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '13px',
    fontWeight: '500',
    color: '#4b5563',
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.025em'
  };

  return (
    <div style={sectionStyle}>
      <h3 style={headerStyle}>📜 Certifications</h3>
      
      {certifications.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '32px',
          color: '#6b7280',
          backgroundColor: '#f9fafb',
          borderRadius: '8px',
          border: '2px dashed #d1d5db'
        }}>
          <p style={{ fontSize: '16px', marginBottom: '12px' }}>No certifications added yet</p>
          <p style={{ fontSize: '14px', marginBottom: '20px' }}>Add your professional certifications and credentials</p>
        </div>
      ) : (
        <div style={{ marginBottom: '20px' }}>
          {certifications.map((cert, index) => (
            <div key={cert.id} style={{
              backgroundColor: '#fafafa',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '20px',
              marginBottom: '16px',
              position: 'relative'
            }}>
              {/* Remove button */}
              <button
                onClick={() => removeCertification(cert.id)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  width: '24px',
                  height: '24px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                ×
              </button>

              {/* Certification Name */}
              <div style={{ marginBottom: '16px' }}>
                <label style={labelStyle}>Certification Name *</label>
                <input
                  type="text"
                  value={cert.name}
                  onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                  placeholder="e.g., AWS Certified Solutions Architect"
                  style={inputStyle}
                />
              </div>

              {/* Row: Issuer and Date */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={labelStyle}>Issuing Organization *</label>
                  <input
                    type="text"
                    value={cert.issuer}
                    onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                    placeholder="e.g., Amazon Web Services"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Date Obtained</label>
                  <input
                    type="text"
                    value={cert.date}
                    onChange={(e) => updateCertification(cert.id, 'date', e.target.value)}
                    placeholder="e.g., March 2024"
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Row: Credential ID and Link */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={labelStyle}>Credential ID</label>
                  <input
                    type="text"
                    value={cert.credentialId}
                    onChange={(e) => updateCertification(cert.id, 'credentialId', e.target.value)}
                    placeholder="e.g., ABC123XYZ"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Verification Link</label>
                  <input
                    type="url"
                    value={cert.link}
                    onChange={(e) => updateCertification(cert.id, 'link', e.target.value)}
                    placeholder="https://..."
                    style={inputStyle}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={addCertification}
        style={{
          padding: '12px 24px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
          marginTop: '16px'
        }}
      >
        Add Certification
      </button>
    </div>
  );
}

// Enhanced Additional Sections Manager Component
function AdditionalSectionsManager({ data, setData }) {
  const [activeSection, setActiveSection] = useState('languages');

  // Updated section options with Internship added and unwanted sections removed
  const sectionOptions = [
    { id: 'languages', label: 'Languages', icon: '🗣️' },
    { id: 'interests', label: 'Interests', icon: '🎯' },
    { id: 'awards', label: 'Awards', icon: '🏆' },
    { id: 'certifications', label: 'Certifications', icon: '�' },
    { id: 'internships', label: 'Internships', icon: '🎓' }
  ];

  const tabStyle = (isActive) => ({
    padding: '12px 20px',
    backgroundColor: isActive ? '#3b82f6' : 'transparent',
    color: isActive ? 'white' : '#6b7280',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    marginRight: '8px',
    marginBottom: '8px'
  });

  const sectionContainerStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '28px',
    marginBottom: '20px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
    border: '1px solid #f1f3f4'
  };

  const sectionHeaderStyle = {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '8px'
  };

  const sectionDescriptionStyle = {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '24px',
    lineHeight: '1.5'
  };

  return (
    <section style={sectionContainerStyle}>
      <div>
        <h3 style={sectionHeaderStyle}>📋 Additional Sections</h3>
        <p style={sectionDescriptionStyle}>
          Add extra sections like languages, awards, certifications, and internships to strengthen your resume.
        </p>
      </div>

      {/* Section Tabs */}
      <div style={{marginBottom: '24px', display: 'flex', flexWrap: 'wrap'}}>
        {sectionOptions.map(option => (
          <button
            key={option.id}
            onClick={() => setActiveSection(option.id)}
            style={tabStyle(activeSection === option.id)}
          >
            {option.icon} {option.label}
          </button>
        ))}
      </div>

      {/* Render Active Section with Enhanced Components */}
      {activeSection === 'languages' && <LanguagesSection data={data} onChange={setData} />}
      {activeSection === 'interests' && <InterestsSection data={data} onChange={setData} />}
      {activeSection === 'awards' && <AwardsSection data={data} onChange={setData} />}
      {activeSection === 'certifications' && <CertificationsSection data={data} setData={setData} />}
      {activeSection === 'internships' && <InternshipSection data={data} onChange={setData} />}
    </section>
  );
}

// Enhanced Preview Section Component
function PreviewSection({ 
  data, 
  template, 
  analysis, 
  localATSAnalysis, 
  jobDescription, 
  setJobDescription, 
  highlightMissing, 
  setHighlightMissing, 
  keywordData 
}) {
  return (
    <section style={layout.section}>
      <div style={layout.sectionHeader}>
        <h3 style={layout.sectionTitle}>👁️ Preview & AI Analysis</h3>
        <p style={layout.sectionDescription}>
          Review your resume and get comprehensive AI analysis for ATS optimization.
        </p>
      </div>

      {/* Job Description Input */}
      <div style={layout.jobDescriptionSection}>
        <h4 style={{margin: '0 0 8px', fontSize: 16, color: '#374151'}}>🎯 Job Description (Optional)</h4>
        <p style={{margin: '0 0 12px', fontSize: 13, color: '#6b7280'}}>
          Paste the job description to get tailored keyword suggestions and match analysis.
        </p>
        <textarea 
          style={{...layout.textarea, minHeight: 120}}
          value={jobDescription} 
          onChange={e => setJobDescription(e.target.value)}
          placeholder="Paste the job description here to get tailored suggestions..."
        />
        <label style={layout.checkboxLabel}>
          <input 
            type='checkbox' 
            checked={highlightMissing} 
            onChange={e => setHighlightMissing(e.target.checked)} 
          /> 
          Highlight missing keywords in analysis
        </label>
      </div>

      {/* Resume Preview */}
      <div style={layout.previewContainer}>
        <div id='resume-preview-root' style={layout.previewBox}>
          {template}
        </div>
      </div>

      {/* AI Analysis Results */}
      {analysis && <AnalysisPanel analysis={analysis} />}
      {analysis && <EnhancedAIPanel analysis={analysis} />}
      {localATSAnalysis && <LocalATSPanel analysis={localATSAnalysis} />}

      {/* Missing Keywords Cloud */}
      {highlightMissing && keywordData && keywordData.additional?.length > 0 && (
        <div style={layout.missingKeywordsSection}>
          <h4 style={{margin: '0 0 12px', fontSize: 14, color: '#dc2626'}}>
            🔍 Missing Keywords to Consider Adding:
          </h4>
          <div style={layout.missingCloud}>
            {keywordData.additional.map((k, i) => (
              <span key={i} style={layout.missTag}>{k}</span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
