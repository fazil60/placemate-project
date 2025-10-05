// Enhanced ATS Analysis Service
// Provides comprehensive ATS compatibility analysis and scoring

export class ATSAnalyzer {
  constructor() {
    this.requiredSections = ['experience', 'education', 'skills'];
    this.preferredSections = ['summary', 'projects', 'certifications'];
    this.atsKeywords = [
      // Action verbs
      'achieved', 'administered', 'analyzed', 'built', 'collaborated', 'created', 
      'developed', 'designed', 'enhanced', 'executed', 'generated', 'implemented',
      'improved', 'increased', 'led', 'managed', 'optimized', 'organized', 
      'planned', 'reduced', 'streamlined', 'supervised', 'trained',
      
      // Technical skills
      'agile', 'api', 'automation', 'cloud', 'database', 'framework',
      'integration', 'methodology', 'programming', 'software', 'system',
      
      // Soft skills
      'communication', 'leadership', 'teamwork', 'problem-solving',
      'analytical', 'strategic', 'innovative', 'collaborative'
    ];
  }

  analyzeResume(resumeData, jobDescription = '') {
    const analysis = {
      atsScore: 0,
      sectionCompleteness: this.analyzeSectionCompleteness(resumeData),
      keywordDensity: this.analyzeKeywordDensity(resumeData, jobDescription),
      formatCompliance: this.analyzeFormatCompliance(resumeData),
      contentQuality: this.analyzeContentQuality(resumeData),
      recommendations: [],
      detailedScores: {}
    };

    // Calculate weighted ATS score
    analysis.atsScore = this.calculateATSScore(analysis);
    analysis.recommendations = this.generateRecommendations(analysis, resumeData);
    
    return analysis;
  }

  analyzeSectionCompleteness(resumeData) {
    const scores = {};
    let totalScore = 0;
    let maxScore = 0;

    // Required sections (higher weight)
    this.requiredSections.forEach(section => {
      const weight = 25; // 25 points each for required sections
      maxScore += weight;
      
      switch(section) {
        case 'experience':
          const expScore = resumeData.experience?.length > 0 ? weight : 0;
          scores[section] = { score: expScore, weight, details: `${resumeData.experience?.length || 0} entries` };
          totalScore += expScore;
          break;
        case 'education':
          const eduScore = resumeData.education?.length > 0 ? weight : 0;
          scores[section] = { score: eduScore, weight, details: `${resumeData.education?.length || 0} entries` };
          totalScore += eduScore;
          break;
        case 'skills':
          const skillsScore = resumeData.skills?.technical?.length > 0 ? weight : 0;
          scores[section] = { score: skillsScore, weight, details: `${resumeData.skills?.technical?.length || 0} skills` };
          totalScore += skillsScore;
          break;
        default:
          scores[section] = { score: 0, weight, details: 'Unknown section' };
          break;
      }
    });

    // Preferred sections (lower weight)
    this.preferredSections.forEach(section => {
      const weight = 8; // 8 points each for preferred sections
      maxScore += weight;
      
      switch(section) {
        case 'summary':
          const summaryScore = resumeData.summary?.length > 50 ? weight : 0;
          scores[section] = { score: summaryScore, weight, details: `${resumeData.summary?.length || 0} characters` };
          totalScore += summaryScore;
          break;
        case 'projects':
          const projScore = resumeData.projects?.length > 0 ? weight : 0;
          scores[section] = { score: projScore, weight, details: `${resumeData.projects?.length || 0} projects` };
          totalScore += projScore;
          break;
        case 'certifications':
          const certScore = resumeData.certifications?.length > 0 ? weight : 0;
          scores[section] = { score: certScore, weight, details: `${resumeData.certifications?.length || 0} certifications` };
          totalScore += certScore;
          break;
        default:
          scores[section] = { score: 0, weight, details: 'Unknown section' };
          break;
      }
    });

    return {
      percentage: Math.round((totalScore / maxScore) * 100),
      scores,
      totalScore,
      maxScore
    };
  }

  analyzeKeywordDensity(resumeData, jobDescription) {
    const resumeText = this.extractResumeText(resumeData).toLowerCase();
    const jobWords = jobDescription ? jobDescription.toLowerCase().split(/\s+/) : [];
    
    // Count ATS-friendly keywords
    const atsMatches = this.atsKeywords.filter(keyword => 
      resumeText.includes(keyword.toLowerCase())
    );

    // Count job-specific keyword matches
    const jobMatches = jobWords.filter(word => 
      word.length > 3 && resumeText.includes(word)
    );

    // Calculate density
    const totalWords = resumeText.split(/\s+/).length;
    const keywordCount = atsMatches.length + jobMatches.length;
    const density = totalWords > 0 ? (keywordCount / totalWords) * 100 : 0;

    return {
      density: Math.round(density * 100) / 100,
      atsKeywords: atsMatches,
      jobKeywords: [...new Set(jobMatches)], // Remove duplicates
      totalKeywords: keywordCount,
      totalWords,
      recommendation: density < 2 ? 'Increase keyword density' : density > 8 ? 'Reduce keyword stuffing' : 'Good keyword balance'
    };
  }

