import React, { useRef, useEffect, useState } from 'react';

// Enhanced textarea with keyword highlighting overlay
export default function HighlightTextarea({ 
  value, 
  onChange, 
  placeholder = '', 
  style = {},
  highlightTerms = [],
  missingTerms = [],
  disabled = false 
}) {
  const textareaRef = useRef(null);
  const overlayRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const updateDimensions = () => {
      setDimensions({
        width: textarea.clientWidth,
        height: textarea.clientHeight
      });
    };

    updateDimensions();
    const resizeObserver = new ResizeObserver(updateDimensions);
    resizeObserver.observe(textarea);

    return () => resizeObserver.disconnect();
  }, []);

  const syncScroll = () => {
    if (textareaRef.current && overlayRef.current) {
      overlayRef.current.scrollTop = textareaRef.current.scrollTop;
      overlayRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const generateHighlightedContent = () => {
    if (!value || (!highlightTerms.length && !missingTerms.length)) {
      return value;
    }

    let result = value;
    const allTerms = [...highlightTerms, ...missingTerms];
    
    // Sort by length (longest first) to avoid partial matches
    allTerms.sort((a, b) => b.length - a.length);
    
    allTerms.forEach(term => {
      const isMissing = missingTerms.includes(term);
      const regex = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      const className = isMissing ? 'missing-term' : 'highlight-term';
      result = result.replace(regex, `<span class="${className}">$&</span>`);
    });

    return result;
  };

  const baseTextareaStyle = {
    width: '100%',
    minHeight: 120,
    padding: 12,
    border: '1px solid #e2e8f0',
    borderRadius: 6,
    fontSize: 14,
    fontFamily: 'inherit',
    lineHeight: 1.5,
    resize: 'vertical',
    background: 'transparent',
    position: 'relative',
    zIndex: 2,
    ...style
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: dimensions.width,
    height: dimensions.height,
    padding: 12,
    border: '1px solid transparent',
    borderRadius: 6,
    fontSize: 14,
    fontFamily: 'inherit',
    lineHeight: 1.5,
    color: 'transparent',
    whiteSpace: 'pre-wrap',
    wordWrap: 'break-word',
    overflow: 'hidden',
    pointerEvents: 'none',
    zIndex: 1
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block', width: '100%' }}>
      {/* Highlight overlay */}
      <div
        ref={overlayRef}
        style={overlayStyle}
        dangerouslySetInnerHTML={{ __html: generateHighlightedContent() }}
      />
      
      {/* Actual textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={onChange}
        onScroll={syncScroll}
        placeholder={placeholder}
        disabled={disabled}
        style={baseTextareaStyle}
      />
      
      {/* CSS for highlight styling */}
      <style>{`
        .highlight-term {
          background-color: #dbeafe;
          color: #1e40af;
          padding: 1px 2px;
          border-radius: 2px;
        }
        .missing-term {
          background-color: #fee2e2;
          color: #dc2626;
          padding: 1px 2px;
          border-radius: 2px;
          border: 1px dashed #f87171;
        }
      `}</style>
    </div>
  );
}