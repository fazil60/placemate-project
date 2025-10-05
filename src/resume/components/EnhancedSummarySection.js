import React, { useState } from 'react';
import { generateAISummary, enhanceExistingSummary, getActionVerbSuggestions } from '../../services/aiSummaryService';

/**
 * Enhanced AI-Powered Professional Summary Component
 * Features AI generation, enhancement, and action verb suggestions
 */
const EnhancedSummarySection = ({ data, setData, errors, keywordData }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState(null);
  const [showAlternatives, setShowAlternatives] = useState(false);

  // Modern styling for the enhanced summary section
  const styles = {
    sectionContainer: {
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '28px',
      marginBottom: '20px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
      border: '1px solid #f1f3f4'
    },
    sectionHeader: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#1f2937',
      marginBottom: '8px'
    },
    sectionDescription: {
      fontSize: '14px',
      color: '#6b7280',
      marginBottom: '24px',
      lineHeight: '1.5'
    },
    inputGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      fontSize: '13px',
      fontWeight: '500',
      color: '#4b5563',
      marginBottom: '8px',
      textTransform: 'uppercase',
      letterSpacing: '0.025em'
    },
    textarea: {
      width: '100%',
      padding: '16px',
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      lineHeight: '1.6',
      resize: 'vertical',
      minHeight: '120px',
      fontFamily: 'inherit',
      transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
      backgroundColor: '#fafafa'
    },
    textareaFocused: {
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
      backgroundColor: '#ffffff'
    },
    buttonRow: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap',
      marginBottom: '20px'
    },
    primaryButton: {
      padding: '12px 20px',
      backgroundColor: '#3b82f6',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    secondaryButton: {
      padding: '12px 20px',
      backgroundColor: 'transparent',
      color: '#3b82f6',
      border: '2px solid #3b82f6',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    },
    aiSuggestionBox: {
      backgroundColor: '#f0f9ff',
      border: '1px solid #bae6fd',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '20px'
    },
    suggestionHeader: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#0c4a6e',
      marginBottom: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    alternativeOption: {
      backgroundColor: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '6px',
      padding: '12px',
      marginBottom: '8px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      fontSize: '14px',
      lineHeight: '1.5'
    },
    actionVerbsContainer: {
      backgroundColor: '#f9fafb',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      padding: '16px',
      marginTop: '16px'
    },
    actionVerbsHeader: {
      fontSize: '13px',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '12px'
    },
    verbsGrid: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px'
    },
    verbButton: {
      padding: '6px 12px',
      backgroundColor: '#ffffff',
      border: '1px solid #d1d5db',
      borderRadius: '16px',
      fontSize: '12px',
      fontWeight: '500',
      color: '#374151',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    },
    keywordTag: {
      padding: '4px 8px',
      backgroundColor: '#dbeafe',
      color: '#1e40af',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500',
      margin: '2px'
    },
    errorText: {
      color: '#ef4444',
      fontSize: '12px',
      marginTop: '4px'
    },
    loadingSpinner: {
      display: 'inline-block',
      width: '16px',
      height: '16px',
      border: '2px solid #ffffff',
      borderTop: '2px solid transparent',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }
  };

  /**
   * Generates AI-powered summary based on all resume data
   */
  const handleGenerateAISummary = async () => {
    setIsGenerating(true);
    try {
      const result = await generateAISummary(data);
      setAiSuggestions(result);
      setShowAlternatives(true);
      
      // Automatically set the main generated summary
      setData(prevData => ({
        ...prevData,
        summary: result.summary
      }));
    } catch (error) {
      console.error('Failed to generate AI summary:', error);
      // Show user-friendly error message
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * Enhances existing summary using AI
   */
  const handleEnhanceSummary = async () => {
    if (!data.summary?.trim()) {
      alert('Please write a summary first, then use AI to enhance it.');
      return;
    }

    setIsEnhancing(true);
    try {
      const result = await enhanceExistingSummary(data.summary, data);
      setAiSuggestions(result);
      
      // Show enhanced version as an alternative
      setShowAlternatives(true);
    } catch (error) {
      console.error('Failed to enhance summary:', error);
    } finally {
      setIsEnhancing(false);
    }
  };

  /**
   * Selects an alternative summary option
   */
  const selectAlternative = (summaryText) => {
    setData(prevData => ({
      ...prevData,
      summary: summaryText
    }));
    setShowAlternatives(false);
  };

  /**
   * Inserts action verb into summary
   */
  const insertActionVerb = (verb) => {
    const currentSummary = data.summary || '';
    const caretPosition = document.querySelector('#summary-textarea')?.selectionStart || currentSummary.length;
    
    const beforeCaret = currentSummary.substring(0, caretPosition);
    const afterCaret = currentSummary.substring(caretPosition);
    
    // Add space before verb if needed
    const needsSpace = beforeCaret.length > 0 && !beforeCaret.endsWith(' ');
    const verbToInsert = needsSpace ? ` ${verb}` : verb;
    
    const newSummary = beforeCaret + verbToInsert + afterCaret;
    
    setData(prevData => ({
      ...prevData,
      summary: newSummary
    }));
  };

  // Get action verb suggestions
  const actionVerbs = getActionVerbSuggestions(data);

  return (
    <div style={styles.sectionContainer}>
      {/* Section Header */}
      <div>
        <h3 style={styles.sectionHeader}>✨ AI-Powered Professional Summary</h3>
        <p style={styles.sectionDescription}>
          Create a compelling 2-3 sentence summary that highlights your key skills and achievements. 
          Use our AI to automatically generate or enhance your summary based on your resume content.
        </p>
      </div>

      {/* AI Action Buttons */}
      <div style={styles.buttonRow}>
        <button
          onClick={handleGenerateAISummary}
          disabled={isGenerating}
          style={{
            ...styles.primaryButton,
            opacity: isGenerating ? 0.7 : 1,
            cursor: isGenerating ? 'not-allowed' : 'pointer'
          }}
        >
          {isGenerating ? (
            <>
              <div style={styles.loadingSpinner}></div>
              Generating...
            </>
          ) : (
            <>
              🤖 Generate AI Summary
            </>
          )}
        </button>

        <button
          onClick={handleEnhanceSummary}
          disabled={isEnhancing || !data.summary?.trim()}
          style={{
            ...styles.secondaryButton,
            opacity: (isEnhancing || !data.summary?.trim()) ? 0.5 : 1,
            cursor: (isEnhancing || !data.summary?.trim()) ? 'not-allowed' : 'pointer'
          }}
        >
          {isEnhancing ? (
            <>
              <div style={styles.loadingSpinner}></div>
              Enhancing...
            </>
          ) : (
            <>
              ✨ Enhance Existing
            </>
          )}
        </button>
      </div>

      {/* AI Suggestions Box */}
      {aiSuggestions && showAlternatives && (
        <div style={styles.aiSuggestionBox}>
          <div style={styles.suggestionHeader}>
            🎯 AI Suggestions
            <button
              onClick={() => setShowAlternatives(false)}
              style={{
                marginLeft: 'auto',
                background: 'none',
                border: 'none',
                fontSize: '18px',
                cursor: 'pointer',
                color: '#6b7280'
              }}
            >
              ×
            </button>
          </div>

          {/* Enhanced Summary Option */}
          {aiSuggestions.enhancedSummary && (
            <div
              style={styles.alternativeOption}
              onClick={() => selectAlternative(aiSuggestions.enhancedSummary)}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
            >
              <strong>Enhanced Version:</strong><br />
              {aiSuggestions.enhancedSummary}
            </div>
          )}

          {/* Alternative Versions */}
          {aiSuggestions.alternatives?.map((alt, index) => (
            <div
              key={index}
              style={styles.alternativeOption}
              onClick={() => selectAlternative(alt)}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
            >
              <strong>Alternative {index + 1}:</strong><br />
              {alt}
            </div>
          ))}

          {/* Key Strengths */}
          {aiSuggestions.keyStrengths?.length > 0 && (
            <div style={{ marginTop: '12px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#374151' }}>
                Key Strengths Identified:
              </div>
              <div>
                {aiSuggestions.keyStrengths.map((strength, index) => (
                  <span key={index} style={styles.keywordTag}>
                    {strength}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Summary Input */}
      <div style={styles.inputGroup}>
        <label style={styles.label}>Professional Summary *</label>
        <textarea
          id="summary-textarea"
          value={data.summary || ''}
          onChange={(e) => setData(prevData => ({ ...prevData, summary: e.target.value }))}
          placeholder="Enter your professional summary or use AI to generate one..."
          style={styles.textarea}
          onFocus={(e) => e.target.style = { ...styles.textarea, ...styles.textareaFocused }}
          onBlur={(e) => e.target.style = styles.textarea}
        />
        {errors.summary && <div style={styles.errorText}>{errors.summary}</div>}
      </div>

      {/* Missing Keywords Suggestions */}
      {keywordData && keywordData.additional?.length > 0 && (
        <div style={styles.aiSuggestionBox}>
          <div style={styles.suggestionHeader}>
            💡 Missing Keywords to Consider
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {keywordData.additional.slice(0, 12).map((keyword, i) => (
              <span 
                key={i} 
                style={{
                  ...styles.keywordTag,
                  cursor: 'pointer',
                  backgroundColor: '#fef3c7',
                  color: '#92400e'
                }}
                onClick={() => {
                  const currentSummary = data.summary || '';
                  const newSummary = currentSummary + (currentSummary ? ' ' : '') + keyword;
                  setData(prevData => ({ ...prevData, summary: newSummary }));
                }}
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Action Verbs Helper */}
      {actionVerbs.length > 0 && (
        <div style={styles.actionVerbsContainer}>
          <div style={styles.actionVerbsHeader}>
            💪 Suggested Action Verbs
          </div>
          <div style={styles.verbsGrid}>
            {actionVerbs.map((verb) => (
              <button
                key={verb}
                onClick={() => insertActionVerb(verb)}
                style={styles.verbButton}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#3b82f6';
                  e.target.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#ffffff';
                  e.target.style.color = '#374151';
                }}
              >
                {verb}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* CSS for loading animation */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default EnhancedSummarySection;