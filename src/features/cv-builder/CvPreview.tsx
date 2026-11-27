import React from 'react';
import { CvData, CvSectionKey } from './types';

interface CvPreviewProps {
  data: CvData;
  zoom: number;
}

export function CvPreview({ data, zoom }: CvPreviewProps) {
  const { personal, template, sectionOrder } = data;
  const fullName = personal.fullName.trim() || 'Your Full Name';
  const headline = personal.headline.trim() || 'Target Role / Student Title';

  const contactBits = [
    personal.email,
    personal.phone,
    personal.location,
    personal.portfolio,
    personal.linkedin,
    personal.github,
  ]
    .map((s) => s.trim())
    .filter(Boolean);

  const isClassic = template === 'classic-professional';
  const isMinimal = template === 'clean-minimal';
  const isStudent = template === 'student-fresher';
  const isModern = template === 'modern-professional';

  const renderSection = (key: CvSectionKey) => {
    switch (key) {
      case 'summary': {
        if (!data.summary.trim()) return null;
        return (
          <section key="summary" className="cv-section-block mb-4">
            <h2
              className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${
                isClassic
                  ? 'text-slate-900 border-b border-slate-400 pb-0.5'
                  : isModern
                    ? 'text-[#2563EB] border-b border-blue-200 pb-1'
                    : isStudent
                      ? 'text-[#172033] bg-[#EFF6FF] px-2 py-1 rounded'
                      : 'text-slate-700 border-b border-slate-200 pb-1'
              }`}
            >
              Professional Summary
            </h2>
            <p className="text-[11.5px] leading-relaxed text-slate-700 whitespace-pre-line">
              {data.summary}
            </p>
          </section>
        );
      }

      case 'education': {
        const items = data.education.filter((e) => e.institution.trim() || e.degree.trim());
        if (items.length === 0) return null;
        return (
          <section key="education" className="cv-section-block mb-4">
            <h2
              className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                isClassic
                  ? 'text-slate-900 border-b border-slate-400 pb-0.5'
                  : isModern
                    ? 'text-[#2563EB] border-b border-blue-200 pb-1'
                    : isStudent
                      ? 'text-[#172033] bg-[#EFF6FF] px-2 py-1 rounded'
                      : 'text-slate-700 border-b border-slate-200 pb-1'
              }`}
            >
              Education
            </h2>
            <div className="space-y-2.5">
              {items.map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-wrap justify-between gap-2 items-baseline">
                    <span className="text-[12.5px] font-bold text-[#172033]">
                      {edu.degree || 'Degree / Program'}
                    </span>
                    <span className="text-[11px] text-slate-600 tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                  <div className="text-[11.5px] font-medium text-slate-700">
                    {edu.institution}
                    {edu.location ? ` • ${edu.location}` : ''}
                  </div>
                  {edu.details.trim() && (
                    <p className="text-[11px] text-slate-600 mt-1 whitespace-pre-line leading-relaxed">
                      {edu.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      }

      case 'experience': {
        const items = data.experience.filter((e) => e.role.trim() || e.organization.trim());
        if (items.length === 0) return null;
        return (
          <section key="experience" className="cv-section-block mb-4">
            <h2
              className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                isClassic
                  ? 'text-slate-900 border-b border-slate-400 pb-0.5'
                  : isModern
                    ? 'text-[#2563EB] border-b border-blue-200 pb-1'
                    : isStudent
                      ? 'text-[#172033] bg-[#EFF6FF] px-2 py-1 rounded'
                      : 'text-slate-700 border-b border-slate-200 pb-1'
              }`}
            >
              Work Experience
            </h2>
            <div className="space-y-2.5">
              {items.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap justify-between gap-2 items-baseline">
                    <span className="text-[12.5px] font-bold text-[#172033]">
                      {exp.role || 'Role'}
                    </span>
                    <span className="text-[11px] text-slate-600 tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <div className="text-[11.5px] font-medium text-slate-700">
                    {exp.organization}
                    {exp.location ? ` • ${exp.location}` : ''}
                  </div>
                  {exp.highlights.trim() && (
                    <ul className="mt-1 list-disc list-inside text-[11px] text-slate-700 space-y-0.5 leading-relaxed">
                      {exp.highlights
                        .split('\n')
                        .map((line) => line.replace(/^[-•*]\s*/, '').trim())
                        .filter(Boolean)
                        .map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      }

      case 'projects': {
        const items = data.projects.filter((p) => p.title.trim() || p.description.trim());
        if (items.length === 0) return null;
        return (
          <section key="projects" className="cv-section-block mb-4">
            <h2
              className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                isClassic
                  ? 'text-slate-900 border-b border-slate-400 pb-0.5'
                  : isModern
                    ? 'text-[#2563EB] border-b border-blue-200 pb-1'
                    : isStudent
                      ? 'text-[#172033] bg-[#EFF6FF] px-2 py-1 rounded'
                      : 'text-slate-700 border-b border-slate-200 pb-1'
              }`}
            >
              Projects
            </h2>
            <div className="space-y-2.5">
              {items.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap justify-between gap-2 items-baseline">
                    <span className="text-[12.5px] font-bold text-[#172033]">
                      {proj.title || 'Project Title'}
                    </span>
                    {proj.techStack && (
                      <span className="text-[10.5px] text-slate-600">{proj.techStack}</span>
                    )}
                  </div>
                  {proj.link && (
                    <div className="text-[10.5px] text-[#2563EB] break-all">{proj.link}</div>
                  )}
                  {proj.description && (
                    <p className="text-[11px] text-slate-700 mt-0.5 leading-relaxed whitespace-pre-line">
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      }

      case 'skills': {
        const skillLines = [
          { label: 'Technical Skills', val: data.skills.technical },
          { label: 'Tools & Platforms', val: data.skills.tools },
          { label: 'Soft Skills', val: data.skills.soft },
          { label: 'Languages', val: data.skills.languages },
        ].filter((s) => s.val.trim());

        if (skillLines.length === 0) return null;
        return (
          <section key="skills" className="cv-section-block mb-4">
            <h2
              className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                isClassic
                  ? 'text-slate-900 border-b border-slate-400 pb-0.5'
                  : isModern
                    ? 'text-[#2563EB] border-b border-blue-200 pb-1'
                    : isStudent
                      ? 'text-[#172033] bg-[#EFF6FF] px-2 py-1 rounded'
                      : 'text-slate-700 border-b border-slate-200 pb-1'
              }`}
            >
              Skills
            </h2>
            <div className="space-y-1 text-[11.5px] text-slate-700">
              {skillLines.map((row) => (
                <div key={row.label}>
                  <span className="font-semibold text-[#172033]">{row.label}: </span>
                  <span>{row.val}</span>
                </div>
              ))}
            </div>
          </section>
        );
      }

      case 'custom': {
        const sections = data.customSections.filter(
          (c) => c.title.trim() && c.items.trim()
        );
        if (sections.length === 0) return null;
        return (
          <React.Fragment key="custom">
            {sections.map((sec) => (
              <section key={sec.id} className="cv-section-block mb-4">
                <h2
                  className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${
                    isClassic
                      ? 'text-slate-900 border-b border-slate-400 pb-0.5'
                      : isModern
                        ? 'text-[#2563EB] border-b border-blue-200 pb-1'
                        : isStudent
                          ? 'text-[#172033] bg-[#EFF6FF] px-2 py-1 rounded'
                          : 'text-slate-700 border-b border-slate-200 pb-1'
                  }`}
                >
                  {sec.title}
                </h2>
                <ul className="list-disc list-inside text-[11px] text-slate-700 space-y-0.5 leading-relaxed">
                  {sec.items
                    .split('\n')
                    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
                    .filter(Boolean)
                    .map((line, idx) => (
                      <li key={idx}>{line}</li>
                    ))}
                </ul>
              </section>
            ))}
          </React.Fragment>
        );
      }
    }
  };

  return (
    <div className="overflow-x-auto pb-4">
      <div
        id="print-document-sheet"
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: 'top left',
          width: zoom < 1 ? `${100 / zoom}%` : '100%',
        }}
        className={`bg-white text-[#172033] border border-[#E5E7EB] shadow-sm rounded-xl p-8 sm:p-10 min-h-[780px] ${
          isClassic ? 'font-serif' : 'font-sans'
        }`}
      >
        {/* Header */}
        <header
          className={`pb-4 mb-5 ${
            isModern
              ? 'border-b-2 border-[#2563EB]'
              : isMinimal
                ? 'border-b border-slate-200'
                : isStudent
                  ? 'border-b-2 border-blue-200'
                  : 'border-b-2 border-slate-900 text-center'
          }`}
        >
          <h1 className="text-2xl font-extrabold tracking-tight text-[#172033]">
            {fullName}
          </h1>
          <p
            className={`text-sm font-semibold mt-0.5 ${
              isModern || isStudent ? 'text-[#2563EB]' : 'text-slate-700'
            }`}
          >
            {headline}
          </p>
          {contactBits.length > 0 && (
            <div
              className={`flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600 mt-2 ${
                isClassic ? 'justify-center' : ''
              }`}
            >
              {contactBits.map((bit, idx) => (
                <span key={idx}>
                  {idx > 0 ? '• ' : ''}
                  {bit}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Body Sections */}
        <div>{sectionOrder.map((key) => renderSection(key))}</div>
      </div>
    </div>
  );
}
