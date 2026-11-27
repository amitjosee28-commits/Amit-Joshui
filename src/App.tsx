import React, { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { PortfolioProvider } from './context/PortfolioContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { BlogListPage } from './pages/BlogListPage';
import { CareerHubPage } from './pages/CareerHubPage';
import { ContactPage } from './pages/ContactPage';
import { CoverLetterPage } from './pages/CoverLetterPage';
import { CvBuilderPage } from './pages/CvBuilderPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ToolsHubPage } from './pages/ToolsHubPage';

type RouteMatch =
  | { view: 'home' }
  | { view: 'about' }
  | { view: 'projects' }
  | { view: 'contact' }
  | { view: 'tools' }
  | { view: 'cv-builder' }
  | { view: 'cover-letter' }
  | { view: 'career-hub'; slug?: string }
  | { view: 'blog-list' }
  | { view: 'blog-detail'; slug: string }
  | { view: 'admin' }
  | { view: 'not-found' };

function matchRoute(pathname: string): RouteMatch {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/index.html') return { view: 'home' };
  if (clean === '/about') return { view: 'about' };
  if (clean === '/projects') return { view: 'projects' };
  if (clean === '/contact') return { view: 'contact' };
  if (clean === '/tools') return { view: 'tools' };
  if (clean === '/tools/cv-builder') return { view: 'cv-builder' };
  if (clean === '/tools/cover-letter') return { view: 'cover-letter' };
  if (clean === '/career') return { view: 'career-hub' };
  if (clean.startsWith('/career/')) {
    const slug = decodeURIComponent(clean.slice('/career/'.length));
    return slug ? { view: 'career-hub', slug } : { view: 'career-hub' };
  }
  if (clean === '/blog') return { view: 'blog-list' };
  if (clean.startsWith('/blog/')) {
    const slug = decodeURIComponent(clean.slice('/blog/'.length));
    return slug ? { view: 'blog-detail', slug } : { view: 'blog-list' };
  }
  if (clean === '/admin' || clean === '/adminloginweb11') return { view: 'admin' };
  return { view: 'not-found' };
}

function AppShell() {
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const onPop = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (path: string) => {
    const target = path.startsWith('/') ? path : `/${path}`;
    if (target !== window.location.pathname) {
      window.history.pushState({}, '', target);
      setCurrentPath(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const matched = matchRoute(currentPath);

  const renderPage = () => {
    switch (matched.view) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'projects':
        return <ProjectsPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage />;
      case 'tools':
        return <ToolsHubPage onNavigate={navigate} />;
      case 'cv-builder':
        return <CvBuilderPage />;
      case 'cover-letter':
        return <CoverLetterPage />;
      case 'career-hub':
        return <CareerHubPage slug={matched.slug} onNavigate={navigate} />;
      case 'blog-list':
        return <BlogListPage onNavigate={navigate} />;
      case 'blog-detail':
        return <BlogDetailPage slug={matched.slug} onNavigate={navigate} />;
      case 'admin':
        return <AdminPage />;
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-[#172033] dark:text-slate-100">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PortfolioProvider>
        <AppShell />
      </PortfolioProvider>
    </ErrorBoundary>
  );
}
