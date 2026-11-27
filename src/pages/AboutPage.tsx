import React from 'react';
import { ArrowRight, Camera, Code2, Compass, ExternalLink, GraduationCap, HeartHandshake, Palette } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SeoHead } from '../components/seo/SeoHead';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { settings, skills, education, experience } = usePortfolio();

  return (
    <>
      <SeoHead
        title={`About | ${settings.ownerName || 'Amit Joshi'}`}
        description="Learn more about Amit Joshi — website developer, tech enthusiast, and digital creator building practical student career tools and web experiences."
        path="/about/"
      />

      <section className="bg-white dark:bg-slate-950 py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-14">
          {/* Header */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-8 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                About Me
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-white tracking-tight">
                {settings.ownerName || 'Amit Joshi'}
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#2563EB]">
                {settings.roleSummary}
              </p>
              <div className="space-y-4 text-base text-[#64748B] dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {settings.aboutStory || settings.aboutSummary}
              </div>
            </div>

            <div className="md:col-span-4 bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 space-y-4">
              {settings.profileImageUrl ? (
                <img
                  src={settings.profileImageUrl}
                  alt={settings.ownerName}
                  className="w-full aspect-square object-cover rounded-xl border border-[#E5E7EB] dark:border-slate-700"
                />
              ) : (
                <div className="aspect-square rounded-xl bg-white dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#EFF6FF] text-[#2563EB] font-extrabold text-xl flex items-center justify-center mb-3">
                    AJ
                  </div>
                  <div className="text-sm font-semibold text-[#172033] dark:text-white">
                    {settings.ownerName}
                  </div>
                  <div className="text-xs text-[#64748B] dark:text-slate-400 mt-1">
                    {settings.location || 'Nepal'}
                  </div>
                </div>
              )}

              <a
                href={settings.photoStudioUrl || 'https://pic.amitjoshi.info.np'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                <Camera className="w-4 h-4" />
                Explore Photo Studio
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Core Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Code2 className="w-5 h-5 text-[#2563EB]" />,
                title: 'Approachable Web Craft',
                desc: 'Clean HTML, CSS, JavaScript, and responsive layouts that feel fast and clear on every screen.',
              },
              {
                icon: <HeartHandshake className="w-5 h-5 text-[#2563EB]" />,
                title: 'Student-Friendly Tools',
                desc: 'Practical career builders and browser utilities free from invasive tracking or login walls.',
              },
              {
                icon: <Palette className="w-5 h-5 text-[#2563EB]" />,
                title: 'Visual Storytelling',
                desc: 'Combining digital design, website management, and photography on pic.amitjoshi.info.np.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h2 className="text-base font-bold text-[#172033] dark:text-white">{item.title}</h2>
                <p className="text-sm text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Skills & Journey Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-[#2563EB]" />
                <h2 className="text-lg font-bold text-[#172033] dark:text-white">
                  Education & Learning
                </h2>
              </div>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="pb-4 border-b last:border-b-0 border-[#E5E7EB] dark:border-slate-800">
                    <div className="text-xs font-semibold text-[#2563EB]">{edu.period}</div>
                    <div className="text-sm font-bold text-[#172033] dark:text-white mt-0.5">
                      {edu.program}
                    </div>
                    <div className="text-xs text-[#64748B] dark:text-slate-400">
                      {edu.institution}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Compass className="w-5 h-5 text-[#2563EB]" />
                <h2 className="text-lg font-bold text-[#172033] dark:text-white">
                  Current Focus & Experience
                </h2>
              </div>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="pb-4 border-b last:border-b-0 border-[#E5E7EB] dark:border-slate-800">
                    <div className="text-xs font-semibold text-[#2563EB]">{exp.period}</div>
                    <div className="text-sm font-bold text-[#172033] dark:text-white mt-0.5">
                      {exp.role}
                    </div>
                    <div className="text-xs text-[#64748B] dark:text-slate-400">
                      {exp.organization}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-[#EFF6FF] dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#172033] dark:text-white">
                Explore {skills.length} skills & live projects
              </h2>
              <p className="text-sm text-[#64748B] dark:text-slate-300 mt-1">
                Browse the projects gallery or reach out directly to collaborate.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/projects/')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-semibold hover:bg-blue-700"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact/')}
                className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-700 text-sm font-semibold text-[#172033] dark:text-white"
              >
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
