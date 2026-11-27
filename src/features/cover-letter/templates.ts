export interface CoverLetterInputs {
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  applicantLocation: string;
  jobTitle: string;
  companyName: string;
  hiringManager: string;
  background: string;
  keySkills: string;
  motivation: string;
}

export interface CoverLetterTemplateDef {
  id: string;
  name: string;
  audience: string;
  build: (input: CoverLetterInputs) => string;
}

function v(val: string, fallback: string): string {
  return val.trim() || fallback;
}

export const COVER_LETTER_TEMPLATES: CoverLetterTemplateDef[] = [
  {
    id: 'student-fresher',
    name: 'Student / Fresher Application',
    audience: 'Students & recent graduates',
    build: (i) => {
      const today = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      return `${today}

${v(i.hiringManager, 'Hiring Manager')}
${v(i.companyName, '[Company Name]')}

Dear ${v(i.hiringManager, 'Hiring Manager')},

I am writing to express my interest in the ${v(i.jobTitle, '[Job / Role Title]')} position at ${v(i.companyName, '[Company Name]')}. ${v(i.background, 'As a dedicated student developing practical skills in web development and digital creation, I enjoy turning ideas into clean, usable projects.')}

Through my coursework and independent projects, I have focused on ${v(i.keySkills, '[HTML, CSS, JavaScript, Responsive Design, and collaborative workflows]')}. ${v(i.motivation, 'What stands out to me about your organization is the opportunity to contribute thoughtfully while continuing to learn alongside an experienced team.')}

Thank you for your time and consideration. I have attached my CV for your review and would welcome the chance to speak with you further.

Sincerely,
${v(i.applicantName, '[Your Name]')}`;
    },
  },
  {
    id: 'internship',
    name: 'Internship Application',
    audience: 'First internships & traineeships',
    build: (i) => `Dear ${v(i.hiringManager, 'Internship Coordinator')},

I am excited to apply for the ${v(i.jobTitle, '[Internship Title]')} opportunity at ${v(i.companyName, '[Company Name]')}. ${v(i.background, 'Currently building my academic foundation alongside hands-on web and digital projects, I am eager to apply what I have learned in a real-world team environment.')}

In particular, I bring practical familiarity with ${v(i.keySkills, '[your core technical and creative skills]')}, strong attention to detail, and a reliable work ethic. ${v(i.motivation, 'I admire the practical impact of your work and hope to support your team while growing my technical confidence.')}

Thank you for reviewing my application and attached CV. I look forward to hearing from you.

Best regards,
${v(i.applicantName, '[Your Name]')}`,
  },
  {
    id: 'formal-professional',
    name: 'Formal Professional',
    audience: 'Traditional corporate or formal roles',
    build: (i) => `Dear ${v(i.hiringManager, 'Hiring Manager')},

Please accept this letter and my enclosed CV as my application for the ${v(i.jobTitle, '[Position Title]')} role at ${v(i.companyName, '[Company Name]')}.

${v(i.background, '[Summarize your verified education, certifications, or relevant professional experience here.]')} My background has equipped me with practical strengths in ${v(i.keySkills, '[list relevant competencies]')}, allowing me to deliver dependable work with clear communication.

${v(i.motivation, 'I am enthusiastic about the opportunity to contribute these capabilities to your team and support your upcoming goals.')}

Thank you for your time and consideration. Please feel free to reach me at ${v(i.applicantEmail, '[your email]')} or ${v(i.applicantPhone, '[your phone]')} to schedule a conversation.

Yours sincerely,
${v(i.applicantName, '[Your Name]')}`,
  },
  {
    id: 'experienced',
    name: 'Experienced Professional',
    audience: 'Applicants with prior project/work history',
    build: (i) => `Dear ${v(i.hiringManager, 'Hiring Team')},

I am writing to apply for the ${v(i.jobTitle, '[Role Title]')} opening at ${v(i.companyName, '[Company Name]')}. ${v(i.background, '[Briefly outline your previous role, duration, and primary domain focus.]')}

Over time, I have built hands-on capability in ${v(i.keySkills, '[key skills and tools]')}, helping teams ship clean, maintainable results and stay organized across deliverables. ${v(i.motivation, 'I would be glad to bring that same reliability and problem-solving focus to your team.')}

I appreciate your consideration and would welcome an interview at your convenience.

Best regards,
${v(i.applicantName, '[Your Name]')}`,
  },
  {
    id: 'simple-modern',
    name: 'Simple & Modern',
    audience: 'Startups, remote teams & creative studios',
    build: (i) => `Hello ${v(i.hiringManager, 'Team')},

I am applying for the ${v(i.jobTitle, '[Role Title]')} role at ${v(i.companyName, '[Company Name]')}. ${v(i.background, 'I enjoy creating clean digital experiences and practical tools that solve real user problems.')}

My core toolkit includes ${v(i.keySkills, '[HTML, CSS, JavaScript, design tools, and clear communication]')}. ${v(i.motivation, 'I would love the chance to collaborate with your team and contribute thoughtfully from day one.')}

Thanks for taking a look at my CV and portfolio.

Warm regards,
${v(i.applicantName, '[Your Name]')}`,
  },
];
