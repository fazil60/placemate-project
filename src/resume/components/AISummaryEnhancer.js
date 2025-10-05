import React, { useState } from 'react';
import { enhancedAIService } from '../../services/enhancedAIResumeService';

/**
 * AI-Powered Summary Enhancement Component
 * Provides intelligent suggestions and auto-generation for professional summaries
 */
const AISummaryEnhancer = ({ currentSummary, onSummaryChange, userProfile }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [enhancementType, setEnhancementType] = useState('professional');

  // Enhancement types
  const enhancementTypes = {
    professional: {
      name: 'Professional',
      icon: '💼',
      description: 'Formal and corporate-friendly tone'
    },
    dynamic: {
      name: 'Dynamic',
      icon: '⚡',
      description: 'Energetic and achievement-focused'
    },
    technical: {
      name: 'Technical',
      icon: '🔧',
      description: 'Technical skills and expertise focused'
    },
    leadership: {
      name: 'Leadership',
      icon: '👑',
      description: 'Management and leadership qualities'
    },
    creative: {
      name: 'Creative',
      icon: '🎨',
      description: 'Creative and innovative approach'
    }
  };

  // Generate AI-enhanced summary
  const generateEnhancedSummary = async () => {
    if (!currentSummary || currentSummary.length < 10) {
      alert('Please write at least a brief summary first (minimum 10 characters)');
      return;
    }

    setIsGenerating(true);
    try {
      // Initialize AI service if needed
      await enhancedAIService.initialize();

      // Create context from user profile
      const context = {
        summary: currentSummary,
        experience: userProfile?.experience || [],
        skills: userProfile?.skills || {},
        education: userProfile?.education || [],
        title: userProfile?.title || '',
        enhancementType: enhancementType
      };

      // Generate multiple variations
      const variations = await generateSummaryVariations(context);
      setSuggestions(variations);
      setShowSuggestions(true);

    } catch (error) {
      console.error('AI enhancement error:', error);
      // Fallback to local enhancement
      const localVariations = generateLocalEnhancements(currentSummary, enhancementType);
      setSuggestions(localVariations);
      setShowSuggestions(true);
    } finally {
      setIsGenerating(false);
    }
  };

  // Generate summary variations using AI
  const generateSummaryVariations = async (context) => {
    try {
      const response = await fetch(`${enhancedAIService.baseURL}/enhance-summary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(context)
      });

      if (!response.ok) throw new Error('AI service unavailable');
      
      const result = await response.json();
      return result.variations || [];
    } catch (error) {
      throw error;
    }
  };

  // Fallback local enhancement
  const generateLocalEnhancements = (summary, type) => {
    const enhancements = {
      professional: [
        `${summary} Demonstrated expertise in delivering high-quality results while maintaining professional excellence.`,
        `Results-driven professional with proven track record. ${summary} Committed to continuous improvement and organizational success.`,
        `${summary} Known for strong analytical skills, attention to detail, and ability to work effectively in team environments.`
      ],
      dynamic: [
        `High-energy professional who thrives in fast-paced environments. ${summary} Passionate about driving innovation and exceeding expectations.`,
        `${summary} Dynamic achiever with a track record of turning challenges into opportunities for growth and success.`,
        `Motivated and results-oriented professional. ${summary} Consistently delivers exceptional performance under pressure.`
      ],
      technical: [
        `${summary} Strong technical background with expertise in modern technologies and best practices.`,
        `Technically proficient professional with deep understanding of industry standards. ${summary} Experience in implementing scalable solutions.`,
        `${summary} Combines technical expertise with problem-solving abilities to deliver innovative solutions.`
      ],
      leadership: [
        `Accomplished leader with proven ability to inspire and guide teams. ${summary} Experience in strategic planning and organizational development.`,
        `${summary} Strong leadership qualities with focus on team development, process improvement, and achieving organizational goals.`,
        `Visionary leader who builds high-performing teams. ${summary} Track record of successful project management and stakeholder engagement.`
      ],
      creative: [
        `Creative professional who brings fresh perspectives to complex challenges. ${summary} Passionate about innovative design and user experience.`,
        `${summary} Combines creativity with strategic thinking to develop compelling solutions that resonate with target audiences.`,
        `Innovative thinker with artistic vision. ${summary} Experience in translating creative concepts into practical, impactful results.`
      ]
    };

    return enhancements[type] || enhancements.professional;
  };

  // Smart enhancement suggestions based on content analysis
  const getSmartSuggestions = () => {
    if (!currentSummary) return [];

    const suggestions = [];
    const text = currentSummary.toLowerCase();

    if (!text.includes('year') && !text.includes('experience')) {
      suggestions.push('💡 Consider mentioning your years of experience');
    }
    if (!text.includes('skill') && !text.includes('expert')) {
      suggestions.push('💡 Highlight your key skills or expertise areas');
    }
    if (!text.includes('achieve') && !text.includes('result') && !text.includes('success')) {
      suggestions.push('💡 Add specific achievements or results');
    }
    if (text.length < 50) {
      suggestions.push('💡 Expand your summary for better impact (aim for 2-3 sentences)');
    }
    if (text.length > 200) {
      suggestions.push('💡 Consider shortening for better readability');
    }

    return suggestions;
  };

  const containerStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '24px',
    border: '2px solid #e5e7eb',
    marginBottom: '24px',
    fontFamily: 'Inter, sans-serif'
  };

  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px'
  };

  const titleStyle = {
    fontSize: '18px',
    fontWeight: '700',
    color: '#111827',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  const buttonStyle = {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    padding: '12px 20px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    disabled: {
      opacity: 0.6,
      cursor: 'not-allowed'
    }
  };

  const typeSelectStyle = {
    padding: '8px 12px',
    borderRadius: '8px',
    border: '2px solid #e5e7eb',
    backgroundColor: '#ffffff',
    fontSize: '14px',
    fontFamily: 'Inter, sans-serif',
    cursor: 'pointer',
    transition: 'border-color 0.3s ease'
  };

  const suggestionStyle = {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '16px',
    marginBottom: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    position: 'relative'
  };

  const smartTipStyle = {
    backgroundColor: '#fef3c7',
    border: '1px solid #fbbf24',
    borderRadius: '8px',
    padding: '12px',
    marginBottom: '16px',
    fontSize: '14px',
    color: '#92400e'
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h3 style={titleStyle}>
          🤖 AI Summary Enhancer
        </h3>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <select 
            style={typeSelectStyle}
            value={enhancementType}
            onChange={(e) => setEnhancementType(e.target.value)}
          >
            {Object.entries(enhancementTypes).map(([key, type]) => (
              <option key={key} value={key}>
                {type.icon} {type.name}
              </option>
            ))}
          </select>
          <button
            style={buttonStyle}
            onClick={generateEnhancedSummary}
            disabled={isGenerating || !currentSummary}
            onMouseEnter={(e) => {
              if (!isGenerating && currentSummary) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 15px -3px rgba(0, 0, 0, 0.1)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            }}
          >
            {isGenerating ? '🔄 Enhancing...' : '✨ Enhance Summary'}
          </button>
        </div>
      </div>

      {/* Enhancement Type Description */}
      <div style={{
        fontSize: '14px',
        color: '#6b7280',
        marginBottom: '20px',
        padding: '12px',
        backgroundColor: '#f9fafb',
        borderRadius: '8px'
      }}>
        <strong>{enhancementTypes[enhancementType].name} Style:</strong> {enhancementTypes[enhancementType].description}
      </div>

      {/* Smart Suggestions */}
      {getSmartSuggestions().length > 0 && (
        <div style={smartTipStyle}>
          <strong>💡 Quick Tips:</strong>
          <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px' }}>
            {getSmartSuggestions().map((tip, index) => (
              <li key={index} style={{ marginBottom: '4px' }}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {/* AI Generated Suggestions */}
      {showSuggestions && suggestions.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h4 style={{
            fontSize: '16px',
            fontWeight: '600',
            color: '#111827',
            marginBottom: '16px'
          }}>
            AI-Generated Suggestions:
          </h4>
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              style={suggestionStyle}
              onClick={() => onSummaryChange(suggestion)}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#f1f5f9';
                e.target.style.borderColor = '#3b82f6';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#f8fafc';
                e.target.style.borderColor = '#e2e8f0';
              }}
            >
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                fontSize: '12px',
                fontWeight: '600',
                color: '#3b82f6',
                backgroundColor: '#dbeafe',
                padding: '4px 8px',
                borderRadius: '12px'
              }}>
                Click to use
              </div>
              <div style={{
                fontSize: '14px',
                lineHeight: '1.6',
                color: '#374151',
                paddingRight: '80px'
              }}>
                {suggestion}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Instructions */}
      <div style={{
        marginTop: '20px',
        fontSize: '13px',
        color: '#6b7280',
        fontStyle: 'italic',
        textAlign: 'center'
      }}>
        Write a brief summary first, then click "Enhance Summary" to get AI-powered improvements tailored to your chosen style.
      </div>
    </div>
  );
};

export default AISummaryEnhancer;