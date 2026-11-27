import {
  ArticleItem,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SiteSettings,
  SkillItem,
} from '../types/portfolio';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteName: 'Amit Joshi',
  ownerName: 'Amit Joshi',
  tagline: 'Converting Ideas Into Reality.',
  roleSummary: 'Tech Enthusiast | Website Developer | Digital Creator',
  heroDescription:
    'I build clean, responsive websites, practical career utilities for students, and creative digital spaces from Nepal. Explore my projects, free career tools, writing, and photography platform.',
  aboutSummary:
    'I am a curious learner, website developer, and digital creator focused on turning practical ideas into approachable web experiences. Alongside building clean websites and student career tools, I manage digital content and explore visual storytelling.',
  aboutStory:
    'My journey started with curiosity about how websites work behind the scenes and how simple digital tools can save everyday time for students and creators.\n\nToday, I focus on website development fundamentals, version control and cloud deployment workflows, and creative digital platforms—including my dedicated photography showcase at pic.amitjoshi.info.np.\n\nEvery qualification, project, and learning milestone on this site is kept transparent and editable through the portfolio CMS, without inflated claims or buzzwords.',
  photoStudioUrl: 'https://pic.amitjoshi.info.np',
  profileImageUrl: '',
  contactEmail: 'contact@amitjoshi.info.np',
  location: 'Nepal',
  linkedinUrl: 'https://www.linkedin.com',
  githubUrl: 'https://github.com/amitjosee28-commits',
  facebookUrl: 'https://www.facebook.com',
  instagramUrl: 'https://www.instagram.com',
  seoTitle: 'Amit Joshi | Tech Enthusiast, Website Developer & Digital Creator',
  seoDescription:
    'Personal portfolio, student career toolkit (CV Builder, Cover Letter Generator, free online tools), digital projects, and blog by Amit Joshi.',
  seoKeywords:
    'Amit Joshi, website developer, digital creator, student CV builder, cover letter generator, Nepal web portfolio',
};

export const DEFAULT_SKILLS: SkillItem[] = [
  // Website Development
  { id: 'skill-html', name: 'HTML', category: 'Website Development', level: 'Core', order: 1 },
  { id: 'skill-css', name: 'CSS', category: 'Website Development', level: 'Core', order: 2 },
  { id: 'skill-js', name: 'JavaScript', category: 'Website Development', level: 'Core', order: 3 },
  { id: 'skill-rwd', name: 'Responsive Web Design', category: 'Website Development', level: 'Core', order: 4 },

  // Tools & Technologies
  { id: 'skill-github', name: 'GitHub', category: 'Tools & Technologies', level: 'Workflow', order: 1 },
  { id: 'skill-firebase', name: 'Firebase', category: 'Tools & Technologies', level: 'Platform', order: 2 },
  { id: 'skill-cloudflare', name: 'Cloudflare', category: 'Tools & Technologies', level: 'DNS & Edge', order: 3 },
  { id: 'skill-vscode', name: 'Visual Studio Code', category: 'Tools & Technologies', level: 'Editor', order: 4 },

  // Digital Creativity
  { id: 'skill-design', name: 'Graphic Design', category: 'Digital Creativity', level: 'Creative', order: 1 },
  { id: 'skill-social', name: 'Social Media Management', category: 'Digital Creativity', level: 'Creative', order: 2 },
  { id: 'skill-webmgmt', name: 'Website Management', category: 'Digital Creativity', level: 'Operations', order: 3 },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-photo-studio',
    title: 'Amit Joshi Photo Studio',
    slug: 'amit-joshi-photo-studio',
    category: 'Creative Projects',
    summary:
      'A dedicated photography and visual curation showcase hosted on pic.amitjoshi.info.np, designed to present photo stories cleanly.',
    description:
      'Built as a companion visual platform alongside this portfolio, Photo Studio focuses on clean gallery presentation, fast loading across mobile networks, and curated visual storytelling.',
    techStack: ['Responsive Web Design', 'Cloudflare', 'Image Optimization'],
    liveUrl: 'https://pic.amitjoshi.info.np',
    repoUrl: '',
    imageUrl: '',
    featured: true,
    published: true,
    order: 1,
  },
  {
    id: 'proj-career-toolkit',
    title: 'Student Career Toolkit & CV Builder',
    slug: 'student-career-toolkit',
    category: 'Digital Tools',
    summary:
      'Privacy-first browser tools helping students and freshers build ATS-friendly CVs, draft cover letters, and prepare job applications without sign-up walls.',
    description:
      'Includes an interactive multi-template CV builder with A4 PDF print formatting, a ready-made & AI-assisted cover letter composer, and 8 everyday productivity utilities running directly in the browser.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Local Storage', 'Print CSS'],
    liveUrl: '/tools/cv-builder/',
    repoUrl: '',
    imageUrl: '',
    featured: true,
    published: true,
    order: 2,
  },
  {
    id: 'proj-personal-portal',
    title: 'Personal Portfolio & CMS Platform',
    slug: 'personal-portfolio-cms',
    category: 'Web Development',
    summary:
      'A lightweight, SEO-ready personal website backed by Firestore and Firebase Authentication so projects, writing, and profile details stay easy to maintain.',
    description:
      'Designed around an editorial light theme with structured Schema.org metadata, categorized projects, an integrated blog reader, and a protected admin console for updating content anytime.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'GitHub'],
    liveUrl: 'https://amitjoshi.info.np',
    repoUrl: 'https://github.com/amitjosee28-commits/Amit-Joshui',
    imageUrl: '',
    featured: true,
    published: true,
    order: 3,
  },
  {
    id: 'proj-web-utilities',
    title: 'Browser Utility Experiments',
    slug: 'browser-utility-experiments',
    category: 'Experiments',
    summary:
      'A focused suite of client-side helpers for word counting, QR code generation, canvas image resizing/compression, and local password generation.',
    description:
      'Created to test zero-server browser APIs like Canvas 2D image processing and Web Crypto randomness while giving visitors useful everyday tools.',
    techStack: ['JavaScript', 'HTML5 Canvas', 'Web Crypto API'],
    liveUrl: '/tools/',
    repoUrl: '',
    imageUrl: '',
    featured: false,
    published: true,
    order: 4,
  },
];

