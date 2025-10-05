// AI Summary Generation Service
// Provides AI-powered professional summary generation based on resume data

const BASE = process.env.REACT_APP_AI_RESUME_BASE || 'http://localhost:8001';

/**
 * Generates an AI-powered professional summary based on user's resume data
 * @param {Object} resumeData - Complete resume data object
 * @returns {Promise<Object>} Generated summary with suggestions
 */
export async function generateAISummary(resumeData) {
  try {
    // Extract relevant information from resume data
    const extractedInfo = extractResumeInfo(resumeData);
    
    // Call AI service for summary generation
    const response = await fetch(`${BASE}/generate-summary`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        resume_data: extractedInfo,
        length: 'medium', // short, medium, long
        tone: 'professional', // professional, dynamic, creative
        focus: 'achievements' // skills, achievements, experience
      })
    });

    if (!response.ok) {
      throw new Error(`AI service error: ${response.status}`);
    }

    const result = await response.json();
    return {
      summary: result.generated_summary,
      alternatives: result.alternative_versions || [],
      keyStrengths: result.key_strengths || [],
      suggestions: result.improvement_suggestions || []
    };
  } catch (error) {
    console.error('AI Summary Generation Error:', error);
    
    // Fallback to local generation if AI service is unavailable
    return generateFallbackSummary(resumeData);
  }
}

/**
 * Enhances an existing summary using AI
 * @param {string} currentSummary - User's current summary
 * @param {Object} resumeData - Complete resume data
 * @returns {Promise<Object>} Enhanced summary with suggestions
 */
export async function enhanceExistingSummary(currentSummary, resumeData) {
  try {
    const extractedInfo = extractResumeInfo(resumeData);
    
    const response = await fetch(`${BASE}/enhance-summary`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        current_summary: currentSummary,
        resume_data: extractedInfo,
        enhancement_type: 'comprehensive' // comprehensive, keywords, structure, impact
      })
    });

    if (!response.ok) {
      throw new Error(`AI service error: ${response.status}`);
    }

    const result = await response.json();
    return {
      enhancedSummary: result.enhanced_summary,
      improvements: result.improvements || [],
      addedKeywords: result.added_keywords || [],
      suggestions: result.suggestions || []
    };
  } catch (error) {
    console.error('AI Summary Enhancement Error:', error);
    return {
      enhancedSummary: currentSummary,
      improvements: ['AI enhancement service temporarily unavailable'],
      addedKeywords: [],
      suggestions: []
    };
  }
}

/**
 * Gets action verbs suggestions based on resume content
 * @param {Object} resumeData - Resume data
 * @returns {Array} Suggested action verbs
 */
export function getActionVerbSuggestions(resumeData) {
  const allActionVerbs = [
    'Accelerated', 'Achieved', 'Adapted', 'Administered', 'Advanced', 'Analyzed', 'Architected',
    'Automated', 'Built', 'Collaborated', 'Completed', 'Coordinated', 'Created', 'Delivered',
    'Demonstrated', 'Designed', 'Developed', 'Directed', 'Enhanced', 'Established', 'Executed',
    'Expanded', 'Facilitated', 'Generated', 'Implemented', 'Improved', 'Increased', 'Innovated',
    'Integrated', 'Led', 'Managed', 'Maximized', 'Optimized', 'Orchestrated', 'Organized',
    'Pioneered', 'Produced', 'Reduced', 'Resolved', 'Streamlined', 'Strengthened', 'Supervised',
    'Transformed', 'Utilized'
  ];

  // Extract text content from resume
  const resumeText = extractTextContent(resumeData).toLowerCase();
  
  // Filter out verbs already used
  const unusedVerbs = allActionVerbs.filter(verb => 
    !resumeText.includes(verb.toLowerCase())
  );

  // Return top 12 suggestions
  return unusedVerbs.slice(0, 12);
}

/**
 * Extracts structured information from resume data for AI processing
 * @param {Object} resumeData - Complete resume data object
 * @returns {Object} Structured data for AI processing
 */
