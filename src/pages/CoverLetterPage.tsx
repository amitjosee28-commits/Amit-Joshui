import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  FileText,
  Printer,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  COVER_LETTER_TEMPLATES,
  CoverLetterInputs,
} from '../features/cover-letter/templates';
import { SeoHead } from '../components/seo/SeoHead';

const CL_STORAGE_KEY = 'aj_cover_letter_active_v1';

const DEFAULT_INPUTS: CoverLetterInputs = {
  applicantName: '',
  applicantEmail: '',
  applicantPhone: '',
  applicantLocation: '',
  jobTitle: '',
  companyName: '',
  hiringManager: '',
  background: '',
  keySkills: '',
  motivation: '',
};

export function CoverLetterPage() {
  const [inputs, setInputs] = useState<CoverLetterInputs>(() => {
    try {
      const saved = localStorage.getItem(CL_STORAGE_KEY);
      if (saved) return { ...DEFAULT_INPUTS, ...JSON.parse(saved).inputs };
    } catch {
      // ignore
    }
    return DEFAULT_INPUTS;
  });

  const [mode, setMode] = useState<'templates' | 'ai'>('templates');
  const [selectedTemplateId, setSelectedTemplateId] = useState('student-fresher');
  const [previewStyle, setPreviewStyle] = useState<'modern' | 'classic' | 'minimal'>('modern');
  const [tone, setTone] = useState<'student-friendly' | 'formal' | 'concise'>('student-friendly');
  const [letterText, setLetterText] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(CL_STORAGE_KEY);
      if (saved && JSON.parse(saved).letterText) {
        return JSON.parse(saved).letterText;
      }
    } catch {
      // ignore
    }
    return COVER_LETTER_TEMPLATES[0].build(DEFAULT_INPUTS);
  });

  const [generating, setGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CL_STORAGE_KEY, JSON.stringify({ inputs, letterText }));
    } catch {
      // ignore
    }
  }, [inputs, letterText]);

  const applyTemplate = (templateId: string, nextInputs = inputs) => {
    setSelectedTemplateId(templateId);
    const tpl =
      COVER_LETTER_TEMPLATES.find((t) => t.id === templateId) || COVER_LETTER_TEMPLATES[0];
    setLetterText(tpl.build(nextInputs));
    setAiError(null);
  };

  const handleInputChange = (field: keyof CoverLetterInputs, value: string) => {
    const next = { ...inputs, [field]: value };
    setInputs(next);
    if (mode === 'templates') {
      applyTemplate(selectedTemplateId, next);
    }
  };

  const handleAiGenerate = async () => {
    setAiError(null);
    if (!inputs.applicantName.trim() || !inputs.jobTitle.trim()) {
      setAiError('Please enter at least your name and target job/internship title.');
      return;
    }

    setGenerating(true);
    try {
      const res = await fetch('/api/cover-letter/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...inputs, tone }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAiError(
          payload.message ||
            'AI writing assistance is unavailable right now. You can switch to Ready-Made Templates anytime.'
        );
        return;
      }
      if (payload.draft) {
        setLetterText(payload.draft);
      }
    } catch {
      setAiError(
        'Could not reach the writing service (for example on a static preview). All 5 Ready-Made Templates remain available.'
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(letterText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <SeoHead
        title="Cover Letter Generator | Amit Joshi Career Tools"
        description="Write a clean, truthful cover letter using 5 ready-made templates or optional AI-assisted drafting, with live editing and PDF export."
        path="/tools/cover-letter/"
      />

      <div className="bg-[#F7F9FC] dark:bg-slate-950 min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          {/* Header */}
          <div className="no-print bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Career Toolkit
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-white mt-1">
                Cover Letter Generator
              </h1>
              <p className="text-xs sm:text-sm text-[#16A34A] font-medium flex items-center gap-1.5 mt-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                Drafts stay saved locally in your browser. Ready-Made Templates work 100% offline.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5E7EB] dark:border-slate-700 text-xs sm:text-sm font-semibold text-[#172033] dark:text-white"
              >
                {copied ? <Check className="w-4 h-4 text-[#16A34A]" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy Text'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold"
              >
                <Printer className="w-4 h-4" />
                Print / Save PDF
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT CONTROLS */}
            <div className="no-print lg:col-span-6 space-y-5">
              {/* Mode Switcher */}
              <div className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setMode('templates')}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                    mode === 'templates'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#64748B] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-slate-800'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Mode A: Ready-Made Templates
                </button>
                <button
                  type="button"
                  onClick={() => setMode('ai')}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                    mode === 'ai'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#64748B] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-slate-800'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  Mode B: AI-Assisted Writing
                </button>
              </div>

              {/* Template Picker */}
              {mode === 'templates' && (
                <div className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-5 space-y-3">
                  <h2 className="text-sm font-bold text-[#172033] dark:text-white">
                    Choose Template
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {COVER_LETTER_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => applyTemplate(tpl.id)}
                        className={`p-3 rounded-xl border text-left transition-colors ${
                          selectedTemplateId === tpl.id
                            ? 'bg-[#EFF6FF] border-[#2563EB]'
                            : 'bg-[#F7F9FC] dark:bg-slate-950 border-[#E5E7EB] dark:border-slate-800'
                        }`}
                      >
                        <div className="text-xs font-bold text-[#172033] dark:text-white">
                          {tpl.name}
                        </div>
                        <div className="text-[11px] text-[#64748B] dark:text-slate-400">
                          {tpl.audience}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Details Form */}
              <div className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-5 space-y-4">
                <h2 className="text-sm font-bold text-[#172033] dark:text-white">
                  Your Details & Role Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Your Full Name *"
                    value={inputs.applicantName}
                    onChange={(e) => handleInputChange('applicantName', e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Target Job / Internship Title *"
                    value={inputs.jobTitle}
                    onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Company / Organization Name"
                    value={inputs.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Hiring Manager (optional)"
                    value={inputs.hiringManager}
                    onChange={(e) => handleInputChange('hiringManager', e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={inputs.applicantEmail}
                    onChange={(e) => handleInputChange('applicantEmail', e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Your Phone"
                    value={inputs.applicantPhone}
                    onChange={(e) => handleInputChange('applicantPhone', e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                  />
                </div>

                <textarea
                  rows={2}
                  placeholder="Your honest education or background summary (never invent credentials)"
                  value={inputs.background}
                  onChange={(e) => handleInputChange('background', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                />
                <input
                  type="text"
                  placeholder="Key Skills (e.g. HTML, CSS, JavaScript, Graphic Design)"
                  value={inputs.keySkills}
                  onChange={(e) => handleInputChange('keySkills', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Why this role or company interests you (optional)"
                  value={inputs.motivation}
                  onChange={(e) => handleInputChange('motivation', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                />

                {mode === 'ai' && (
                  <div className="pt-2 space-y-3 border-t border-[#E5E7EB] dark:border-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold text-[#64748B]">Tone:</span>
                        {(['student-friendly', 'formal', 'concise'] as const).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTone(t)}
                            className={`px-2.5 py-1 rounded-lg font-semibold ${
                              tone === t
                                ? 'bg-[#EFF6FF] text-[#2563EB]'
                                : 'bg-[#F7F9FC] dark:bg-slate-800 text-[#64748B]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        disabled={generating}
                        onClick={handleAiGenerate}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold"
                      >
                        <Sparkles className="w-4 h-4" />
                        {generating ? 'Drafting...' : 'Generate Draft'}
                      </button>
                    </div>

                    <p className="text-[11px] text-[#64748B]">
                      Review note: AI drafts only use details you enter and insert [Bracket Placeholders] for missing info. Always verify your letter before sending.
                    </p>

                    {aiError && (
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{aiError}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Direct Body Editor */}
              <div className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-5 space-y-2">
                <label className="block text-sm font-bold text-[#172033] dark:text-white">
                  Edit Letter Text Directly
                </label>
                <textarea
                  rows={12}
                  value={letterText}
                  onChange={(e) => setLetterText(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm leading-relaxed text-[#172033] dark:text-white"
                />
              </div>
            </div>

            {/* RIGHT: LIVE PREVIEW & PRINT SHEET */}
            <div className="lg:col-span-6 space-y-3">
              <div className="no-print bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-xl px-4 py-2.5 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#64748B]">Document Style</span>
                <div className="flex gap-1.5 text-xs">
                  {(['modern', 'classic', 'minimal'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setPreviewStyle(st)}
                      className={`px-2.5 py-1 rounded font-semibold capitalize ${
                        previewStyle === st
                          ? 'bg-[#EFF6FF] text-[#2563EB]'
                          : 'text-[#64748B]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div
                id="print-document-sheet"
                className={`bg-white text-[#172033] border border-[#E5E7EB] rounded-xl shadow-sm p-8 sm:p-12 min-h-[760px] ${
                  previewStyle === 'classic' ? 'font-serif' : 'font-sans'
                }`}
              >
                <header
                  className={`pb-4 mb-6 ${
                    previewStyle === 'modern'
                      ? 'border-b-2 border-[#2563EB]'
                      : previewStyle === 'classic'
                        ? 'border-b border-slate-800 text-center'
                        : 'border-b border-slate-200'
                  }`}
                >
                  <div className="text-xl font-extrabold text-[#172033]">
                    {inputs.applicantName.trim() || 'Your Name'}
                  </div>
                  <div
                    className={`flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600 mt-1 ${
                      previewStyle === 'classic' ? 'justify-center' : ''
                    }`}
                  >
                    {[
                      inputs.applicantEmail,
                      inputs.applicantPhone,
                      inputs.applicantLocation,
                    ]
                      .filter((x) => x.trim())
                      .map((x, idx) => (
                        <span key={idx}>
                          {idx > 0 ? '• ' : ''}
                          {x}
                        </span>
                      ))}
                  </div>
                </header>

                <div className="text-[13px] leading-relaxed text-slate-800 whitespace-pre-line">
                  {letterText}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
