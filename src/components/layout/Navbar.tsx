import React, { useState, useRef, useEffect } from 'react';
import {
  Camera,
  ChevronDown,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  Menu,
  Moon,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const { settings, theme, toggleTheme } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    setToolsOpen(false);
    onNavigate(path);
  };

  const isActive = (prefix: string) => {
    const norm = currentPath.replace(/\/+$/, '') || '/';
    if (prefix === '/') return norm === '/';
    return norm === prefix || norm.startsWith(`${prefix}/`);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm border-b border-[#E5E7EB] dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="flex items-center gap-2.5 text-left group shrink-0"
        >
          <span className="w-9 h-9 rounded-lg bg-[#2563EB] text-white font-bold text-sm flex items-center justify-center tracking-tight">
            AJ
          </span>
          <span className="font-bold text-[15px] sm:text-base text-[#172033] dark:text-white tracking-tight">
            {settings.ownerName || 'Amit Joshi'}
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              isActive('/')
                ? 'bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-950/50 dark:text-blue-400'
                : 'text-[#64748B] hover:text-[#172033] hover:bg-[#F7F9FC] dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/about/')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              isActive('/about')
                ? 'bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-950/50 dark:text-blue-400'
                : 'text-[#64748B] hover:text-[#172033] hover:bg-[#F7F9FC] dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900'
            }`}
          >
            About
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/projects/')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              isActive('/projects')
                ? 'bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-950/50 dark:text-blue-400'
                : 'text-[#64748B] hover:text-[#172033] hover:bg-[#F7F9FC] dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900'
            }`}
          >
            Projects
          </button>

          {/* Career Tools Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setToolsOpen((prev) => !prev)}
              aria-expanded={toolsOpen}
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                isActive('/tools') || isActive('/career')
                  ? 'bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-950/50 dark:text-blue-400'
                  : 'text-[#64748B] hover:text-[#172033] hover:bg-[#F7F9FC] dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900'
              }`}
            >
              Career Tools
              <ChevronDown
                className={`w-4 h-4 transition-transform ${toolsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {toolsOpen && (
              <div className="absolute left-0 mt-2 w-64 bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-xl shadow-lg p-2 z-50">
                <button
                  type="button"
                  onClick={() => handleLinkClick('/tools/cv-builder/')}
                  className="w-full flex items-start gap-3 p-2.5 rounded-lg text-left hover:bg-[#F7F9FC] dark:hover:bg-slate-800 transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-[#172033] dark:text-white">
                      CV Builder
                    </div>
                    <div className="text-xs text-[#64748B] dark:text-slate-400">
                      4 print-ready templates, local drafts
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleLinkClick('/tools/cover-letter/')}
                  className="w-full flex items-start gap-3 p-2.5 rounded-lg text-left hover:bg-[#F7F9FC] dark:hover:bg-slate-800 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-[#172033] dark:text-white">
                      Cover Letter Generator
                    </div>
                    <div className="text-xs text-[#64748B] dark:text-slate-400">
                      Templates & AI-assisted drafting
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleLinkClick('/career/')}
                  className="w-full flex items-start gap-3 p-2.5 rounded-lg text-left hover:bg-[#F7F9FC] dark:hover:bg-slate-800 transition-colors"
                >
                  <GraduationCap className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-[#172033] dark:text-white">
                      Student Career Hub
                    </div>
                    <div className="text-xs text-[#64748B] dark:text-slate-400">
                      7 practical guides & templates
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleLinkClick('/tools/')}
                  className="w-full flex items-start gap-3 p-2.5 rounded-lg text-left hover:bg-[#F7F9FC] dark:hover:bg-slate-800 transition-colors"
                >
                  <Wrench className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-[#172033] dark:text-white">
                      Free Online Tools
                    </div>
                    <div className="text-xs text-[#64748B] dark:text-slate-400">
                      8 browser utilities (QR, images, text)
                    </div>
                  </div>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('/blog/')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              isActive('/blog')
                ? 'bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-950/50 dark:text-blue-400'
                : 'text-[#64748B] hover:text-[#172033] hover:bg-[#F7F9FC] dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900'
            }`}
          >
            Blog
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/contact/')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              isActive('/contact')
                ? 'bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-950/50 dark:text-blue-400'
                : 'text-[#64748B] hover:text-[#172033] hover:bg-[#F7F9FC] dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2 rounded-lg border border-[#E5E7EB] dark:border-slate-700 text-[#64748B] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-slate-800 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={settings.photoStudioUrl || 'https://pic.amitjoshi.info.np'}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <Camera className="w-4 h-4" />
            Explore Photo Studio
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg border border-[#E5E7EB] dark:border-slate-700 text-[#172033] dark:text-white hover:bg-[#F7F9FC] dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-1">
          {[
            { label: 'Home', path: '/' },
            { label: 'About', path: '/about/' },
            { label: 'Projects', path: '/projects/' },
            { label: 'CV Builder', path: '/tools/cv-builder/' },
            { label: 'Cover Letter Generator', path: '/tools/cover-letter/' },
            { label: 'Student Career Hub', path: '/career/' },
            { label: 'Free Online Tools', path: '/tools/' },
            { label: 'Blog', path: '/blog/' },
            { label: 'Contact', path: '/contact/' },
          ].map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => handleLinkClick(item.path)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive(item.path.replace(/\/+$/, '') || '/')
                  ? 'bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-950/50 dark:text-blue-400'
                  : 'text-[#172033] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}

          <div className="pt-2 border-t border-[#E5E7EB] dark:border-slate-800">
            <a
              href={settings.photoStudioUrl || 'https://pic.amitjoshi.info.np'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-semibold"
            >
              <Camera className="w-4 h-4" />
              Explore Photo Studio
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
