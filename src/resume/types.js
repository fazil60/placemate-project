// Central type-like JSDoc definitions for the Enhanced Resume module.

/** @typedef {Object} ExperienceItem
 *  @property {string} jobTitle
 *  @property {string} company
 *  @property {string} location
 *  @property {string} startDate
 *  @property {string} endDate
 *  @property {boolean} current
 *  @property {string[]} responsibilities
 *  @property {string} employmentType - full-time, part-time, contract, etc.
 */

/** @typedef {Object} EducationItem
 *  @property {string} institution
 *  @property {string} degree
 *  @property {string} major
 *  @property {string} startDate
 *  @property {string} endDate
 *  @property {boolean} current
 *  @property {string} gpa
 *  @property {string[]} achievements
 *  @property {string} location
 */

/** @typedef {Object} ProjectItem
 *  @property {string} title
 *  @property {string} description
 *  @property {string[]} technologies
 *  @property {string} role
 *  @property {string} impact
 *  @property {string} link
 *  @property {string} github
 *  @property {string} duration
 */

/** @typedef {Object} InternshipItem
 *  @property {string} company
 *  @property {string} position
 *  @property {string} location
 *  @property {string} startDate
 *  @property {string} endDate
 *  @property {string[]} responsibilities
 *  @property {string} impact
 */

/** @typedef {Object} AwardItem
 *  @property {string} title
 *  @property {string} organization
 *  @property {string} date
 *  @property {string} description
 */

/** @typedef {Object} ActivityItem
 *  @property {string} name
 *  @property {string} role
 *  @property {string} organization
 *  @property {string} duration
 *  @property {string} description
 */

/** @typedef {Object} LanguageItem
 *  @property {string} language
 *  @property {string} proficiency - Native, Fluent, Advanced, Intermediate, Basic
 */

/** @typedef {Object} ReferenceItem
 *  @property {string} name
 *  @property {string} position
 *  @property {string} company
 *  @property {string} email
 *  @property {string} phone
 *  @property {string} relationship
 */

/** @typedef {Object} PersonalInfo
 *  @property {string} name
 *  @property {string} email
 *  @property {string} phone
 *  @property {string} address
 *  @property {string} city
 *  @property {string} state
 *  @property {string} zipCode
 *  @property {string} country
 *  @property {string} linkedin
 *  @property {string} github
 *  @property {string} portfolio
 *  @property {string} profilePhoto - base64 encoded image or file URL
 */

/** @typedef {Object} CareerInfo
 *  @property {string} objective
 *  @property {string} summary
 *  @property {string} targetRole
 *  @property {string} targetIndustry
 */

/** @typedef {Object} SkillsInfo
 *  @property {string[]} technical
 *  @property {string[]} soft
 *  @property {string[]} certifications
 *  @property {string[]} tools
 *  @property {string[]} frameworks
 */

/** @typedef {Object} ResumeData
 *  @property {PersonalInfo} personalInfo
 *  @property {CareerInfo} careerInfo
 *  @property {ExperienceItem[]} experience
 *  @property {EducationItem[]} education
 *  @property {ProjectItem[]} projects
 *  @property {InternshipItem[]} internships
 *  @property {SkillsInfo} skills
 *  @property {AwardItem[]} awards
 *  @property {ActivityItem[]} activities
 *  @property {LanguageItem[]} languages
 *  @property {string[]} interests
 *  @property {ReferenceItem[]} references
 *  @property {{id:string,title:string,items:string[] }[]} customSections
 *  @property {Object} metadata - creation date, last modified, template used, etc.
 */

export const DEFAULT_RESUME = () => ({
  personalInfo: { 
    name: '', 
    email: '', 
    phone: '', 
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    linkedin: '', 
    github: '', 
    portfolio: '',
    profilePhoto: ''
  },
  careerInfo: {
    objective: '',
    summary: '',
    targetRole: '',
    targetIndustry: ''
  },
  experience: [
    // {
    //   jobTitle: '',
    //   company: '',
    //   location: '',
    //   startDate: '',
    //   endDate: '',
    //   current: false,
    //   responsibilities: [''],
    //   employmentType: 'full-time'
    // }
  ],
  education: [
    // {
    //   institution: '',
    //   degree: '',
    //   major: '',
    //   startDate: '',
    //   endDate: '',
    //   current: false,
    //   gpa: '',
    //   achievements: [''],
    //   location: ''
    // }
  ],
  projects: [
    // {
    //   title: '',
    //   description: '',
    //   technologies: [],
    //   role: '',
    //   impact: '',
    //   link: '',
    //   github: '',
    //   duration: ''
    // }
  ],
  internships: [
    // {
    //   company: '',
    //   position: '',
    //   location: '',
    //   startDate: '',
    //   endDate: '',
    //   responsibilities: [''],
    //   impact: ''
    // }
  ],
  skills: { 
    technical: [], 
    soft: [],
    certifications: [],
    tools: [],
    frameworks: []
  },
  certifications: [
    // {
    //   id: '',
    //   name: '',
    //   issuer: '',
    //   date: '',
    //   credentialId: '',
    //   link: ''
    // }
  ],
  awards: [
    // {
    //   title: '',
    //   organization: '',
    //   date: '',
    //   description: ''
    // }
  ],
  activities: [
    // {
    //   name: '',
    //   role: '',
    //   organization: '',
    //   duration: '',
    //   description: ''
    // }
  ],
  languages: [
    // {
    //   language: '',
    //   proficiency: 'Intermediate'
    // }
  ],
  interests: [],
  references: [
    // {
    //   name: '',
    //   position: '',
    //   company: '',
    //   email: '',
    //   phone: '',
    //   relationship: ''
    // }
  ],
  customSections: [],
  metadata: {
    createdAt: new Date().toISOString(),
    lastModified: new Date().toISOString(),
    templateUsed: 'modern',
    version: '2.0'
  }
});
