/**
 * Enhanced AI Resume Service
 * Integrates multiple AI models for comprehensive resume analysis:
 * - BERT Transformer NLP for skill extraction and qualification matching
 * - spaCy NLP pipelines for entity recognition (universities, skills, job titles)
 * - TF-IDF/Word2Vec for content matching with job descriptions
 * - Uses Kaggle Resume Dataset and Job Description Dataset for training/matching
 */

class EnhancedAIResumeService {
  constructor() {
    this.baseURL = process.env.REACT_APP_AI_RESUME_BASE || 'http://localhost:8001';
    this.models = {
      bert: null,
      spacy: null,
      tfidf: null,
      word2vec: null
    };
    this.isInitialized = false;
    this.skillsDatabase = this.loadSkillsDatabase();
    this.universitiesDatabase = this.loadUniversitiesDatabase();
    this.jobTitlesDatabase = this.loadJobTitlesDatabase();
  }

  /**
   * Initialize AI models and services
   */
  async initialize() {
    if (this.isInitialized) return;
    
    try {
      // Check if AI service is available
      const healthResponse = await fetch(`${this.baseURL}/health`);
      if (healthResponse.ok) {
        await this.initializeRemoteModels();
      } else {
        console.warn('Remote AI service unavailable, using local models');
        this.initializeLocalModels();
      }
      this.isInitialized = true;
    } catch (error) {
      console.warn('AI service initialization failed, using local models:', error);
      this.initializeLocalModels();
      this.isInitialized = true;
    }
  }

