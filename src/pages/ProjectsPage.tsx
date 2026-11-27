import React, { useState } from 'react';
import { ArrowRight, ExternalLink, FolderGit2, Search, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { SeoHead } from '../components/seo/SeoHead';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Web Development',
  'Creative Projects',
  'Digital Tools',
  'Experiments',
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const { projects } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects = projects.filter((p) => {
    if (!p.published) return false;
    if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <>
      <SeoHead
        title="Projects | Amit Joshi"
        description="Explore web development builds, digital tools, creative platforms, and experiments by Amit Joshi."
        path="/projects/"
      />

      <section className="bg-white dark:bg-slate-950 py-14 md:py-20 min-h-[70vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Portfolio Gallery
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-white mt-2">
              Projects & Digital Builds
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 mt-2">
              Websites, creative platforms, and practical student utilities built and maintained across my learning journey.
            </p>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-[#64748B] dark:text-slate-300 hover:text-[#172033]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or tech..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          {/* Project Grid */}
          {visibleProjects.length === 0 ? (
            <div className="bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-12 text-center">
              <FolderGit2 className="w-8 h-8 text-[#64748B] mx-auto mb-3" />
              <h2 className="text-base font-bold text-[#172033] dark:text-white">
                No matching projects
              </h2>
              <p className="text-sm text-[#64748B] dark:text-slate-400 mt-1">
                Try switching categories or clearing your search filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                >
                  <div>
                    {project.imageUrl && (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-40 object-cover rounded-xl mb-4 border border-[#E5E7EB] dark:border-slate-800"
                      />
                    )}
                    <div className="text-xs font-semibold text-[#2563EB] dark:text-blue-400">
                      {project.category}
                    </div>
                    <h2 className="text-lg font-bold text-[#172033] dark:text-white mt-1">
                      {project.title}
                    </h2>
                    <p className="text-sm text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                      {project.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#F7F9FC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-xs text-[#64748B] dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#E5E7EB] dark:border-slate-800 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-sm font-semibold text-[#172033] dark:text-white hover:text-[#2563EB]"
                    >
                      Read Details
                    </button>

                    {project.liveUrl &&
                      (project.liveUrl.startsWith('http') ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline"
                        >
                          Open Live
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate(project.liveUrl)}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline"
                        >
                          Open Tool
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#2563EB]">{activeProject.category}</div>
                <h2 className="text-xl font-bold text-[#172033] dark:text-white mt-1">
                  {activeProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="p-2 rounded-lg hover:bg-[#F7F9FC] dark:hover:bg-slate-800 text-[#64748B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {activeProject.description || activeProject.summary}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {activeProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-[#F7F9FC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-xs text-[#64748B] dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E5E7EB] dark:border-slate-800 flex flex-wrap gap-3">
              {activeProject.liveUrl &&
                (activeProject.liveUrl.startsWith('http') ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
                  >
                    Open Website
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const url = activeProject.liveUrl;
                      setActiveProject(null);
                      onNavigate(url);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
                  >
                    Open Tool
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ))}

              {activeProject.repoUrl && (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-slate-700 text-sm font-semibold text-[#172033] dark:text-white"
                >
                  Source Repository
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
