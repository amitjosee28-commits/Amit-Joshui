import React from 'react';
import { ExternalLink, Shield } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { settings } = usePortfolio();
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[#E5E7EB] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#E5E7EB] dark:border-slate-800">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#2563EB] text-white font-bold text-xs flex items-center justify-center">
                AJ
              </span>
              <span className="font-bold text-base text-[#172033] dark:text-white">
                {settings.ownerName || 'Amit Joshi'}
              </span>
            </div>
            <p className="text-sm font-medium text-[#172033] dark:text-slate-200">
              {settings.tagline || 'Converting Ideas Into Reality.'}
            </p>
            <p className="text-sm text-[#64748B] dark:text-slate-400 max-w-md leading-relaxed">
              Personal portfolio, student career utilities, and digital projects built with clarity and privacy-first browser tools.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-3">
              Portfolio
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Me', path: '/about/' },
                { label: 'Projects', path: '/projects/' },
                { label: 'Blog', path: '/blog/' },
                { label: 'Contact', path: '/contact/' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.path)}
                    className="text-[#64748B] hover:text-[#2563EB] dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-3">
              Career & Platforms
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/tools/cv-builder/')}
                  className="text-[#64748B] hover:text-[#2563EB] dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  CV Builder
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/tools/cover-letter/')}
                  className="text-[#64748B] hover:text-[#2563EB] dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Cover Letter Generator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/career/')}
                  className="text-[#64748B] hover:text-[#2563EB] dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Student Career Hub
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/tools/')}
                  className="text-[#64748B] hover:text-[#2563EB] dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Free Online Tools
                </button>
              </li>
              <li>
                <a
                  href={settings.photoStudioUrl || 'https://pic.amitjoshi.info.np'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#2563EB] hover:underline font-medium"
                >
                  Photo Studio
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B] dark:text-slate-400">
          <p>
            © {year} {settings.ownerName || 'Amit Joshi'} — amitjoshi.info.np
          </p>
          <div className="flex items-center gap-4">
            <a href="/sitemap.html" className="hover:text-[#172033] dark:hover:text-white">
              Sitemap
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/admin/')}
              className="inline-flex items-center gap-1 hover:text-[#172033] dark:hover:text-white"
            >
              <Shield className="w-3.5 h-3.5" />
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
