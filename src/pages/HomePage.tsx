import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Camera,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileText,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Palette,
  Send,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { submitContactInquiry } from '../services/firebase/portfolioService';
import { SeoHead } from '../components/seo/SeoHead';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { settings, projects, articles, education, experience, skills } = usePortfolio();

  // Contact quick form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const featuredProjects = projects.filter((p) => p.published && p.featured).slice(0, 3);
  const displayProjects =
    featuredProjects.length > 0 ? featuredProjects : projects.filter((p) => p.published).slice(0, 3);
  const latestArticles = articles.filter((a) => a.published).slice(0, 3);

  const skillGroups: Array<{
    title: 'Website Development' | 'Tools & Technologies' | 'Digital Creativity';
    icon: React.ReactNode;
    description: string;
  }> = [
    {
      title: 'Website Development',
      icon: <Code2 className="w-5 h-5 text-[#2563EB]" />,
      description: 'Core web markup, modern styling, interactivity, and mobile-first layouts.',
    },
    {
      title: 'Tools & Technologies',
      icon: <Layers className="w-5 h-5 text-[#2563EB]" />,
      description: 'Everyday developer tooling for version control, hosting, DNS, and databases.',
    },
    {
      title: 'Digital Creativity',
      icon: <Palette className="w-5 h-5 text-[#2563EB]" />,
      description: 'Visual design, social communication, and keeping live websites structured.',
    },
  ];

  const handleQuickContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (honeypot.trim().length > 0) {
      setFeedback({ type: 'ok', text: 'Thank you! Your message has been received.' });
      return;
    }

    const lastSent = Number(sessionStorage.getItem('aj_last_contact_ts') || '0');
    if (Date.now() - lastSent < 30000) {
      setFeedback({
        type: 'err',
        text: 'Please wait a moment before sending another message.',
      });
      return;
    }

    if (name.trim().length < 2 || !email.includes('@') || subject.trim().length < 2 || message.trim().length < 10) {
      setFeedback({
        type: 'err',
        text: 'Please fill in your name, a valid email, a subject, and at least 10 characters in your message.',
      });
      return;
    }

    setSending(true);
    try {
      await submitContactInquiry({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      sessionStorage.setItem('aj_last_contact_ts', String(Date.now()));
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setFeedback({
        type: 'ok',
        text: 'Thank you for reaching out! Your message has been sent cleanly.',
      });
    } catch {
      setFeedback({
        type: 'err',
        text: 'Could not submit your inquiry right now. You can also reach out directly via email.',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <SeoHead
        title={settings.seoTitle || 'Amit Joshi | Tech Enthusiast, Website Developer & Digital Creator'}
        description={
          settings.seoDescription ||
          'Personal portfolio, career toolkit (CV builder, cover letter generator, free tools), digital projects, and blog by Amit Joshi.'
        }
        keywords={settings.seoKeywords}
        path="/"
      />

      {/* A. HERO SECTION */}
      <section className="bg-white dark:bg-slate-950 border-b border-[#E5E7EB] dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#EFF6FF] dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 text-[#2563EB] dark:text-blue-300 text-xs font-semibold">
                <span>{settings.tagline || 'Converting Ideas Into Reality.'}</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#172033] dark:text-white leading-[1.12]">
                  Hi, I&apos;m {settings.ownerName || 'Amit Joshi'}.
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-[#2563EB] dark:text-blue-400">
                  {settings.roleSummary || 'Tech Enthusiast | Website Developer | Digital Creator'}
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-300 leading-relaxed max-w-2xl">
                {settings.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/projects/')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  Explore My Work
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact/')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-700 hover:border-[#2563EB] text-[#172033] dark:text-white text-sm font-semibold transition-colors"
                >
                  Get in Touch
                </button>
                <a
                  href={settings.photoStudioUrl || 'https://pic.amitjoshi.info.np'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold text-[#64748B] hover:text-[#2563EB] dark:text-slate-300 dark:hover:text-blue-400 transition-colors"
                >
                  <Camera className="w-4 h-4" />
                  Photo Studio
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Clean Profile Photo Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 sm:p-8">
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-white dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 flex items-center justify-center mb-5">
                  {settings.profileImageUrl ? (
                    <img
                      src={settings.profileImageUrl}
                      alt={`${settings.ownerName || 'Amit Joshi'} portrait`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center px-6 py-8">
                      <div className="w-20 h-20 rounded-2xl bg-[#EFF6FF] dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[#2563EB] dark:text-blue-300 font-extrabold text-2xl flex items-center justify-center mx-auto mb-3">
                        AJ
                      </div>
                      <p className="text-sm font-semibold text-[#172033] dark:text-white">
                        {settings.ownerName || 'Amit Joshi'}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">
                        amitjoshi.info.np • {settings.location || 'Nepal'}
                      </p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                      Focus
                    </div>
                    <div className="text-sm font-semibold text-[#172033] dark:text-white mt-0.5">
                      Web & Digital Tools
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                      Visual Platform
                    </div>
                    <a
                      href={settings.photoStudioUrl || 'https://pic.amitjoshi.info.np'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#2563EB] hover:underline mt-0.5 inline-flex items-center gap-1"
                    >
                      Photo Studio
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. CAREER TOOLS SECTION */}
      <section className="bg-[#F7F9FC] dark:bg-slate-900/60 border-b border-[#E5E7EB] dark:border-slate-800 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Student & Job Seeker Toolkit
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172033] dark:text-white mt-2">
              Build Your Professional Future
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 mt-2">
              Free, privacy-friendly browser tools built to help students and applicants create polished job documents with zero login barriers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: CV Builder */}
            <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-blue-300 dark:hover:border-blue-700 transition-colors shadow-xs">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400 flex items-center justify-center mb-5">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#172033] dark:text-white">
                  Make Your Own CV With Me
                </h3>
                <p className="text-sm text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                  Create a clean, ATS-friendly resume step by step with 4 print-ready templates, live A4 preview, section reordering, local draft saving, and instant PDF export.
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#64748B] dark:text-slate-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                    Saved locally in your browser — never auto-uploaded
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                    Tailored sections for students, freshers & internships
                  </li>
                </ul>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/tools/cv-builder/')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                >
                  Open CV Builder
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Card 2: Cover Letter Generator */}
            <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-blue-300 dark:hover:border-blue-700 transition-colors shadow-xs">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400 flex items-center justify-center mb-5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#172033] dark:text-white">
                  Create a Cover Letter for Your Job
                </h3>
                <p className="text-sm text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                  Choose from 5 editable ready-made templates for internships, freshers, or formal roles—or draft a structured letter with optional AI writing assistance.
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#64748B] dark:text-slate-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                    Works 100% manually offline with 5 proven templates
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                    Copy, edit live, or export clean PDF formatting
                  </li>
                </ul>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/tools/cover-letter/')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                >
                  Generate Cover Letter
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl px-5 py-4">
            <div className="text-sm text-[#64748B] dark:text-slate-300">
              Need quick study & productivity utilities or job-hunting guides?
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/career/')}
                className="text-sm font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
              >
                Student Career Hub (7 Guides)
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/tools/')}
                className="text-sm font-semibold text-[#172033] dark:text-white hover:text-[#2563EB] inline-flex items-center gap-1"
              >
                8 Free Online Tools
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* C. ABOUT ME SECTION */}
      <section className="bg-white dark:bg-slate-950 border-b border-[#E5E7EB] dark:border-slate-800 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                About Me
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172033] dark:text-white mt-2">
                Curious Builder, Web Learner & Digital Creator
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
                {settings.aboutSummary}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/about/')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-slate-700 hover:border-[#2563EB] text-sm font-semibold text-[#172033] dark:text-white transition-colors"
              >
                Read My Story
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* D. SKILLS SECTION */}
      <section className="bg-[#F7F9FC] dark:bg-slate-900/60 border-b border-[#E5E7EB] dark:border-slate-800 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172033] dark:text-white mt-2">
              Skills & Tools I Work With
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillGroups.map((group) => {
              const items = skills.filter((s) => s.category === group.title);
              return (
                <div
                  key={group.title}
                  className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] dark:bg-blue-950/60 flex items-center justify-center mb-4">
                    {group.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#172033] dark:text-white">
                    {group.title}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 mb-4">
                    {group.description}
                  </p>
                  <ul className="space-y-2">
                    {items.map((skill) => (
                      <li
                        key={skill.id}
                        className="flex items-center justify-between text-sm py-1.5 px-3 rounded-lg bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800"
                      >
                        <span className="font-medium text-[#172033] dark:text-slate-200">
                          {skill.name}
                        </span>
                        {skill.level && (
                          <span className="text-xs text-[#64748B] dark:text-slate-400">
                            {skill.level}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. FEATURED PROJECTS SECTION */}
      <section className="bg-white dark:bg-slate-950 border-b border-[#E5E7EB] dark:border-slate-800 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                Selected Work
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172033] dark:text-white mt-2">
                Featured Projects
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayProjects.map((project) => (
              <article
                key={project.id}
                className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
              >
                <div>
                  <div className="text-xs font-semibold text-[#2563EB] dark:text-blue-400 mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-lg font-bold text-[#172033] dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {(project.techStack || []).slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#F7F9FC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-xs text-[#64748B] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-[#E5E7EB] dark:border-slate-800 flex items-center justify-between">
                  {project.liveUrl?.startsWith('http') ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                    >
                      Visit Project
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigate(project.liveUrl || '/projects/')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                    >
                      Open Project
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onNavigate('/projects/')}
                    className="text-xs font-medium text-[#64748B] hover:text-[#172033] dark:hover:text-white"
                  >
                    Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* F. EDUCATION & EXPERIENCE TIMELINE */}
      <section className="bg-[#F7F9FC] dark:bg-slate-900/60 border-b border-[#E5E7EB] dark:border-slate-800 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Background
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172033] dark:text-white mt-2">
              Education & Experience
            </h2>
            <p className="text-sm text-[#64748B] dark:text-slate-400 mt-1">
              Honest learning milestones and project experience, updated directly through the portfolio CMS.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education */}
            <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-6">
                <GraduationCap className="w-5 h-5 text-[#2563EB]" />
                <h3 className="text-lg font-bold text-[#172033] dark:text-white">Education</h3>
              </div>
              <div className="space-y-6 border-l-2 border-[#E5E7EB] dark:border-slate-800 pl-5">
                {education.map((edu) => (
                  <div key={edu.id} className="relative">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] absolute -left-[26px] top-1.5 ring-4 ring-white dark:ring-slate-950" />
                    <div className="text-xs font-semibold text-[#2563EB] dark:text-blue-400 tabular-nums">
                      {edu.period}
                    </div>
                    <h4 className="text-base font-bold text-[#172033] dark:text-white mt-0.5">
                      {edu.program}
                    </h4>
                    <div className="text-sm font-medium text-[#64748B] dark:text-slate-300">
                      {edu.institution}
                      {edu.location ? ` • ${edu.location}` : ''}
                    </div>
                    {edu.description && (
                      <p className="text-sm text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                        {edu.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-6">
                <Briefcase className="w-5 h-5 text-[#2563EB]" />
                <h3 className="text-lg font-bold text-[#172033] dark:text-white">
                  Experience & Involvement
                </h3>
              </div>
              <div className="space-y-6 border-l-2 border-[#E5E7EB] dark:border-slate-800 pl-5">
                {experience.map((exp) => (
                  <div key={exp.id} className="relative">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] absolute -left-[26px] top-1.5 ring-4 ring-white dark:ring-slate-950" />
                    <div className="text-xs font-semibold text-[#2563EB] dark:text-blue-400 tabular-nums">
                      {exp.period} {exp.type ? `• ${exp.type}` : ''}
                    </div>
                    <h4 className="text-base font-bold text-[#172033] dark:text-white mt-0.5">
                      {exp.role}
                    </h4>
                    <div className="text-sm font-medium text-[#64748B] dark:text-slate-300">
                      {exp.organization}
                    </div>
                    {exp.description && (
                      <p className="text-sm text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. EXPLORE MY PLATFORMS SECTION */}
      <section className="bg-white dark:bg-slate-950 border-b border-[#E5E7EB] dark:border-slate-800 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Ecosystem
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172033] dark:text-white mt-2">
              Explore My Digital World
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Photo Studio */}
            <a
              href={settings.photoStudioUrl || 'https://pic.amitjoshi.info.np'}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#EFF6FF]/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-2xl p-6 flex flex-col justify-between hover:border-[#2563EB] transition-colors"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#2563EB] text-white flex items-center justify-center mb-4">
                  <Camera className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#172033] dark:text-white">
                  Photo Studio
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                  Explore my photography showcase and visual albums at pic.amitjoshi.info.np.
                </p>
              </div>
              <div className="pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                Visit Photo Studio
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </a>

            {/* Career Toolkit */}
            <button
              type="button"
              onClick={() => onNavigate('/tools/')}
              className="text-left group bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-[#2563EB] transition-colors"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] dark:bg-blue-950/60 text-[#2563EB] flex items-center justify-center mb-4">
                  <Wrench className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#172033] dark:text-white">
                  Career Toolkit
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                  CV Builder, Cover Letter Generator, Career Guides, and 8 free browser utilities.
                </p>
              </div>
              <div className="pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                Open Tools
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>

            {/* Projects */}
            <button
              type="button"
              onClick={() => onNavigate('/projects/')}
              className="text-left group bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-[#2563EB] transition-colors"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] dark:bg-blue-950/60 text-[#2563EB] flex items-center justify-center mb-4">
                  <FolderGit2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#172033] dark:text-white">
                  Projects
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                  Browse web development builds, digital tools, creative work, and experiments.
                </p>
              </div>
              <div className="pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                Browse Gallery
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>

            {/* Blog */}
            <button
              type="button"
              onClick={() => onNavigate('/blog/')}
              className="text-left group bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-[#2563EB] transition-colors"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] dark:bg-blue-950/60 text-[#2563EB] flex items-center justify-center mb-4">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#172033] dark:text-white">
                  Blog
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                  Short notes on web design, career preparation, and building useful projects.
                </p>
              </div>
              <div className="pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                Read Articles
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* H. LATEST ARTICLES SECTION */}
      <section className="bg-[#F7F9FC] dark:bg-slate-900/60 border-b border-[#E5E7EB] dark:border-slate-800 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                Writing
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172033] dark:text-white mt-2">
                Latest Articles
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/blog/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              View All Articles
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-slate-400 mb-3">
                    <span className="font-semibold text-[#2563EB] dark:text-blue-400">
                      {article.category}
                    </span>
                    <span className="tabular-nums">{article.readingMinutes} min read</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#172033] dark:text-white leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#E5E7EB] dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
                    {article.publishedDate}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/blog/${article.slug}`)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline"
                  >
                    Read More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* I. CONTACT & CTA SECTION */}
      <section className="bg-white dark:bg-slate-950 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                Contact
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172033] dark:text-white">
                Have a Project or Opportunity?
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
                Whether you want to collaborate on a website, ask about internships or creative work, or share feedback on the career tools, feel free to send a note.
              </p>

              <div className="space-y-3 pt-2 text-sm">
                <div className="flex items-center gap-3 text-[#172033] dark:text-slate-200">
                  <Mail className="w-4 h-4 text-[#2563EB]" />
                  <a
                    href={`mailto:${settings.contactEmail || 'contact@amitjoshi.info.np'}`}
                    className="hover:text-[#2563EB] hover:underline"
                  >
                    {settings.contactEmail || 'contact@amitjoshi.info.np'}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-[#64748B] dark:text-slate-400">
                  <MapPin className="w-4 h-4 text-[#2563EB]" />
                  <span>{settings.location || 'Nepal'}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {settings.linkedinUrl && (
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg border border-[#E5E7EB] dark:border-slate-700 text-xs font-semibold text-[#172033] dark:text-slate-200 hover:border-[#2563EB]"
                  >
                    LinkedIn
                  </a>
                )}
                {settings.githubUrl && (
                  <a
                    href={settings.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg border border-[#E5E7EB] dark:border-slate-700 text-xs font-semibold text-[#172033] dark:text-slate-200 hover:border-[#2563EB]"
                  >
                    GitHub
                  </a>
                )}
                <a
                  href={settings.photoStudioUrl || 'https://pic.amitjoshi.info.np'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg border border-[#E5E7EB] dark:border-slate-700 text-xs font-semibold text-[#2563EB] hover:border-[#2563EB]"
                >
                  Photo Studio
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleQuickContact}
                className="bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4"
              >
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={200}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project inquiry, collaboration, or question"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    maxLength={4000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief overview of your project or inquiry..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                {feedback && (
                  <div
                    className={`p-3 rounded-xl text-sm border ${
                      feedback.type === 'ok'
                        ? 'bg-emerald-50 border-emerald-200 text-[#16A34A]'
                        : 'bg-red-50 border-red-200 text-red-700'
                    }`}
                  >
                    {feedback.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