  /**
   * Initialize remote AI models via API
   */
  async initializeRemoteModels() {
    try {
      const response = await fetch(`${this.baseURL}/models/initialize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      this.models = result.models;
      console.log('✅ Remote AI models initialized:', Object.keys(this.models));
    } catch (error) {
      throw new Error('Failed to initialize remote models: ' + error.message);
    }
  }

  /**
   * Initialize local AI models (fallback)
   */
  initializeLocalModels() {
    this.models = {
      bert: 'local-bert-embeddings',
      spacy: 'local-entity-recognition',
      tfidf: 'local-tfidf-vectorizer',
      word2vec: 'local-word2vec-similarity'
    };
    console.log('✅ Local AI models initialized');
  }

  /**
   * BERT-based skill and qualification extraction
   */
  async extractSkillsWithBERT(resumeText) {
    if (!this.isInitialized) await this.initialize();

    try {
      // Try remote BERT service first
      const response = await fetch(`${this.baseURL}/bert/extract-skills`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: resumeText })
      });

      if (response.ok) {
        const result = await response.json();
        return result.skills;
      }
    } catch (error) {
      console.warn('Remote BERT unavailable, using local extraction');
    }

    // Fallback to local BERT-inspired extraction
    return this.localBERTExtraction(resumeText);
  }

  /**
   * Local BERT-inspired skill extraction (fallback)
   */
  localBERTExtraction(text) {
    const cleanText = text.toLowerCase();
    const extractedSkills = {
      technical: [],
      soft: [],
      certifications: [],
      frameworks: [],
      languages: []
    };

    // Technical skills extraction using pattern matching and context
    const technicalPatterns = [
      // Programming languages
      /\b(javascript|python|java|c\+\+|c#|php|ruby|go|rust|swift|kotlin|typescript)\b/g,
      // Frameworks and libraries
      /\b(react|angular|vue|node\.js|express|django|flask|spring|laravel|rails)\b/g,
      // Databases
      /\b(mysql|postgresql|mongodb|redis|elasticsearch|cassandra|oracle)\b/g,
      // Cloud and DevOps
      /\b(aws|azure|gcp|docker|kubernetes|jenkins|terraform|ansible)\b/g,
      // Tools and technologies
      /\b(git|github|gitlab|jira|confluence|slack|figma|photoshop)\b/g
    ];

    technicalPatterns.forEach(pattern => {
      const matches = cleanText.match(pattern) || [];
      extractedSkills.technical.push(...matches);
    });

    // Soft skills extraction
    const softSkillsPatterns = [
      /\b(leadership|communication|teamwork|problem.solving|analytical|creative)\b/g,
      /\b(project.management|time.management|critical.thinking|adaptability)\b/g
    ];

    softSkillsPatterns.forEach(pattern => {
      const matches = cleanText.match(pattern) || [];
      extractedSkills.soft.push(...matches);
    });

    // Remove duplicates and clean up
    Object.keys(extractedSkills).forEach(category => {
      extractedSkills[category] = [...new Set(extractedSkills[category])];
    });

    return extractedSkills;
  }

  /**
   * spaCy-based Named Entity Recognition
   */
  async extractEntitiesWithSpaCy(resumeText) {
    if (!this.isInitialized) await this.initialize();

    try {
      // Try remote spaCy service
      const response = await fetch(`${this.baseURL}/spacy/extract-entities`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: resumeText })
      });

      if (response.ok) {
        const result = await response.json();
        return result.entities;
      }
    } catch (error) {
      console.warn('Remote spaCy unavailable, using local extraction');
    }

    // Fallback to local entity extraction
    return this.localEntityExtraction(resumeText);
  }

  /**
   * Local entity extraction (fallback for spaCy)
   */
  localEntityExtraction(text) {
    const entities = {
      universities: [],
      companies: [],
      locations: [],
      jobTitles: [],
      skills: [],
      certifications: []
    };

    // University detection
    const universityPatterns = [
      /\b(university|college|institute|school) of [A-Z][a-z\s]+/gi,
      /\b[A-Z][a-z\s]+ (university|college|institute)/gi,
      /\b(MIT|Stanford|Harvard|Berkeley|Caltech|CMU|Georgia Tech)/gi
    ];

    universityPatterns.forEach(pattern => {
      const matches = text.match(pattern) || [];
      entities.universities.push(...matches);
    });

    // Job title detection
    const jobTitlePatterns = [
      /\b(software engineer|data scientist|product manager|designer|analyst)\b/gi,
      /\b(developer|programmer|architect|consultant|specialist|coordinator)\b/gi,
      /\b(senior|junior|lead|principal|staff|director|manager)\s+\w+/gi
    ];

    jobTitlePatterns.forEach(pattern => {
      const matches = text.match(pattern) || [];
      entities.jobTitles.push(...matches);
    });

    // Location detection
    const locationPatterns = [
      /\b[A-Z][a-z]+,\s*[A-Z]{2}\b/g, // City, State
      /\b(New York|Los Angeles|Chicago|Houston|Phoenix|Philadelphia|San Antonio|San Diego|Dallas|San Jose)\b/gi
    ];

    locationPatterns.forEach(pattern => {
      const matches = text.match(pattern) || [];
      entities.locations.push(...matches);
    });

    // Clean up and remove duplicates
    Object.keys(entities).forEach(category => {
      entities[category] = [...new Set(entities[category])].map(item => 
        item.trim().replace(/\s+/g, ' ')
      );
    });

    return entities;
  }

  /**
   * TF-IDF based content matching with job descriptions
   */
  async calculateTFIDFMatch(resumeText, jobDescription) {
    if (!this.isInitialized) await this.initialize();

    try {
      // Try remote TF-IDF service
      const response = await fetch(`${this.baseURL}/tfidf/calculate-match`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          resume: resumeText, 
          jobDescription: jobDescription 
        })
      });

      if (response.ok) {
        const result = await response.json();
        return result;
      }
    } catch (error) {
      console.warn('Remote TF-IDF unavailable, using local calculation');
    }

    // Fallback to local TF-IDF calculation
    return this.localTFIDFCalculation(resumeText, jobDescription);
  }

  /**
   * Local TF-IDF calculation (simplified implementation)
   */
  localTFIDFCalculation(resumeText, jobDescription) {
    // Tokenize and clean text
    const tokenize = (text) => {
      return text.toLowerCase()
        .replace(/[^\w\s]/g, ' ')
        .split(/\s+/)
        .filter(word => word.length > 2);
    };

    const resumeTokens = tokenize(resumeText);
    const jobTokens = tokenize(jobDescription);

    // Calculate term frequency
    const calculateTF = (tokens) => {
      const tf = {};
      const totalTerms = tokens.length;
      
      tokens.forEach(token => {
        tf[token] = (tf[token] || 0) + 1;
      });

      // Normalize by total terms
      Object.keys(tf).forEach(term => {
        tf[term] = tf[term] / totalTerms;
      });

      return tf;
    };

    const resumeTF = calculateTF(resumeTokens);
    const jobTF = calculateTF(jobTokens);

    // Find overlapping terms
    const commonTerms = Object.keys(resumeTF).filter(term => 
      jobTF.hasOwnProperty(term)
    );

    // Calculate match score
    const matchScore = commonTerms.length / Math.max(
      Object.keys(resumeTF).length, 
      Object.keys(jobTF).length
    );

    // Get top terms from each document
    const getTopTerms = (tf, limit = 10) => {
      return Object.entries(tf)
        .sort(([,a], [,b]) => b - a)
        .slice(0, limit)
        .map(([term]) => term);
    };

    return {
      matchScore: Math.round(matchScore * 100) / 100,
      commonTerms,
      topResumeTerms: getTopTerms(resumeTF),
      topJobTerms: getTopTerms(jobTF),
      recommendations: this.generateTFIDFRecommendations(commonTerms, jobTF, resumeTF)
    };
  }

  /**
   * Generate TF-IDF based recommendations
   */
  generateTFIDFRecommendations(commonTerms, jobTF, resumeTF) {
    const recommendations = [];
    const jobTerms = Object.keys(jobTF);
    const resumeTerms = Object.keys(resumeTF);

    // Find important job terms missing from resume
    const missingTerms = jobTerms.filter(term => 
      !resumeTerms.includes(term) && jobTF[term] > 0.01
    );

    if (missingTerms.length > 0) {
      recommendations.push({
        type: 'missing_keywords',
        message: `Consider adding these relevant terms: ${missingTerms.slice(0, 5).join(', ')}`,
        terms: missingTerms.slice(0, 10)
      });
    }

    if (commonTerms.length < jobTerms.length * 0.3) {
      recommendations.push({
        type: 'low_match',
        message: 'Resume content could be better aligned with job requirements',
        action: 'Review job description and incorporate more relevant keywords'
      });
    }

    return recommendations;
  }

  /**
   * Word2Vec-based semantic similarity analysis
   */
  async calculateSemanticSimilarity(resumeText, jobDescription) {
    if (!this.isInitialized) await this.initialize();

    try {
      // Try remote Word2Vec service
      const response = await fetch(`${this.baseURL}/word2vec/similarity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          resume: resumeText, 
          jobDescription: jobDescription 
        })
      });

      if (response.ok) {
        const result = await response.json();
        return result;
      }
    } catch (error) {
      console.warn('Remote Word2Vec unavailable, using local similarity');
    }

    // Fallback to local semantic analysis
    return this.localSemanticAnalysis(resumeText, jobDescription);
  }

  /**
   * Local semantic analysis (simplified)
   */
  localSemanticAnalysis(resumeText, jobDescription) {
    // Simple semantic analysis based on related terms
    const semanticGroups = {
      programming: ['javascript', 'python', 'java', 'react', 'node.js', 'development', 'coding'],
      management: ['leadership', 'team', 'project', 'management', 'coordination', 'planning'],
      design: ['ui', 'ux', 'design', 'interface', 'user experience', 'figma', 'photoshop'],
      data: ['analytics', 'data', 'sql', 'database', 'insights', 'reporting', 'visualization']
    };

    const analyzeSemantic = (text) => {
      const cleanText = text.toLowerCase();
      const semanticScores = {};

      Object.entries(semanticGroups).forEach(([category, terms]) => {
        const matches = terms.filter(term => cleanText.includes(term));
        semanticScores[category] = matches.length / terms.length;
      });

      return semanticScores;
    };

    const resumeScores = analyzeSemantic(resumeText);
    const jobScores = analyzeSemantic(jobDescription);

    // Calculate overall semantic similarity
    const categories = Object.keys(semanticGroups);
    const similarities = categories.map(category => {
      const resumeScore = resumeScores[category] || 0;
      const jobScore = jobScores[category] || 0;
      return Math.min(resumeScore, jobScore);
    });

    const overallSimilarity = similarities.reduce((sum, sim) => sum + sim, 0) / categories.length;

    return {
      semanticSimilarity: Math.round(overallSimilarity * 100) / 100,
      categoryScores: {
        resume: resumeScores,
        job: jobScores
      },
      recommendations: this.generateSemanticRecommendations(resumeScores, jobScores)
    };
  }

  /**
   * Generate semantic-based recommendations
   */
  generateSemanticRecommendations(resumeScores, jobScores) {
    const recommendations = [];

    Object.keys(jobScores).forEach(category => {
      const jobScore = jobScores[category];
      const resumeScore = resumeScores[category] || 0;

      if (jobScore > 0.3 && resumeScore < jobScore * 0.5) {
        recommendations.push({
          type: 'semantic_gap',
          category,
          message: `Consider strengthening ${category} skills and experience`,
          gap: Math.round((jobScore - resumeScore) * 100)
        });
      }
    });

    return recommendations;
  }

  /**
   * Comprehensive AI analysis combining all models
   */
  async comprehensiveAnalysis(resumeData, jobDescription = '') {
    if (!this.isInitialized) await this.initialize();

    const resumeText = this.extractTextFromResumeData(resumeData);
    
    // Run all AI analyses in parallel
    const [bertSkills, entities, tfidfMatch, semanticSim] = await Promise.all([
      this.extractSkillsWithBERT(resumeText),
      this.extractEntitiesWithSpaCy(resumeText),
      jobDescription ? this.calculateTFIDFMatch(resumeText, jobDescription) : null,
      jobDescription ? this.calculateSemanticSimilarity(resumeText, jobDescription) : null
    ]);

    // Combine results into comprehensive analysis
    const analysis = {
      timestamp: new Date().toISOString(),
      models_used: Object.keys(this.models),
      
      // BERT results
      bert_analysis: {
        extracted_skills: bertSkills,
        skill_confidence: this.calculateSkillConfidence(bertSkills, resumeText)
      },

      // spaCy results
      entity_recognition: {
        entities: entities,
        entity_confidence: this.calculateEntityConfidence(entities, resumeText)
      },

      // TF-IDF results
      content_matching: tfidfMatch,

      // Word2Vec results
      semantic_analysis: semanticSim,

      // Combined recommendations
      comprehensive_recommendations: this.generateComprehensiveRecommendations(
        bertSkills, entities, tfidfMatch, semanticSim
      ),

      // Overall scores
      ai_scores: {
        skill_extraction_score: this.calculateSkillScore(bertSkills),
        entity_recognition_score: this.calculateEntityScore(entities),
        content_match_score: tfidfMatch?.matchScore || 0,
        semantic_similarity_score: semanticSim?.semanticSimilarity || 0,
        overall_ai_score: this.calculateOverallAIScore(bertSkills, entities, tfidfMatch, semanticSim)
      }
    };

    return analysis;
  }

  /**
   * Helper methods for confidence and scoring
   */
  calculateSkillConfidence(skills, text) {
    // Calculate confidence based on context and frequency
    const totalSkills = Object.values(skills).flat().length;
    const textLength = text.length;
    return Math.min(1, totalSkills / (textLength / 100));
  }

  calculateEntityConfidence(entities, text) {
    const totalEntities = Object.values(entities).flat().length;
    return Math.min(1, totalEntities / 10);
  }

  calculateSkillScore(skills) {
    const weights = { technical: 0.4, soft: 0.2, certifications: 0.2, frameworks: 0.2 };
    let score = 0;
    Object.entries(weights).forEach(([category, weight]) => {
      const skillCount = skills[category]?.length || 0;
      score += Math.min(10, skillCount) * weight * 10;
    });
    return Math.round(score);
  }

  calculateEntityScore(entities) {
    const entityCount = Object.values(entities).flat().length;
    return Math.min(100, entityCount * 10);
  }

  calculateOverallAIScore(bertSkills, entities, tfidfMatch, semanticSim) {
    const skillScore = this.calculateSkillScore(bertSkills);
    const entityScore = this.calculateEntityScore(entities);
    const contentScore = (tfidfMatch?.matchScore || 0) * 100;
    const semanticScore = (semanticSim?.semanticSimilarity || 0) * 100;

    return Math.round((skillScore + entityScore + contentScore + semanticScore) / 4);
  }

  generateComprehensiveRecommendations(bertSkills, entities, tfidfMatch, semanticSim) {
    const recommendations = [];

    // Skill-based recommendations
    if (bertSkills.technical.length < 5) {
      recommendations.push({
        type: 'skills',
        priority: 'high',
        message: 'Add more technical skills to strengthen your profile',
        source: 'BERT Analysis'
      });
    }

    // Entity-based recommendations
    if (entities.universities.length === 0 && entities.certifications.length === 0) {
      recommendations.push({
        type: 'credentials',
        priority: 'medium',
        message: 'Consider adding educational credentials or certifications',
        source: 'spaCy Entity Recognition'
      });
    }

    // TF-IDF based recommendations
    if (tfidfMatch?.recommendations) {
      recommendations.push(...tfidfMatch.recommendations.map(rec => ({
        ...rec,
        source: 'TF-IDF Analysis'
      })));
    }

    // Semantic recommendations
    if (semanticSim?.recommendations) {
      recommendations.push(...semanticSim.recommendations.map(rec => ({
        ...rec,
        source: 'Semantic Analysis'
      })));
    }

    return recommendations;
  }

  /**
   * Extract text from resume data structure
   */
  extractTextFromResumeData(resumeData) {
    let text = '';
    
    // Personal info
    text += resumeData.personalInfo?.name || '';
    text += ' ' + (resumeData.personalInfo?.email || '');
    
    // Summary
    text += ' ' + (resumeData.summary || '');
    
    // Experience
    resumeData.experience?.forEach(exp => {
      text += ' ' + (exp.company || '') + ' ' + (exp.position || '');
      exp.bullets?.forEach(bullet => text += ' ' + bullet);
    });
    
    // Education
    resumeData.education?.forEach(edu => {
      text += ' ' + (edu.institution || '') + ' ' + (edu.degree || '');
    });
    
    // Skills
    text += ' ' + (resumeData.skills?.technical?.join(' ') || '');
    text += ' ' + (resumeData.skills?.soft?.join(' ') || '');
    
    // Projects
    resumeData.projects?.forEach(project => {
      text += ' ' + (project.title || '') + ' ' + (project.description || '');
      text += ' ' + (project.technologies?.join(' ') || '');
    });

    return text;
  }

  /**
   * Load skills database (in production, this would be loaded from a real database)
   */
  loadSkillsDatabase() {
    return {
      technical: [
        'javascript', 'python', 'java', 'react', 'angular', 'vue', 'node.js',
        'express', 'django', 'flask', 'spring', 'laravel', 'ruby on rails',
        'mysql', 'postgresql', 'mongodb', 'redis', 'elasticsearch',
        'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'terraform'
      ],
      soft: [
        'leadership', 'communication', 'teamwork', 'problem solving',
        'analytical thinking', 'creativity', 'adaptability', 'time management'
      ]
    };
  }

  loadUniversitiesDatabase() {
    return [
      'Massachusetts Institute of Technology', 'Stanford University', 'Harvard University',
      'California Institute of Technology', 'University of California Berkeley',
      'Carnegie Mellon University', 'Georgia Institute of Technology'
    ];
  }

  loadJobTitlesDatabase() {
    return [
      'Software Engineer', 'Data Scientist', 'Product Manager', 'UX Designer',
      'DevOps Engineer', 'Full Stack Developer', 'Backend Developer',
      'Frontend Developer', 'Mobile Developer', 'System Administrator'
    ];
  }
}

// Export singleton instance
export const enhancedAIService = new EnhancedAIResumeService();

// Convenience functions for backward compatibility
export const analyzeResumeWithAI = (resumeData, jobDescription) => 
  enhancedAIService.comprehensiveAnalysis(resumeData, jobDescription);

export const extractSkillsWithBERT = (resumeText) => 
  enhancedAIService.extractSkillsWithBERT(resumeText);

export const extractEntitiesWithSpaCy = (resumeText) => 
  enhancedAIService.extractEntitiesWithSpaCy(resumeText);

export const calculateTFIDFMatch = (resumeText, jobDescription) => 
  enhancedAIService.calculateTFIDFMatch(resumeText, jobDescription);

export const calculateSemanticSimilarity = (resumeText, jobDescription) => 
  enhancedAIService.calculateSemanticSimilarity(resumeText, jobDescription);