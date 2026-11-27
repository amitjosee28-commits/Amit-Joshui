export type CvCategory = 'student' | 'fresher' | 'experienced' | 'internship';

export type CvTemplateId =
  | 'modern-professional'
  | 'clean-minimal'
  | 'student-fresher'
  | 'classic-professional';

export type CvSectionKey =
  | 'summary'
  | 'education'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'custom';

export interface CvEducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  details: string;
}

export interface CvExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string;
}

export interface CvProjectItem {
  id: string;
  title: string;
  link: string;
  techStack: string;
  description: string;
}

export interface CvCustomSection {
  id: string;
  title: string;
  items: string;
}

export interface CvData {
  category: CvCategory;
  template: CvTemplateId;
  sectionOrder: CvSectionKey[];
  personal: {
    fullName: string;
    headline: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    portfolio: string;
  };
  summary: string;
  education: CvEducationItem[];
  experience: CvExperienceItem[];
  projects: CvProjectItem[];
  skills: {
    technical: string;
    soft: string;
    languages: string;
    tools: string;
  };
  customSections: CvCustomSection[];
}

export interface SavedCvDraft {
  id: string;
  name: string;
  updatedAt: string;
  data: CvData;
}

export const SUMMARY_EXAMPLES: Record<CvCategory, string[]> = {
  student: [
    'Focused IT undergraduate building practical skills in HTML, CSS, JavaScript, and responsive design. Seeking opportunities to contribute to real web projects while learning from experienced developers.',
    'Motivated student passionate about digital design, web interfaces, and clear documentation. Experienced in organizing coursework projects and collaborative campus activities.',
  ],
  fresher: [
    'Recent graduate with a solid foundation in front-end web development, version control with GitHub, and responsive layouts. Eager to join an entry-level team and grow through hands-on delivery.',
  ],
  internship: [
    'Enthusiastic candidate applying for a Web Development Internship. Comfortable with HTML, CSS, JavaScript, and GitHub workflows, with self-directed projects demonstrating clean layout execution.',
  ],
  experienced: [
    'Website developer and digital creator experienced in building responsive web applications, maintaining CMS platforms, and translating client goals into fast, accessible interfaces.',
  ],
};

export function createEmptyCvData(): CvData {
  return {
    category: 'student',
    template: 'modern-professional',
    sectionOrder: ['summary', 'education', 'experience', 'projects', 'skills', 'custom'],
    personal: {
      fullName: '',
      headline: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      portfolio: '',
    },
    summary: '',
    education: [
      {
        id: 'edu-1',
        institution: '',
        degree: '',
        period: '',
        location: '',
        details: '',
      },
    ],
    experience: [],
    projects: [
      {
        id: 'proj-1',
        title: '',
        link: '',
        techStack: '',
        description: '',
      },
    ],
    skills: {
      technical: '',
      soft: '',
      languages: '',
      tools: '',
    },
    customSections: [],
  };
}
