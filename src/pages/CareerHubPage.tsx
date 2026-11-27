import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, FileText, GraduationCap } from 'lucide-react';
import { CAREER_GUIDES } from '../data/careerGuides';
import { SeoHead } from '../components/seo/SeoHead';

interface CareerHubPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export function CareerHubPage({ slug, onNavigate }: CareerHubPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  if (slug) {
    const guide = CAREER_GUIDES.find((g) => g.slug === slug);
    if (!guide) {
      return (
        <section className="min-h-[60vh] bg-white dark:bg-slate-950 flex items-center justify-center px-4 py-16">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-[#172033] dark:text-white">
              Guide Not Found
            </h1>
            <button
              type="button"
              onClick={() => onNavigate('/career/')}
              className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
            >
              Back to Student Career Hub
            </button>
          </div>
        </section>
      );
    }

    return (
      <>
        <SeoHead
          title={`${guide.title} | Student Career Hub — Amit Joshi`}
          description={guide.summary}
          path={`/career/${guide.slug}`}
          type="article"
        />

        <article className="bg-white dark:bg-slate-950 py-14 md:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
            <button
              type="button"
              onClick={() => onNavigate('/career/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              All Career Guides
            </button>

            <header className="space-y-3 border-b border-[#E5E7EB] dark:border-slate-800 pb-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#64748B]">
                <span className="text-[#2563EB]">{guide.category}</span>
                <span>•</span>
                <span>{guide.readTime}</span>
                <span>•</span>
                <span>Updated {guide.lastUpdated}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-white leading-tight">
                {guide.title}
              </h1>
              <p className="text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
                {guide.summary}
              </p>
            </header>

            <div className="space-y-6">
              {guide.steps.map((step) => (
                <section
                  key={step.heading}
                  className="bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 space-y-2"
                >
                  <h2 className="text-lg font-bold text-[#172033] dark:text-white flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{step.heading}</span>
                  </h2>
                  <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed pl-7">
                    {step.detail}
                  </p>
                </section>
              ))}
            </div>

            {guide.examples.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-[#172033] dark:text-white">
                  Practical Examples
                </h2>
                {guide.examples.map((ex) => (
                  <div
                    key={ex.label}
                    className="bg-[#EFF6FF] dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-2xl p-5 space-y-2"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      {ex.label}
                    </div>
                    <p className="text-sm text-[#172033] dark:text-slate-200 whitespace-pre-line leading-relaxed">
                      {ex.content}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-[#E5E7EB] dark:border-slate-800 pt-6">
              <h3 className="text-sm font-bold text-[#172033] dark:text-white mb-3">
                Related Career Tools & Guides
              </h3>
              <div className="flex flex-wrap gap-3">
                {guide.relatedLinks.map((link) => (
                  <button
                    key={link.path}
                    type="button"
                    onClick={() => onNavigate(link.path)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs sm:text-sm font-semibold hover:bg-blue-700"
                  >
                    {link.label}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </article>
      </>
    );
  }

  const categories = ['All', ...Array.from(new Set(CAREER_GUIDES.map((g) => g.category)))];
  const filtered =
    selectedCategory === 'All'
      ? CAREER_GUIDES
      : CAREER_GUIDES.filter((g) => g.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Student Career Hub | Guides & Resources — Amit Joshi"
        description="Seven original career guides covering CV writing, cover letters, interviews, internships, professional emails, and early-career development."
        path="/career/"
      />

      <section className="bg-white dark:bg-slate-950 py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Student Career Hub
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-white mt-2">
                Practical Career Guides for Students & Freshers
              </h1>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 mt-2">
                Clear, honest step-by-step resources to prepare your CV, cover letter, and first job applications.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('/tools/cv-builder/')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs sm:text-sm font-semibold"
              >
                <FileText className="w-4 h-4" />
                Open CV Builder
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/tools/cover-letter/')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-slate-700 text-xs sm:text-sm font-semibold text-[#172033] dark:text-white"
              >
                Cover Letter Tool
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-[#64748B] dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((guide) => (
              <article
                key={guide.slug}
                className="bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-[#2563EB] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#64748B] mb-3">
                    <span className="font-semibold text-[#2563EB]">{guide.category}</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#172033] dark:text-white leading-snug">
                    {guide.title}
                  </h2>
                  <p className="text-sm text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                    {guide.summary}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#E5E7EB] dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-[#64748B]">Updated {guide.lastUpdated}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/career/${guide.slug}`)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline"
                  >
                    Read Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
