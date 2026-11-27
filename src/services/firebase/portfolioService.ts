import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_ARTICLES,
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCE,
  DEFAULT_PROJECTS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SKILLS,
} from '../../data/defaultPortfolio';
import {
  ArticleItem,
  EducationItem,
  ExperienceItem,
  InquiryItem,
  InquiryStatus,
  ProjectItem,
  SiteSettings,
  SkillItem,
} from '../../types/portfolio';
import { db } from './config';
import { handleFirestoreError, OperationType } from './errorHandler';

function trimString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function slugify(text: string, maxLen = 120): string {
  const clean = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, maxLen);
  return clean || `item-${Date.now()}`;
}

function generateId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`;
}

// ---------- Subscriptions ----------
export function subscribeSiteSettings(
  onData: (settings: SiteSettings | null) => void
): () => void {
  const ref = doc(db, 'siteSettings', 'main');
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        onData({ ...DEFAULT_SITE_SETTINGS, ...(snap.data() as Partial<SiteSettings>) });
      } else {
        onData(null);
      }
    },
    (error) => handleFirestoreError(error, OperationType.GET, 'siteSettings/main')
  );
}

export function subscribeProjects(
  includeDrafts: boolean,
  onData: (projects: ProjectItem[]) => void
): () => void {
  const colRef = collection(db, 'projects');
  const q = includeDrafts ? colRef : query(colRef, where('published', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ProjectItem, 'id'>),
      }));
      items.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
      onData(items);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'projects')
  );
}

export function subscribeArticles(
  includeDrafts: boolean,
  onData: (articles: ArticleItem[]) => void
): () => void {
  const colRef = collection(db, 'articles');
  const q = includeDrafts ? colRef : query(colRef, where('published', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ArticleItem, 'id'>),
      }));
      items.sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || ''));
      onData(items);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'articles')
  );
}

export function subscribeEducation(onData: (items: EducationItem[]) => void): () => void {
  return onSnapshot(
    collection(db, 'education'),
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<EducationItem, 'id'>),
      }));
      items.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
      onData(items);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'education')
  );
}

export function subscribeExperience(onData: (items: ExperienceItem[]) => void): () => void {
  return onSnapshot(
    collection(db, 'experience'),
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ExperienceItem, 'id'>),
      }));
      items.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
      onData(items);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'experience')
  );
}

export function subscribeSkills(onData: (items: SkillItem[]) => void): () => void {
  return onSnapshot(
    collection(db, 'skills'),
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<SkillItem, 'id'>),
      }));
      items.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
      onData(items);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'skills')
  );
}

export function subscribeInquiries(onData: (items: InquiryItem[]) => void): () => void {
  return onSnapshot(
    collection(db, 'inquiries'),
    (snap) => {
      const items = snap.docs.map((d) => {
        const raw = d.data() as Record<string, unknown>;
        const ts = raw.createdAt as { toDate?: () => Date } | undefined;
        return {
          id: d.id,
          name: String(raw.name || ''),
          email: String(raw.email || ''),
          subject: String(raw.subject || ''),
          message: String(raw.message || ''),
          status: (raw.status as InquiryStatus) || 'new',
          adminNote: typeof raw.adminNote === 'string' ? raw.adminNote : '',
          createdAt: ts && typeof ts.toDate === 'function' ? ts.toDate().toISOString() : '',
        };
      });
      items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
      onData(items);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'inquiries')
  );
}

// ---------- Public Inquiry Submission ----------
export async function submitContactInquiry(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<void> {
  const id = generateId('inq');
  const path = `inquiries/${id}`;
  try {
    await setDoc(doc(db, 'inquiries', id), {
      name: trimString(input.name, 120),
      email: trimString(input.email, 160),
      subject: trimString(input.subject, 200),
      message: trimString(input.message, 4000),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// ---------- Admin Mutations ----------
export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  try {
    await setDoc(doc(db, 'siteSettings', 'main'), {
      siteName: trimString(settings.siteName, 120) || 'Amit Joshi',
      ownerName: trimString(settings.ownerName, 100) || 'Amit Joshi',
      tagline: trimString(settings.tagline, 160) || 'Converting Ideas Into Reality.',
      roleSummary: trimString(settings.roleSummary, 160),
      heroDescription: trimString(settings.heroDescription, 600),
      aboutSummary: trimString(settings.aboutSummary, 800),
      aboutStory: trimString(settings.aboutStory, 4000),
      photoStudioUrl: trimString(settings.photoStudioUrl, 300),
      profileImageUrl: trimString(settings.profileImageUrl, 500),
      contactEmail: trimString(settings.contactEmail, 160),
      location: trimString(settings.location, 120),
      linkedinUrl: trimString(settings.linkedinUrl, 300),
      githubUrl: trimString(settings.githubUrl, 300),
      facebookUrl: trimString(settings.facebookUrl, 300),
      instagramUrl: trimString(settings.instagramUrl, 300),
      seoTitle: trimString(settings.seoTitle, 120),
      seoDescription: trimString(settings.seoDescription, 300),
      seoKeywords: trimString(settings.seoKeywords, 400),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteSettings/main');
  }
}

export async function saveProject(project: ProjectItem): Promise<void> {
  const id = project.id && /^[a-zA-Z0-9_-]+$/.test(project.id) ? project.id : generateId('proj');
  const path = `projects/${id}`;
  try {
    const existingSnap = await getDoc(doc(db, 'projects', id));
    const createdAt = existingSnap.exists()
      ? existingSnap.data().createdAt || serverTimestamp()
      : serverTimestamp();
    await setDoc(doc(db, 'projects', id), {
      title: trimString(project.title, 150),
      slug: slugify(project.slug || project.title, 150),
      category: project.category,
      summary: trimString(project.summary, 400),
      description: trimString(project.description, 3000),
      techStack: (project.techStack || []).map((t) => trimString(t, 40)).filter(Boolean).slice(0, 15),
      liveUrl: trimString(project.liveUrl, 300),
      repoUrl: trimString(project.repoUrl, 300),
      imageUrl: trimString(project.imageUrl, 500),
      featured: Boolean(project.featured),
      published: Boolean(project.published),
      order: Number(project.order) || 1,
      createdAt,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeProject(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'projects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `projects/${id}`);
  }
}

export async function saveArticle(article: ArticleItem): Promise<void> {
  const id = article.id && /^[a-zA-Z0-9_-]+$/.test(article.id) ? article.id : generateId('art');
  const path = `articles/${id}`;
  try {
    const existingSnap = await getDoc(doc(db, 'articles', id));
    const createdAt = existingSnap.exists()
      ? existingSnap.data().createdAt || serverTimestamp()
      : serverTimestamp();
    await setDoc(doc(db, 'articles', id), {
      title: trimString(article.title, 200),
      slug: slugify(article.slug || article.title, 180),
      category: trimString(article.category, 80) || 'General',
      tags: (article.tags || []).map((t) => trimString(t, 40)).filter(Boolean).slice(0, 10),
      excerpt: trimString(article.excerpt, 500),
      content: trimString(article.content, 30000),
      coverImageUrl: trimString(article.coverImageUrl, 500),
      authorName: trimString(article.authorName, 100) || 'Amit Joshi',
      readingMinutes: Math.max(1, Math.min(60, Number(article.readingMinutes) || 3)),
      published: Boolean(article.published),
      publishedDate: trimString(article.publishedDate, 40) || new Date().toISOString().slice(0, 10),
      updatedDate: trimString(article.updatedDate, 40) || new Date().toISOString().slice(0, 10),
      createdAt,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeArticle(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'articles', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `articles/${id}`);
  }
}

export async function saveEducation(item: EducationItem): Promise<void> {
  const id = item.id && /^[a-zA-Z0-9_-]+$/.test(item.id) ? item.id : generateId('edu');
  try {
    await setDoc(doc(db, 'education', id), {
      institution: trimString(item.institution, 160),
      program: trimString(item.program, 160),
      period: trimString(item.period, 80),
      location: trimString(item.location, 120),
      description: trimString(item.description, 800),
      order: Number(item.order) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `education/${id}`);
  }
}

export async function removeEducation(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'education', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `education/${id}`);
  }
}

export async function saveExperience(item: ExperienceItem): Promise<void> {
  const id = item.id && /^[a-zA-Z0-9_-]+$/.test(item.id) ? item.id : generateId('exp');
  try {
    await setDoc(doc(db, 'experience', id), {
      role: trimString(item.role, 160),
      organization: trimString(item.organization, 160),
      period: trimString(item.period, 80),
      type: trimString(item.type, 60),
      description: trimString(item.description, 1000),
      order: Number(item.order) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `experience/${id}`);
  }
}

export async function removeExperience(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'experience', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `experience/${id}`);
  }
}

export async function saveSkill(item: SkillItem): Promise<void> {
  const id = item.id && /^[a-zA-Z0-9_-]+$/.test(item.id) ? item.id : generateId('skill');
  try {
    await setDoc(doc(db, 'skills', id), {
      name: trimString(item.name, 100),
      category: item.category,
      level: trimString(item.level, 40),
      order: Number(item.order) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `skills/${id}`);
  }
}

export async function removeSkill(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'skills', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `skills/${id}`);
  }
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryStatus,
  adminNote: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'inquiries', id), {
      status,
      adminNote: trimString(adminNote, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `inquiries/${id}`);
  }
}

export async function removeInquiry(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'inquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `inquiries/${id}`);
  }
}

export async function checkIsAdminRecord(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (!emailVerified) return false;
  if (email === 'hwicbit@gmail.com') return true;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function seedInitialFirestoreData(): Promise<void> {
  try {
    const batch = writeBatch(db);
    const settingsSnap = await getDocs(collection(db, 'siteSettings'));
    if (settingsSnap.empty) {
      batch.set(doc(db, 'siteSettings', 'main'), {
        ...DEFAULT_SITE_SETTINGS,
        updatedAt: serverTimestamp(),
      });
    }

    const projectsSnap = await getDocs(query(collection(db, 'projects'), where('published', '==', true)));
    if (projectsSnap.empty) {
      for (const proj of DEFAULT_PROJECTS) {
        const { id, ...rest } = proj;
        batch.set(doc(db, 'projects', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }

    const articlesSnap = await getDocs(query(collection(db, 'articles'), where('published', '==', true)));
    if (articlesSnap.empty) {
      for (const art of DEFAULT_ARTICLES) {
        const { id, ...rest } = art;
        batch.set(doc(db, 'articles', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }

    const eduSnap = await getDocs(collection(db, 'education'));
    if (eduSnap.empty) {
      for (const edu of DEFAULT_EDUCATION) {
        const { id, ...rest } = edu;
        batch.set(doc(db, 'education', id), {
          ...rest,
          updatedAt: serverTimestamp(),
        });
      }
    }

    const expSnap = await getDocs(collection(db, 'experience'));
    if (expSnap.empty) {
      for (const exp of DEFAULT_EXPERIENCE) {
        const { id, ...rest } = exp;
        batch.set(doc(db, 'experience', id), {
          ...rest,
          updatedAt: serverTimestamp(),
        });
      }
    }

    const skillsSnap = await getDocs(collection(db, 'skills'));
    if (skillsSnap.empty) {
      for (const sk of DEFAULT_SKILLS) {
        const { id, ...rest } = sk;
        batch.set(doc(db, 'skills', id), {
          ...rest,
          updatedAt: serverTimestamp(),
        });
      }
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seedInitialFirestoreData');
  }
}
