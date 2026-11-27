export interface SiteSettings {
  siteName: string;
  ownerName: string;
  tagline: string;
  roleSummary: string;
  heroDescription: string;
  aboutSummary: string;
  aboutStory: string;
  photoStudioUrl: string;
  profileImageUrl: string;
  contactEmail: string;
  location: string;
  linkedinUrl: string;
  githubUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
}

export type ProjectCategory =
  | 'Web Development'
  | 'Creative Projects'
  | 'Digital Tools'
  | 'Experiments';

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
  imageUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
}

export interface ArticleItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  excerpt: string;
  content: string;
  coverImageUrl: string;
  authorName: string;
  readingMinutes: number;
  published: boolean;
  publishedDate: string;
  updatedDate: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
  location: string;
  description: string;
  order: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  description: string;
  order: number;
}

export type SkillCategory =
  | 'Website Development'
  | 'Tools & Technologies'
  | 'Digital Creativity';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: string;
  order: number;
}

export type InquiryStatus = 'new' | 'reviewed' | 'archived';

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: InquiryStatus;
  adminNote?: string;
  createdAt?: string;
}

export interface CareerGuide {
  slug: string;
  title: string;
  category: string;
  summary: string;
  readTime: string;
  lastUpdated: string;
  steps: Array<{
    heading: string;
    detail: string;
  }>;
  examples: Array<{
    label: string;
    content: string;
  }>;
  relatedLinks: Array<{
    label: string;
    path: string;
  }>;
}
