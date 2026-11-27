import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  FolderOpen,
  Plus,
  Printer,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  createEmptyCvData,
  CvCategory,
  CvData,
  CvSectionKey,
  CvTemplateId,
  SavedCvDraft,
  SUMMARY_EXAMPLES,
} from '../features/cv-builder/types';
import { CvPreview } from '../features/cv-builder/CvPreview';
import { SeoHead } from '../components/seo/SeoHead';

const ACTIVE_KEY = 'aj_cv_active_v1';
const DRAFTS_KEY = 'aj_cv_drafts_v1';

const STEPS = [
  { id: 'category', label: '1. Category & Template' },
  { id: 'personal', label: '2. Personal Info' },
  { id: 'summary', label: '3. Summary' },
  { id: 'education', label: '4. Education' },
  { id: 'experience', label: '5. Work Experience' },
  { id: 'skills', label: '6. Skills' },
  { id: 'projects', label: '7. Projects' },
  { id: 'custom', label: '8. Custom & Order' },
] as const;

type StepId = (typeof STEPS)[number]['id'];

const SECTION_LABELS: Record<CvSectionKey, string> = {
  summary: 'Professional Summary',
  education: 'Education',
  experience: 'Work Experience',
  projects: 'Projects',
  skills: 'Skills',
  custom: 'Custom / Optional Sections',
};

const CUSTOM_PRESETS = [
  'Certifications',
  'Training & Workshops',
  'Internships',
  'Volunteer Work',
  'Awards & Honors',
  'Publications',
  'References',
];