  analyzeFormatCompliance(resumeData) {
    const issues = [];
    let score = 100;

    // Check for proper section headers
    if (!resumeData.personalInfo?.name) {
      issues.push('Missing name in header');
      score -= 15;
    }

    if (!resumeData.personalInfo?.email || !resumeData.personalInfo?.phone) {
      issues.push('Missing contact information');
      score -= 10;
    }

    // Check experience formatting
    resumeData.experience?.forEach((exp, i) => {
      if (!exp.company || !exp.position) {
        issues.push(`Experience ${i+1}: Missing company or position`);
        score -= 5;
      }
      if (!exp.bullets || exp.bullets.length === 0) {
        issues.push(`Experience ${i+1}: Missing bullet points`);
        score -= 5;
      }
    });

    // Check education formatting
    resumeData.education?.forEach((edu, i) => {
      if (!edu.institution || !edu.degree) {
        issues.push(`Education ${i+1}: Missing institution or degree`);
        score -= 5;
      }
    });

    return {
      score: Math.max(0, score),
      issues,
      compliance: score >= 80 ? 'High' : score >= 60 ? 'Medium' : 'Low'
    };
  }

  analyzeContentQuality(resumeData) {
    const metrics = {
      actionVerbUsage: 0,
      quantifiableResults: 0,
      industryKeywords: 0,
      overallQuality: 0
    };

    const allText = this.extractResumeText(resumeData).toLowerCase();
    
    // Action verb analysis
    const actionVerbs = ['led', 'managed', 'developed', 'created', 'improved', 'increased', 'reduced', 'implemented', 'designed', 'optimized'];
    metrics.actionVerbUsage = actionVerbs.filter(verb => allText.includes(verb)).length;

    // Quantifiable results (numbers, percentages)
    const numberMatches = allText.match(/\d+[%$k]?|\$\d+|percent|increase|decrease|improve/gi) || [];
    metrics.quantifiableResults = numberMatches.length;

    // Industry keywords (basic set)
    const industryKeywords = ['api', 'database', 'framework', 'agile', 'scrum', 'ci/cd', 'aws', 'azure', 'docker', 'kubernetes'];
    metrics.industryKeywords = industryKeywords.filter(keyword => allText.includes(keyword)).length;

    // Overall quality score
    metrics.overallQuality = Math.min(100, 
      (metrics.actionVerbUsage * 10) + 
      (metrics.quantifiableResults * 5) + 
      (metrics.industryKeywords * 8)
    );

    return metrics;
  }

  calculateATSScore(analysis) {
    const weights = {
      sectionCompleteness: 0.3,
      keywordDensity: 0.25,
      formatCompliance: 0.25,
      contentQuality: 0.2
    };

    const score = 
      (analysis.sectionCompleteness.percentage * weights.sectionCompleteness) +
      (Math.min(100, analysis.keywordDensity.density * 20) * weights.keywordDensity) +
      (analysis.formatCompliance.score * weights.formatCompliance) +
      (analysis.contentQuality.overallQuality * weights.contentQuality);

    return Math.round(score);
  }

  generateRecommendations(analysis, resumeData) {
    const recommendations = [];

    // Section completeness recommendations
    if (analysis.sectionCompleteness.percentage < 80) {
      recommendations.push({
        type: 'sections',
        priority: 'high',
        message: 'Complete all major resume sections (Experience, Education, Skills)',
        action: 'Add missing sections to improve ATS parsing'
      });
    }

    // Keyword density recommendations
    if (analysis.keywordDensity.density < 2) {
      recommendations.push({
        type: 'keywords',
        priority: 'high',
        message: 'Increase relevant keyword usage',
        action: 'Add industry-specific terms and job-related keywords'
      });
    }

    // Content quality recommendations
    if (analysis.contentQuality.actionVerbUsage < 5) {
      recommendations.push({
        type: 'content',
        priority: 'medium',
        message: 'Use more action verbs to describe achievements',
        action: 'Start bullet points with strong action verbs like "led", "developed", "increased"'
      });
    }

    if (analysis.contentQuality.quantifiableResults < 3) {
      recommendations.push({
        type: 'content',
        priority: 'medium',
        message: 'Add quantifiable results and metrics',
        action: 'Include specific numbers, percentages, and measurable outcomes'
      });
    }

    // Format compliance recommendations
    if (analysis.formatCompliance.score < 80) {
      recommendations.push({
        type: 'format',
        priority: 'high',
        message: 'Fix formatting issues for better ATS compatibility',
        action: 'Ensure all sections have proper headers and complete information'
      });
    }

    return recommendations;
  }

  extractResumeText(resumeData) {
    let text = '';
    
    text += resumeData.personalInfo?.name || '';
    text += ' ' + (resumeData.summary || '');
    
    resumeData.experience?.forEach(exp => {
      text += ' ' + (exp.company || '') + ' ' + (exp.position || '');
      exp.bullets?.forEach(bullet => text += ' ' + bullet);
    });
    
    resumeData.education?.forEach(edu => {
      text += ' ' + (edu.institution || '') + ' ' + (edu.degree || '');
    });
    
    text += ' ' + (resumeData.skills?.technical?.join(' ') || '');
    text += ' ' + (resumeData.certifications?.join(' ') || '');
    
    return text;
  }
}

// Export singleton instance
export const atsAnalyzer = new ATSAnalyzer();