export const DEFAULT_EDUCATION: EducationItem[] = [
  {
    id: 'edu-current',
    institution: '[Your Current School / College / University]',
    program: '[Degree or Academic Program — Editable in Admin]',
    period: '[Start Year – Present / Graduation Year]',
    location: 'Nepal',
    description:
      'Placeholder academic record. Update with your verified institution, program title, and relevant coursework in the Admin Dashboard.',
    order: 1,
  },
  {
    id: 'edu-self',
    institution: 'Self-Directed Web & Digital Studies',
    program: 'HTML, CSS, JavaScript & Modern Web Workflows',
    period: 'Ongoing',
    location: 'Online / Independent',
    description:
      'Continuous hands-on learning in responsive web design, GitHub collaboration, Cloudflare DNS setup, Firebase integration, and visual layout design.',
    order: 2,
  },
];

export const DEFAULT_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-web-creator',
    role: 'Independent Website Developer & Digital Creator',
    organization: 'Personal Projects & Portfolio (amitjoshi.info.np)',
    period: 'Ongoing',
    type: 'Personal Projects',
    description:
      'Designing, deploying, and maintaining personal websites, student-focused web utilities, and visual showcase platforms using modern web tools.',
    order: 1,
  },
  {
    id: 'exp-placeholder',
    role: '[Optional Internship / Volunteer / Freelance Role]',
    organization: '[Organization or Club Name — Editable in Admin]',
    period: '[Month Year – Month Year]',
    type: 'Editable Placeholder',
    description:
      'Use the Admin Dashboard to add verified internships, campus leadership roles, or freelance website management tasks as you complete them.',
    order: 2,
  },
];

export const DEFAULT_ARTICLES: ArticleItem[] = [
  {
    id: 'art-clean-student-portfolio',
    title: 'Why Every Student Benefits From a Simple Personal Website',
    slug: 'why-every-student-benefits-from-a-simple-personal-website',
    category: 'Career & Learning',
    tags: ['Portfolio', 'Students', 'Web Development'],
    excerpt:
      'A personal website brings your projects, writing, and learning progress together in one calm space you control.',
    content: `Building a personal website does not require flashy animations or complicated terminology. For students and early-career creators, the best portfolio is clear, honest, and easy for someone to scan in under a minute.

Start with three essentials: who you are, what you are currently building or learning, and how someone can reach you.

As you finish class assignments, design experiments, or small utilities, document them concisely with real screenshots and what you learned along the way. Over time, your website becomes a living record of steady growth rather than a static document.`,
    coverImageUrl: '',
    authorName: 'Amit Joshi',
    readingMinutes: 3,
    published: true,
    publishedDate: '2026-11-10',
    updatedDate: '2026-11-18',
  },
  {
    id: 'art-responsive-design-basics',
    title: 'Practical Habits for Cleaner Responsive Web Design',
    slug: 'practical-habits-for-cleaner-responsive-web-design',
    category: 'Web Development',
    tags: ['CSS', 'Responsive Design', 'UI'],
    excerpt:
      'Simple spacing, readable line lengths, and mobile-first layouts make a bigger difference than complex visual effects.',
    content: `When designing pages that feel effortless on both phones and laptops, restraint is one of your strongest tools.

1. Keep comfortable reading widths (around 60–75 characters per line) for articles and descriptions.
2. Leave generous whitespace around headings and cards so content can breathe.
3. Test navigation menus, forms, and buttons on narrow 360px screens before adding secondary details.

Clean hierarchy and predictable buttons build trust immediately with visitors.`,
    coverImageUrl: '',
    authorName: 'Amit Joshi',
    readingMinutes: 4,
    published: true,
    publishedDate: '2026-11-04',
    updatedDate: '2026-11-12',
  },
  {
    id: 'art-ats-cv-checklist',
    title: 'Preparing Your First CV and Cover Letter Without Stress',
    slug: 'preparing-your-first-cv-and-cover-letter',
    category: 'Career Guides',
    tags: ['CV', 'Cover Letter', 'Internships'],
    excerpt:
      'How to organize education, skills, and personal projects clearly—even if you are applying for your very first role.',
    content: `Many students delay applying for internships because they feel their CV looks too short. In reality, hiring teams do not expect years of full-time history from a student.

Focus on clarity:
- Keep your layout single-column with clear dates and readable fonts.
- Highlight coursework, personal projects, or digital creativity tasks that show initiative.
- Pair your CV with a short, honest cover letter explaining why the role interests you.

You can try structuring yours right away using the free local CV Builder and Cover Letter tools on this website.`,
    coverImageUrl: '',
    authorName: 'Amit Joshi',
    readingMinutes: 4,
    published: true,
    publishedDate: '2026-10-26',
    updatedDate: '2026-11-01',
  },
];
