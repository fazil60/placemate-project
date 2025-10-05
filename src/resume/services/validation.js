// Validation utilities for resume data.

export function validateSection(sectionName, data){
  const errors = {};
  switch(sectionName){
    case 'personal':
      if(!data.personalInfo.name) errors.name = 'Name required';
      if(!data.personalInfo.email) errors.email = 'Email required';
      break;
    case 'summary':
      if(!data.summary || data.summary.length < 40) errors.summary = 'Summary should be >= 40 characters';
      break;
    case 'experience':
      if(!data.experience.length) errors.experience = 'At least one experience entry';
      break;
    case 'education':
      if(!data.education.length) errors.education = 'At least one education entry';
      break;
    case 'skills':
      if(!data.skills.technical.length) errors.skills = 'Add technical skills';
      break;
    default:
      break;
  }
  return errors;
}

export function isStepValid(sectionName, data){
  return Object.keys(validateSection(sectionName, data)).length === 0;
}
