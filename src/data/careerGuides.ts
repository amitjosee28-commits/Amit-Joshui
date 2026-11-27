import { CareerGuide } from '../types/portfolio';

export const CAREER_GUIDES: CareerGuide[] = [
  {
    slug: 'cv-writing-guide',
    title: 'How to Write a Clear, Student-Friendly CV',
    category: 'CV & Resume',
    summary: 'Structure your education, coursework, projects, and practical skills onto a clean 1-page CV that reads smoothly for both hiring managers and ATS software.',
    readTime: '6 min read',
    lastUpdated: 'November 2026',
    steps: [
      {
        heading: '1. Keep formatting clean and single-column',
        detail: 'Use consistent margins, readable typography, and clear section headings (Education, Projects, Skills, Experience). Avoid heavy multi-color graphics or tables that can confuse applicant tracking systems.',
      },
      {
        heading: '2. Lead with your strongest asset',
        detail: 'As a student or fresher, place your Education and key Academic or Personal Projects ahead of part-time unrelated work. Mention relevant coursework, labs, or capstone modules.',
      },
      {
        heading: '3. Describe outcomes with action verbs',
        detail: 'Instead of writing "Responsible for making a website," write "Built a responsive portfolio site using HTML, CSS, and JavaScript, improving mobile readability."',
      },
      {
        heading: '4. Proofread contact details and links',
        detail: 'Verify your email address, phone number, GitHub, and LinkedIn links work properly before exporting to PDF.',
      },
    ],
    examples: [
      {
        label: 'Strong Project Bullet',
        content: 'Designed and deployed a browser-based CV builder using React and TypeScript with local draft storage and A4 print formatting.',
      },
      {
        label: 'Student Objective / Summary Example',
        content: 'Detail-oriented IT student focusing on responsive web design, front-end fundamentals, and accessible user interfaces. Seeking a web development internship to contribute to real-world digital products.',
      },
    ],
    relatedLinks: [
      { label: 'Open CV Builder Tool', path: '/tools/cv-builder/' },
      { label: 'Cover Letter Guide', path: '/career/cover-letter-guide' },
    ],
  },
  {
    slug: 'cover-letter-guide',
    title: 'Writing a Focused Cover Letter Without Overwriting',
    category: 'Cover Letters',
    summary: 'Learn a practical three-paragraph formula to introduce yourself, connect your projects to the role, and close politely.',
    readTime: '5 min read',
    lastUpdated: 'November 2026',
    steps: [
      {
        heading: '1. Address a real person or clear team title',
        detail: 'Start with "Dear [Hiring Manager Name]," if available, or "Dear Hiring Team," rather than outdated greetings like "To Whom It May Concern."',
      },
      {
        heading: '2. State the role and your current focus',
        detail: 'In 2–3 sentences, mention the exact role you are applying for, where you found it, and your current academic or technical focus.',
      },
      {
        heading: '3. Highlight 1–2 concrete examples',
        detail: 'Connect one academic project, freelance task, or creative workflow directly to what the role asks for. Honesty and clarity always outperform exaggerated buzzwords.',
      },
      {
        heading: '4. Close respectfully with next steps',
        detail: 'Thank the reader for their time, mention your attached CV, and express openness to an introductory conversation.',
      },
    ],
    examples: [
      {
        label: 'Opening Paragraph Template',
        content: 'Dear [Hiring Manager Name], I am writing to apply for the [Role Title] position at [Company Name]. As a student passionate about web development and practical digital tools, I enjoy turning ideas into clean, user-friendly web experiences.',
      },
    ],
    relatedLinks: [
      { label: 'Open Cover Letter Generator', path: '/tools/cover-letter/' },
      { label: 'Internship Application Guide', path: '/career/internship-application-tips' },
    ],
  },
  {
    slug: 'interview-preparation',
    title: 'Practical Interview Preparation Checklist for Students',
    category: 'Interviews',
    summary: 'Prepare calmly for HR screens and beginner technical interviews by organizing project stories and thoughtful questions.',
    readTime: '7 min read',
    lastUpdated: 'November 2026',
    steps: [
      {
        heading: '1. Prepare a concise 60-second introduction',
        detail: 'Cover who you are, what you are studying or building right now, and why this specific opportunity interests you.',
      },
      {
        heading: '2. Practice explaining 2 projects step by step',
        detail: 'Be ready to explain what problem the project solved, which tools you chose, one challenge you faced, and what you would improve next.',
      },
      {
        heading: '3. Review fundamentals honestly',
        detail: 'If you do not know an advanced topic during an interview, state clearly what you do know and how you would look up or test the answer.',
      },
      {
        heading: '4. Bring 2 genuine questions for the interviewer',
        detail: 'Ask about day-to-day workflows, mentorship style, or what a successful first 90 days looks like in the role.',
      },
    ],
    examples: [
      {
        label: 'Question to Ask an Interviewer',
        content: 'What tools and collaboration habits does the team rely on most during a typical week, and how do junior team members usually get feedback?',
      },
    ],
    relatedLinks: [
      { label: 'Professional Email Guide', path: '/career/professional-email-writing' },
      { label: 'Open CV Builder', path: '/tools/cv-builder/' },
    ],
  },
  {
    slug: 'internship-application-tips',
    title: 'How to Apply for Internships With Limited Experience',
    category: 'Internships',
    summary: 'Turn coursework, personal side projects, and campus collaboration into credible proof of initiative when applying for your first internship.',
    readTime: '6 min read',
    lastUpdated: 'November 2026',
    steps: [
      {
        heading: '1. Publish 2–3 small finished projects',
        detail: 'Employers hiring interns look for curiosity and follow-through. Even a clean portfolio site, utility tool, or class web app with clear README notes makes a strong impression.',
      },
      {
        heading: '2. Tailor your CV and email to each company',
        detail: 'Read the role description carefully and highlight matching tools (such as HTML, CSS, JavaScript, GitHub, or graphic design) near the top.',
      },
      {
        heading: '3. Keep applications organized',
        detail: 'Track company name, role title, date applied, and follow-up dates in a simple spreadsheet so you never miss replies.',
      },
    ],
    examples: [
      {
        label: 'What Counts as Relevant Experience',
        content: 'Personal web tools, open-source documentation fixes, student club website updates, and design work for local events all demonstrate practical capability.',
      },
    ],
    relatedLinks: [
      { label: 'Create an Internship Cover Letter', path: '/tools/cover-letter/' },
      { label: 'Build a Student CV', path: '/tools/cv-builder/' },
    ],
  },
  {
    slug: 'professional-email-writing',
    title: 'Professional Email Writing for Job & Internship Seekers',
    category: 'Communication',
    summary: 'Write clear subject lines, polite messages, and clean attachments when emailing recruiters, mentors, or clients.',
    readTime: '4 min read',
    lastUpdated: 'November 2026',
    steps: [
      {
        heading: '1. Use an informative subject line',
        detail: 'Include the role title and your full name, such as "Application for Web Development Intern – [Your Name]".',
      },
      {
        heading: '2. Put the key request in the first two lines',
        detail: 'Keep the email body scannable: state why you are writing, summarize 1–2 relevant skills, and mention your attached PDF CV.',
      },
      {
        heading: '3. Name attachments cleanly',
        detail: 'Save files as "Your-Name-CV.pdf" rather than "document_final_v3.pdf".',
      },
    ],
    examples: [
      {
        label: 'Cold Inquiry Email Template',
        content: 'Subject: Internship Inquiry – Web Development | [Your Name]\n\nHello [Name],\n\nI have been following [Organization]’s work and wanted to ask whether you expect to open internship roles for web development students in the upcoming term. I have attached my CV and portfolio link for your reference.\n\nThank you for your time,\n[Your Name]',
      },
    ],
    relatedLinks: [
      { label: 'Word & Character Counter', path: '/tools/' },
      { label: 'Cover Letter Generator', path: '/tools/cover-letter/' },
    ],
  },
  {
    slug: 'job-application-tips',
    title: 'Smart Job Application Habits That Save Time',
    category: 'Job Search',
    summary: 'Avoid mass-copying generic applications. Focus on role fit, readable documents, and consistent weekly progress.',
    readTime: '5 min read',
    lastUpdated: 'November 2026',
    steps: [
      {
        heading: '1. Prioritize quality over volume',
        detail: 'Applying thoughtfully to 5 matching roles with tailored cover letters usually produces better callbacks than sending 40 identical forms.',
      },
      {
        heading: '2. Test every link in incognito mode',
        detail: 'Make sure your portfolio, GitHub repositories, and live demo URLs load cleanly without login walls.',
      },
      {
        heading: '3. Follow up politely once after 7–10 days',
        detail: 'A short, respectful follow-up email shows genuine interest without being pushy.',
      },
    ],
    examples: [
      {
        label: '7-Day Follow-Up Note',
        content: 'Hello [Name], I wanted to kindly follow up on my application for [Role Title] submitted on [Date]. Please let me know if any additional portfolio samples would be helpful.',
      },
    ],
    relatedLinks: [
      { label: 'Open CV Builder', path: '/tools/cv-builder/' },
      { label: 'Explore Online Utilities', path: '/tools/' },
    ],
  },
  {
    slug: 'career-development-roadmap',
    title: 'Building Momentum as an Early-Career Web Creator',
    category: 'Career Growth',
    summary: 'Combine consistent small projects, clean documentation, and creative curiosity to grow steadily from student to confident builder.',
    readTime: '6 min read',
    lastUpdated: 'November 2026',
    steps: [
      {
        heading: '1. Master the core web trio deeply',
        detail: 'Strong HTML semantics, layout mastery in CSS, and solid JavaScript problem-solving remain the foundation behind every modern framework.',
      },
      {
        heading: '2. Document what you learn in plain language',
        detail: 'Writing short articles about bugs you solved or tools you configured builds clarity and helps other learners.',
      },
      {
        heading: '3. Pair technical work with visual craft',
        detail: 'Understanding typography, spacing, photography, and clean UI hierarchy makes every web project feel trustworthy and human.',
      },
    ],
    examples: [
      {
        label: 'Weekly Learning Habit',
        content: 'Spend 3 hours building a small feature, 1 hour cleaning up Git commits and README notes, and 30 minutes reviewing UI polish on mobile screens.',
      },
    ],
    relatedLinks: [
      { label: 'Read Portfolio Blog', path: '/blog/' },
      { label: 'View Projects', path: '/projects/' },
    ],
  },
];