export function CvBuilderPage() {
  const [data, setData] = useState<CvData>(() => {
    try {
      const saved = localStorage.getItem(ACTIVE_KEY);
      if (saved) return { ...createEmptyCvData(), ...JSON.parse(saved) };
    } catch {
      // fallback
    }
    return createEmptyCvData();
  });

  const [drafts, setDrafts] = useState<SavedCvDraft[]>(() => {
    try {
      const raw = localStorage.getItem(DRAFTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [activeStep, setActiveStep] = useState<StepId>('category');
  const [mobileTab, setMobileTab] = useState<'editor' | 'preview'>('editor');
  const [zoom, setZoom] = useState<number>(0.9);
  const [draftName, setDraftName] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_KEY, JSON.stringify(data));
    } catch {
      // ignore quota
    }
  }, [data]);

  const persistDrafts = (next: SavedCvDraft[]) => {
    setDrafts(next);
    try {
      localStorage.setItem(DRAFTS_KEY, JSON.stringify(next));
    } catch {
      // ignore quota
    }
  };

  const handleSaveDraft = () => {
    const name =
      draftName.trim() ||
      data.personal.fullName.trim() ||
      `CV Draft (${new Date().toLocaleDateString()})`;
    const nextDraft: SavedCvDraft = {
      id: `draft-${Date.now()}`,
      name,
      updatedAt: new Date().toLocaleString(),
      data,
    };
    persistDrafts([nextDraft, ...drafts].slice(0, 12));
    setDraftName('');
    setStatusMsg(`Saved "${name}" locally in your browser.`);
    setTimeout(() => setStatusMsg(null), 3500);
  };

  const handleLoadDraft = (draft: SavedCvDraft) => {
    setData({ ...createEmptyCvData(), ...draft.data });
    setStatusMsg(`Loaded draft "${draft.name}".`);
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleDeleteDraft = (id: string) => {
    persistDrafts(drafts.filter((d) => d.id !== id));
  };

  const handleClearAll = () => {
    setData(createEmptyCvData());
    setConfirmClearOpen(false);
    setStatusMsg('Cleared current CV workspace.');
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const moveSection = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= data.sectionOrder.length) return;
    const next = [...data.sectionOrder];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setData({ ...data, sectionOrder: next });
  };

  const moveArrayItem = <T,>(arr: T[], index: number, dir: -1 | 1): T[] => {
    const target = index + dir;
    if (target < 0 || target >= arr.length) return arr;
    const next = [...arr];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    return next;
  };

  return (
    <>
      <SeoHead
        title="Free CV Builder | Amit Joshi Career Tools"
        description="Build an ATS-friendly student, fresher, internship, or professional CV with 4 clean templates, live A4 preview, local browser storage, and PDF export."
        path="/tools/cv-builder/"
      />

      <div className="bg-[#F7F9FC] dark:bg-slate-950 min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          {/* Header & Privacy Notice */}
          <div className="no-print bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Career Toolkit
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-white mt-1">
                Free ATS-Friendly CV Builder
              </h1>
              <p className="text-xs sm:text-sm text-[#16A34A] font-medium flex items-center gap-1.5 mt-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                Private by design: your CV data stays in your browser&apos;s localStorage and is never uploaded to any server.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5E7EB] dark:border-slate-700 text-xs sm:text-sm font-semibold text-[#64748B] hover:text-red-600"
              >
                <RotateCcw className="w-4 h-4" />
                Clear
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Printer className="w-4 h-4" />
                Download PDF / Print
              </button>
            </div>
          </div>

          {statusMsg && (
            <div className="no-print bg-emerald-50 border border-emerald-200 text-[#16A34A] px-4 py-3 rounded-xl text-sm font-medium">
              {statusMsg}
            </div>
          )}

          {/* Mobile View Toggle */}
          <div className="no-print flex lg:hidden bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-1">
            <button
              type="button"
              onClick={() => setMobileTab('editor')}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
                mobileTab === 'editor'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#64748B] dark:text-slate-300'
              }`}
            >
              Edit Details
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('preview')}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-1.5 ${
                mobileTab === 'preview'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#64748B] dark:text-slate-300'
              }`}
            >
              <Eye className="w-4 h-4" />
              Live Preview
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT: EDITOR */}
            <div
              className={`no-print lg:col-span-6 space-y-5 ${
                mobileTab === 'preview' ? 'hidden lg:block' : ''
              }`}
            >
              {/* Step Navigator */}
              <div className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-3 flex flex-wrap gap-1.5">
                {STEPS.map((step) => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      activeStep === step.id
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#F7F9FC] dark:bg-slate-800 text-[#64748B] dark:text-slate-300 hover:text-[#172033]'
                    }`}
                  >
                    {step.label}
                  </button>
                ))}
              </div>

              {/* Active Step Card */}
              <div className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 space-y-5">
                {activeStep === 'category' && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-base font-bold text-[#172033] dark:text-white mb-2">
                        1. Choose Your Profile Category
                      </h2>
                      <div className="grid grid-cols-2 gap-2.5">
                        {(
                          [
                            { id: 'student', label: 'Student' },
                            { id: 'fresher', label: 'Fresher / Graduate' },
                            { id: 'internship', label: 'Internship Applicant' },
                            { id: 'experienced', label: 'Experienced' },
                          ] as Array<{ id: CvCategory; label: string }>
                        ).map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setData({ ...data, category: cat.id })}
                            className={`p-3 rounded-xl border text-left text-sm font-semibold transition-colors ${
                              data.category === cat.id
                                ? 'bg-[#EFF6FF] border-[#2563EB] text-[#2563EB]'
                                : 'bg-[#F7F9FC] dark:bg-slate-950 border-[#E5E7EB] dark:border-slate-800 text-[#172033] dark:text-slate-200'
                            }`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h2 className="text-base font-bold text-[#172033] dark:text-white mb-2">
                        2. Select ATS-Friendly Template
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(
                          [
                            {
                              id: 'modern-professional',
                              name: 'Modern Professional',
                              desc: 'Blue accent headers, crisp sans typography',
                            },
                            {
                              id: 'clean-minimal',
                              name: 'Clean Minimal',
                              desc: 'Subtle dividers, compact neutral layout',
                            },
                            {
                              id: 'student-fresher',
                              name: 'Student & Fresher',
                              desc: 'Soft tinted section bands, project-friendly',
                            },
                            {
                              id: 'classic-professional',
                              name: 'Classic Professional',
                              desc: 'Traditional serif typography, centered header',
                            },
                          ] as Array<{ id: CvTemplateId; name: string; desc: string }>
                        ).map((tpl) => (
                          <button
                            key={tpl.id}
                            type="button"
                            onClick={() => setData({ ...data, template: tpl.id })}
                            className={`p-3.5 rounded-xl border text-left transition-colors ${
                              data.template === tpl.id
                                ? 'bg-[#EFF6FF] border-[#2563EB]'
                                : 'bg-[#F7F9FC] dark:bg-slate-950 border-[#E5E7EB] dark:border-slate-800'
                            }`}
                          >
                            <div className="text-sm font-bold text-[#172033] dark:text-white">
                              {tpl.name}
                            </div>
                            <div className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                              {tpl.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 'personal' && (
                  <div className="space-y-4">
                    <h2 className="text-base font-bold text-[#172033] dark:text-white">
                      Personal Information
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {[
                        { key: 'fullName', label: 'Full Name', placeholder: 'e.g. Amit Joshi' },
                        { key: 'headline', label: 'Target Role / Headline', placeholder: 'e.g. Web Development Student' },
                        { key: 'email', label: 'Email', placeholder: 'you@example.com' },
                        { key: 'phone', label: 'Phone', placeholder: '+977-98...' },
                        { key: 'location', label: 'City / Country', placeholder: 'Kathmandu, Nepal' },
                        { key: 'portfolio', label: 'Portfolio URL', placeholder: 'https://amitjoshi.info.np' },
                        { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'linkedin.com/in/...' },
                        { key: 'github', label: 'GitHub URL', placeholder: 'github.com/...' },
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-xs font-semibold text-[#172033] dark:text-slate-300 mb-1">
                            {field.label}
                          </label>
                          <input
                            type="text"
                            value={data.personal[field.key as keyof typeof data.personal]}
                            onChange={(e) =>
                              setData({
                                ...data,
                                personal: { ...data.personal, [field.key]: e.target.value },
                              })
                            }
                            placeholder={field.placeholder}
                            className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm text-[#172033] dark:text-white"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeStep === 'summary' && (
                  <div className="space-y-4">
                    <h2 className="text-base font-bold text-[#172033] dark:text-white">
                      Professional Summary
                    </h2>
                    <textarea
                      rows={5}
                      value={data.summary}
                      onChange={(e) => setData({ ...data, summary: e.target.value })}
                      placeholder="Write 2–4 truthful sentences describing your education, core skills, and what role you are targeting..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm text-[#172033] dark:text-white"
                    />
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-[#64748B]">
                        Sample Templates ({data.category}) — click to insert & edit:
                      </div>
                      {SUMMARY_EXAMPLES[data.category].map((sample, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setData({ ...data, summary: sample })}
                          className="w-full text-left p-3 rounded-xl bg-[#EFF6FF] dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 text-xs text-[#172033] dark:text-slate-200 hover:border-[#2563EB]"
                        >
                          {sample}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeStep === 'education' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-bold text-[#172033] dark:text-white">
                        Education
                      </h2>
                      <button
                        type="button"
                        onClick={() =>
                          setData({
                            ...data,
                            education: [
                              ...data.education,
                              {
                                id: `edu-${Date.now()}`,
                                institution: '',
                                degree: '',
                                period: '',
                                location: '',
                                details: '',
                              },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add Education
                      </button>
                    </div>

                    {data.education.map((edu, idx) => (
                      <div
                        key={edu.id}
                        className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#64748B]">Entry #{idx + 1}</span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                setData({
                                  ...data,
                                  education: moveArrayItem(data.education, idx, -1),
                                })
                              }
                              className="p-1 text-[#64748B] hover:text-[#172033]"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setData({
                                  ...data,
                                  education: moveArrayItem(data.education, idx, 1),
                                })
                              }
                              className="p-1 text-[#64748B] hover:text-[#172033]"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setData({
                                  ...data,
                                  education: data.education.filter((e) => e.id !== edu.id),
                                })
                              }
                              className="p-1 text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            placeholder="Degree / Program"
                            value={edu.degree}
                            onChange={(e) =>
                              setData({
                                ...data,
                                education: data.education.map((item) =>
                                  item.id === edu.id ? { ...item, degree: e.target.value } : item
                                ),
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                          />
                          <input
                            type="text"
                            placeholder="Institution"
                            value={edu.institution}
                            onChange={(e) =>
                              setData({
                                ...data,
                                education: data.education.map((item) =>
                                  item.id === edu.id
                                    ? { ...item, institution: e.target.value }
                                    : item
                                ),
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                          />
                          <input
                            type="text"
                            placeholder="Period (e.g. 2023 – Present)"
                            value={edu.period}
                            onChange={(e) =>
                              setData({
                                ...data,
                                education: data.education.map((item) =>
                                  item.id === edu.id ? { ...item, period: e.target.value } : item
                                ),
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                          />
                          <input
                            type="text"
                            placeholder="Location"
                            value={edu.location}
                            onChange={(e) =>
                              setData({
                                ...data,
                                education: data.education.map((item) =>
                                  item.id === edu.id ? { ...item, location: e.target.value } : item
                                ),
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                          />
                        </div>
                        <textarea
                          rows={2}
                          placeholder="Relevant coursework or focus areas (optional)"
                          value={edu.details}
                          onChange={(e) =>
                            setData({
                              ...data,
                              education: data.education.map((item) =>
                                item.id === edu.id ? { ...item, details: e.target.value } : item
                              ),
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {activeStep === 'experience' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-bold text-[#172033] dark:text-white">
                        Work Experience & Internships
                      </h2>
                      <button
                        type="button"
                        onClick={() =>
                          setData({
                            ...data,
                            experience: [
                              ...data.experience,
                              {
                                id: `exp-${Date.now()}`,
                                role: '',
                                organization: '',
                                period: '',
                                location: '',
                                highlights: '',
                              },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add Experience
                      </button>
                    </div>

                    {data.experience.length === 0 ? (
                      <p className="text-xs text-[#64748B] bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-4">
                        No work experience added yet. Students & freshers can leave this empty and emphasize Education, Projects, and Skills instead.
                      </p>
                    ) : (
                      data.experience.map((exp, idx) => (
                        <div
                          key={exp.id}
                          className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#64748B]">Role #{idx + 1}</span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() =>
                                  setData({
                                    ...data,
                                    experience: moveArrayItem(data.experience, idx, -1),
                                  })
                                }
                                className="p-1 text-[#64748B]"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setData({
                                    ...data,
                                    experience: moveArrayItem(data.experience, idx, 1),
                                  })
                                }
                                className="p-1 text-[#64748B]"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setData({
                                    ...data,
                                    experience: data.experience.filter((e) => e.id !== exp.id),
                                  })
                                }
                                className="p-1 text-red-500"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <input
                              type="text"
                              placeholder="Job / Intern Title"
                              value={exp.role}
                              onChange={(e) =>
                                setData({
                                  ...data,
                                  experience: data.experience.map((item) =>
                                    item.id === exp.id ? { ...item, role: e.target.value } : item
                                  ),
                                })
                              }
                              className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                            />
                            <input
                              type="text"
                              placeholder="Organization / Company"
                              value={exp.organization}
                              onChange={(e) =>
                                setData({
                                  ...data,
                                  experience: data.experience.map((item) =>
                                    item.id === exp.id
                                      ? { ...item, organization: e.target.value }
                                      : item
                                  ),
                                })
                              }
                              className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                            />
                            <input
                              type="text"
                              placeholder="Dates (e.g. Jun 2025 – Sep 2025)"
                              value={exp.period}
                              onChange={(e) =>
                                setData({
                                  ...data,
                                  experience: data.experience.map((item) =>
                                    item.id === exp.id ? { ...item, period: e.target.value } : item
                                  ),
                                })
                              }
                              className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                            />
                            <input
                              type="text"
                              placeholder="Location / Remote"
                              value={exp.location}
                              onChange={(e) =>
                                setData({
                                  ...data,
                                  experience: data.experience.map((item) =>
                                    item.id === exp.id ? { ...item, location: e.target.value } : item
                                  ),
                                })
                              }
                              className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                            />
                          </div>
                          <textarea
                            rows={3}
                            placeholder="Key responsibilities or results (one bullet per line)"
                            value={exp.highlights}
                            onChange={(e) =>
                              setData({
                                ...data,
                                experience: data.experience.map((item) =>
                                  item.id === exp.id
                                    ? { ...item, highlights: e.target.value }
                                    : item
                                ),
                              })
                            }
                            className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                          />
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeStep === 'skills' && (
                  <div className="space-y-4">
                    <h2 className="text-base font-bold text-[#172033] dark:text-white">
                      Skills (Comma-Separated)
                    </h2>
                    {[
                      {
                        key: 'technical',
                        label: 'Technical Skills',
                        placeholder: 'HTML, CSS, JavaScript, Responsive Web Design',
                      },
                      {
                        key: 'tools',
                        label: 'Tools & Technologies',
                        placeholder: 'GitHub, Firebase, Cloudflare, VS Code',
                      },
                      {
                        key: 'soft',
                        label: 'Soft Skills',
                        placeholder: 'Communication, Time Management, Problem Solving',
                      },
                      {
                        key: 'languages',
                        label: 'Languages',
                        placeholder: 'English, Nepali',
                      },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="block text-xs font-semibold text-[#172033] dark:text-slate-300 mb-1">
                          {field.label}
                        </label>
                        <input
                          type="text"
                          value={data.skills[field.key as keyof typeof data.skills]}
                          onChange={(e) =>
                            setData({
                              ...data,
                              skills: { ...data.skills, [field.key]: e.target.value },
                            })
                          }
                          placeholder={field.placeholder}
                          className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm text-[#172033] dark:text-white"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {activeStep === 'projects' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-bold text-[#172033] dark:text-white">
                        Projects
                      </h2>
                      <button
                        type="button"
                        onClick={() =>
                          setData({
                            ...data,
                            projects: [
                              ...data.projects,
                              {
                                id: `proj-${Date.now()}`,
                                title: '',
                                link: '',
                                techStack: '',
                                description: '',
                              },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add Project
                      </button>
                    </div>

                    {data.projects.map((proj, idx) => (
                      <div
                        key={proj.id}
                        className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#64748B]">Project #{idx + 1}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setData({
                                ...data,
                                projects: data.projects.filter((p) => p.id !== proj.id),
                              })
                            }
                            className="p-1 text-red-500"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            placeholder="Project Title"
                            value={proj.title}
                            onChange={(e) =>
                              setData({
                                ...data,
                                projects: data.projects.map((p) =>
                                  p.id === proj.id ? { ...p, title: e.target.value } : p
                                ),
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                          />
                          <input
                            type="text"
                            placeholder="Tools / Tech Used"
                            value={proj.techStack}
                            onChange={(e) =>
                              setData({
                                ...data,
                                projects: data.projects.map((p) =>
                                  p.id === proj.id ? { ...p, techStack: e.target.value } : p
                                ),
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                          />
                        </div>
                        <input
                          type="text"
                          placeholder="Live Link or GitHub URL (optional)"
                          value={proj.link}
                          onChange={(e) =>
                            setData({
                              ...data,
                              projects: data.projects.map((p) =>
                                p.id === proj.id ? { ...p, link: e.target.value } : p
                              ),
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                        />
                        <textarea
                          rows={2}
                          placeholder="Brief description of what you built and the outcome"
                          value={proj.description}
                          onChange={(e) =>
                            setData({
                              ...data,
                              projects: data.projects.map((p) =>
                                p.id === proj.id ? { ...p, description: e.target.value } : p
                              ),
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {activeStep === 'custom' && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-base font-bold text-[#172033] dark:text-white mb-2">
                        Optional / Custom Sections
                      </h2>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {CUSTOM_PRESETS.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() =>
                              setData({
                                ...data,
                                customSections: [
                                  ...data.customSections,
                                  { id: `cus-${Date.now()}`, title: preset, items: '' },
                                ],
                              })
                            }
                            className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold hover:bg-blue-100"
                          >
                            + {preset}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-3">
                        {data.customSections.map((sec) => (
                          <div
                            key={sec.id}
                            className="p-3.5 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 space-y-2"
                          >
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={sec.title}
                                onChange={(e) =>
                                  setData({
                                    ...data,
                                    customSections: data.customSections.map((s) =>
                                      s.id === sec.id ? { ...s, title: e.target.value } : s
                                    ),
                                  })
                                }
                                placeholder="Section Heading"
                                className="flex-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm font-semibold"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setData({
                                    ...data,
                                    customSections: data.customSections.filter(
                                      (s) => s.id !== sec.id
                                    ),
                                  })
                                }
                                className="p-1.5 text-red-500"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <textarea
                              rows={3}
                              value={sec.items}
                              onChange={(e) =>
                                setData({
                                  ...data,
                                  customSections: data.customSections.map((s) =>
                                    s.id === sec.id ? { ...s, items: e.target.value } : s
                                  ),
                                })
                              }
                              placeholder="Enter items (one bullet per line)"
                              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E5E7EB] dark:border-slate-800">
                      <h3 className="text-sm font-bold text-[#172033] dark:text-white mb-2">
                        Reorder CV Sections
                      </h3>
                      <div className="space-y-1.5">
                        {data.sectionOrder.map((key, idx) => (
                          <div
                            key={key}
                            className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-xs font-semibold"
                          >
                            <span>{SECTION_LABELS[key]}</span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => moveSection(idx, -1)}
                                disabled={idx === 0}
                                className="p-1 disabled:opacity-30"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => moveSection(idx, 1)}
                                disabled={idx === data.sectionOrder.length - 1}
                                className="p-1 disabled:opacity-30"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Local Browser Draft Manager */}
              <div className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-5 space-y-3">
                <h2 className="text-sm font-bold text-[#172033] dark:text-white flex items-center gap-2">
                  <FolderOpen className="w-4 h-4 text-[#2563EB]" />
                  Local Browser Drafts
                </h2>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder="Draft label (e.g. Web Intern CV)"
                    className="flex-1 px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-xs sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={handleSaveDraft}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172033] dark:bg-[#2563EB] text-white text-xs sm:text-sm font-semibold shrink-0"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Draft
                  </button>
                </div>

                {drafts.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    {drafts.map((d) => (
                      <div
                        key={d.id}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-[#172033] dark:text-white truncate">
                            {d.name}
                          </div>
                          <div className="text-[11px] text-[#64748B]">{d.updatedAt}</div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleLoadDraft(d)}
                            className="font-semibold text-[#2563EB] hover:underline"
                          >
                            Load
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteDraft(d.id)}
                            className="text-red-500 hover:text-red-700"
                            aria-label="Delete draft"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT: LIVE A4 PREVIEW */}
            <div
              className={`lg:col-span-6 space-y-3 ${
                mobileTab === 'editor' ? 'hidden lg:block' : ''
              }`}
            >
              <div className="no-print bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-xl px-4 py-2.5 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#64748B]">
                  Live A4 Preview • Template: <strong className="text-[#172033] dark:text-white">{data.template}</strong>
                </span>
                <div className="flex items-center gap-1.5 text-xs">
                  {[0.75, 0.9, 1].map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZoom(z)}
                      className={`px-2 py-1 rounded font-mono ${
                        zoom === z
                          ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold'
                          : 'text-[#64748B]'
                      }`}
                    >
                      {Math.round(z * 100)}%
                    </button>
                  ))}
                </div>
              </div>

              <CvPreview data={data} zoom={zoom} />
            </div>
          </div>
        </div>
      </div>

      {/* Clear Confirmation Modal */}
      {confirmClearOpen && (
        <div className="no-print fixed inset-0 z-50 bg-slate-950/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl max-w-sm w-full p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#172033] dark:text-white">
              Clear current CV fields?
            </h2>
            <p className="text-sm text-[#64748B] dark:text-slate-400">
              This resets the active CV editor. Previously saved named drafts will stay intact in your browser.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#E5E7EB] text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleClearAll}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold"
              >
                Yes, Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