function extractResumeInfo(resumeData) {
  return {
    personal_info: {
      name: resumeData.personalInfo?.name || '',
      title: resumeData.personalInfo?.title || '',
      email: resumeData.personalInfo?.email || '',
      phone: resumeData.personalInfo?.phone || ''
    },
    experience: (resumeData.experience || []).map(exp => ({
      title: exp.title || '',
      company: exp.company || '',
      duration: exp.duration || '',
      description: exp.description || '',
      bullets: exp.bullets || [],
      location: exp.location || ''
    })),
    education: (resumeData.education || []).map(edu => ({
      degree: edu.degree || '',
      school: edu.school || '',
      year: edu.year || '',
      gpa: edu.gpa || '',
      location: edu.location || ''
    })),
    skills: {
      technical: resumeData.skills?.technical || [],
      soft: resumeData.skills?.soft || [],
      tools: resumeData.skills?.tools || [],
      languages: resumeData.skills?.languages || []
    },
    projects: (resumeData.projects || []).map(proj => ({
      title: proj.title || '',
      description: proj.description || '',
      technologies: proj.technologies || [],
      impact: proj.impact || ''
    })),
    certifications: (resumeData.certifications || []).map(cert => ({
      name: cert.name || '',
      issuer: cert.issuer || '',
      date: cert.date || ''
    })),
    awards: (resumeData.awards || []).map(award => ({
      title: award.title || '',
      description: award.description || '',
      date: award.date || ''
    })),
    languages: (resumeData.languages || []).map(lang => ({
      name: lang.name || lang,
      proficiency: lang.proficiency || ''
    })),
    interests: resumeData.interests || []
  };
}

/**
 * Extracts all text content from resume for analysis
 * @param {Object} resumeData - Resume data
 * @returns {string} Combined text content
 */
function extractTextContent(resumeData) {
  const textParts = [];
  
  // Add summary
  if (resumeData.summary) textParts.push(resumeData.summary);
  
  // Add experience descriptions and bullets
  (resumeData.experience || []).forEach(exp => {
    if (exp.description) textParts.push(exp.description);
    if (exp.bullets) textParts.push(...exp.bullets);
  });
  
  // Add project descriptions
  (resumeData.projects || []).forEach(proj => {
    if (proj.description) textParts.push(proj.description);
  });
  
  // Add education details
  (resumeData.education || []).forEach(edu => {
    if (edu.coursework) textParts.push(edu.coursework);
  });
  
  return textParts.join(' ');
}

/**
 * Generates a fallback summary when AI service is unavailable
 * @param {Object} resumeData - Resume data
 * @returns {Object} Fallback summary object
 */
function generateFallbackSummary(resumeData) {
  const experience = resumeData.experience || [];
  const skills = resumeData.skills || {};
  
  // Calculate years of experience
  const yearsOfExp = experience.length > 0 ? Math.max(1, experience.length) : 0;
  
  // Get primary skills
  const primarySkills = [
    ...(skills.technical || []).slice(0, 3),
    ...(skills.tools || []).slice(0, 2)
  ].join(', ');
  
  // Get recent role
  const recentRole = experience[0]?.title || 'Professional';
  
  // Generate basic template
  let summary = `${recentRole}`;
  if (yearsOfExp > 0) {
    summary += ` with ${yearsOfExp}+ years of experience`;
  }
  if (primarySkills) {
    summary += ` specializing in ${primarySkills}`;
  }
  summary += '. Proven track record of delivering high-quality results and driving business impact through innovative solutions.';
  
  return {
    summary,
    alternatives: [],
    keyStrengths: primarySkills.split(', ').filter(s => s),
    suggestions: [
      'Add specific achievements with quantifiable results',
      'Include industry-relevant keywords',
      'Highlight unique value proposition'
    ]
  };
}

const aiSummaryService = {
  generateAISummary,
  enhanceExistingSummary,
  getActionVerbSuggestions
};

export default aiSummaryService;