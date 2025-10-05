// Simple test component to verify ResumeBuilderPro works
import React from 'react';
import { ResumeBuilderPro } from './resume/components';

function TestResumeBuilder() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Resume Builder Test</h1>
      <ResumeBuilderPro 
        selectedTemplate={{ name: 'Default Template', atsCompatible: false }}
        onResumeChange={(data) => console.log('Resume changed:', data)}
      />
    </div>
  );
}

export default TestResumeBuilder;