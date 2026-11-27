import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut, User } from 'firebase/auth';
import {
  DEFAULT_ARTICLES,
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCE,
  DEFAULT_PROJECTS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SKILLS,
} from '../data/defaultPortfolio';
import { auth, googleProvider } from '../services/firebase/config';
import {
  checkIsAdminRecord,
  subscribeArticles,
  subscribeEducation,
  subscribeExperience,
  subscribeProjects,
  subscribeSiteSettings,
  subscribeSkills,
} from '../services/firebase/portfolioService';
import {
  ArticleItem,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SiteSettings,
  SkillItem,
} from '../types/portfolio';

interface PortfolioContextValue {
  settings: SiteSettings;
  projects: ProjectItem[];
  articles: ArticleItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: SkillItem[];
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [articles, setArticles] = useState<ArticleItem[]>(DEFAULT_ARTICLES);
  const [education, setEducation] = useState<EducationItem[]>(DEFAULT_EDUCATION);
  const [experience, setExperience] = useState<ExperienceItem[]>(DEFAULT_EXPERIENCE);
  const [skills, setSkills] = useState<SkillItem[]>(DEFAULT_SKILLS);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('aj_theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('aj_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const adminFlag = await checkIsAdminRecord(
          currentUser.uid,
          currentUser.email,
          currentUser.emailVerified
        );
        setIsAdmin(adminFlag);
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const unsubs: Array<() => void> = [];

    try {
      unsubs.push(
        subscribeSiteSettings((data) => {
          if (data) setSettings(data);
        })
      );
      unsubs.push(
        subscribeProjects(isAdmin, (items) => {
          if (items.length > 0 || isAdmin) {
            setProjects(items.length > 0 ? items : DEFAULT_PROJECTS);
          }
        })
      );
      unsubs.push(
        subscribeArticles(isAdmin, (items) => {
          if (items.length > 0 || isAdmin) {
            setArticles(items.length > 0 ? items : DEFAULT_ARTICLES);
          }
        })
      );
      unsubs.push(
        subscribeEducation((items) => {
          if (items.length > 0) setEducation(items);
        })
      );
      unsubs.push(
        subscribeExperience((items) => {
          if (items.length > 0) setExperience(items);
        })
      );
      unsubs.push(
        subscribeSkills((items) => {
          if (items.length > 0) setSkills(items);
        })
      );
    } catch {
      // Keep default data if Firestore is unreachable offline
    }

    return () => {
      unsubs.forEach((fn) => fn());
    };
  }, [isAdmin]);

  const signInWithGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
  };

  return (
    <PortfolioContext.Provider
      value={{
        settings,
        projects,
        articles,
        education,
        experience,
        skills,
        user,
        authReady,
        isAdmin,
        theme,
        toggleTheme,
        signInWithGoogle,
        signOut,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return ctx;
}
