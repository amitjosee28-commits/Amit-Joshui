import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  AlignLeft,
  ArrowRight,
  CaseSensitive,
  Check,
  Copy,
  Download,
  FileImage,
  Hash,
  KeyRound,
  Minimize2,
  QrCode,
  ShieldCheck,
  Type,
} from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';

interface ToolsHubPageProps {
  onNavigate: (path: string) => void;
}

type ToolId =
  | 'word-counter'
  | 'char-counter'
  | 'upper-lower'
  | 'qr-generator'
  | 'image-resizer'
  | 'image-compressor'
  | 'case-converter'
  | 'password-generator';

const TOOLS_LIST: Array<{ id: ToolId; name: string; desc: string; icon: React.ReactNode }> = [
  { id: 'word-counter', name: 'Word Counter', desc: 'Count words, sentences & reading time', icon: <AlignLeft className="w-4 h-4" /> },
  { id: 'char-counter', name: 'Character Counter', desc: 'Track characters with & without spaces', icon: <Hash className="w-4 h-4" /> },
  { id: 'upper-lower', name: 'Uppercase / Lowercase', desc: 'Flip text between UPPER and lower case', icon: <Type className="w-4 h-4" /> },
  { id: 'case-converter', name: 'Text Case Converter', desc: 'Title, Sentence, camel, snake & kebab case', icon: <CaseSensitive className="w-4 h-4" /> },
  { id: 'qr-generator', name: 'QR Code Generator', desc: 'Generate downloadable QR codes locally', icon: <QrCode className="w-4 h-4" /> },
  { id: 'image-resizer', name: 'Image Resizer', desc: 'Resize images cleanly via browser Canvas', icon: <FileImage className="w-4 h-4" /> },
  { id: 'image-compressor', name: 'Image Compressor', desc: 'Compress photos & inspect file savings', icon: <Minimize2 className="w-4 h-4" /> },
  { id: 'password-generator', name: 'Password Generator', desc: 'Create random passwords with Web Crypto', icon: <KeyRound className="w-4 h-4" /> },
];

export function ToolsHubPage({ onNavigate }: ToolsHubPageProps) {
  const [activeTool, setActiveTool] = useState<ToolId>('word-counter');
  const [textInput, setTextInput] = useState('');
  const [charLimit, setCharLimit] = useState(280);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // QR Code state
  const [qrInput, setQrInput] = useState('https://amitjoshi.info.np');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [qrError, setQrError] = useState<string | null>(null);

  // Image Resizer state
  const [resizeSrc, setResizeSrc] = useState<string | null>(null);
  const [origDims, setOrigDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [targetW, setTargetW] = useState(800);
  const [targetH, setTargetH] = useState(600);
  const [lockRatio, setLockRatio] = useState(true);
  const [resizedUrl, setResizedUrl] = useState<string | null>(null);

  // Image Compressor state
  const [compFile, setCompFile] = useState<{ name: string; size: number; src: string } | null>(null);
  const [compQuality, setCompQuality] = useState(0.75);
  const [compFormat, setCompFormat] = useState<'image/jpeg' | 'image/webp'>('image/jpeg');
  const [compResult, setCompResult] = useState<{ url: string; size: number } | null>(null);

  // Password Generator state
  const [pwLen, setPwLen] = useState(16);
  const [pwUpper, setPwUpper] = useState(true);
  const [pwLower, setPwLower] = useState(true);
  const [pwNums, setPwNums] = useState(true);
  const [pwSymbols, setPwSymbols] = useState(true);
  const [generatedPw, setGeneratedPw] = useState('');

  useEffect(() => {
    if (activeTool !== 'qr-generator') return;
    if (!qrInput.trim()) {
      setQrDataUrl('');
      setQrError('Enter text or a URL to generate a QR code.');
      return;
    }
    setQrError(null);
    QRCode.toDataURL(qrInput.trim(), { width: 320, margin: 2 })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrError('Input is too long for a standard QR code.'));
  }, [qrInput, activeTool]);

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  // Text metrics
  const words = textInput.trim() ? textInput.trim().split(/\s+/).length : 0;
  const sentences = textInput.trim() ? textInput.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
  const charsWithSpaces = textInput.length;
  const charsNoSpaces = textInput.replace(/\s/g, '').length;
  const readingMin = Math.max(1, Math.ceil(words / 200));

  const toTitleCase = (str: string) =>
    str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  const toSentenceCase = (str: string) =>
    str
      .toLowerCase()
      .replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
  const toCamelCase = (str: string) =>
    str
      .trim()
      .toLowerCase()
      .replace(/[^a-zA-Z0-9]+(.)/g, (_m, chr: string) => chr.toUpperCase());
  const toSnakeCase = (str: string) =>
    str
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
  const toKebabCase = (str: string) =>
    str
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

  // Image Resizer handler
  const handleResizeFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const src = String(reader.result);
      const img = new Image();
      img.onload = () => {
        setResizeSrc(src);
        setOrigDims({ w: img.width, h: img.height });
        setTargetW(img.width);
        setTargetH(img.height);
        setResizedUrl(null);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const runResize = () => {
    if (!resizeSrc || targetW < 1 || targetH < 1) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = Math.min(4096, targetW);
      canvas.height = Math.min(4096, targetH);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      setResizedUrl(canvas.toDataURL('image/png'));
    };
    img.src = resizeSrc;
  };

  // Image Compressor handler
  const handleCompressFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCompFile({ name: file.name, size: file.size, src: String(reader.result) });
      setCompResult(null);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (!compFile) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          setCompResult({ url, size: blob.size });
        },
        compFormat,
        compQuality
      );
    };
    img.src = compFile.src;
  }, [compFile, compQuality, compFormat]);

  // Password Generator
  const generatePassword = () => {
    let charset = '';
    if (pwUpper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (pwLower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (pwNums) charset += '0123456789';
    if (pwSymbols) charset += '!@#$%^&*()-_=+[]{}';
    if (!charset) {
      setGeneratedPw('Select at least one character group.');
      return;
    }
    const arr = new Uint32Array(pwLen);
    window.crypto.getRandomValues(arr);
    let out = '';
    for (let i = 0; i < pwLen; i++) {
      out += charset[arr[i] % charset.length];
    }
    setGeneratedPw(out);
  };

  useEffect(() => {
    if (activeTool === 'password-generator' && !generatedPw) {
      generatePassword();
    }
  }, [activeTool]);

  return (
    <>
      <SeoHead
        title="Free Online Tools | Amit Joshi"
        description="8 browser-local utilities: Word Counter, Character Counter, Uppercase/Lowercase Converter, Text Case Converter, QR Code Generator, Image Resizer, Image Compressor, and Password Generator."
        path="/tools/"
      />

      <section className="bg-[#F7F9FC] dark:bg-slate-950 min-h-screen py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                8 Free Browser Utilities
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-white mt-1">
                Free Online Tools
              </h1>
              <p className="text-xs sm:text-sm text-[#16A34A] font-medium flex items-center gap-1.5 mt-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                Everything runs locally in your browser — text and images are never uploaded.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('/tools/cv-builder/')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs sm:text-sm font-semibold"
              >
                CV Builder
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/tools/cover-letter/')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-slate-700 text-xs sm:text-sm font-semibold"
              >
                Cover Letter Tool
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Tool Sidebar */}
            <aside className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {TOOLS_LIST.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setActiveTool(tool.id)}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-colors ${
                    activeTool === tool.id
                      ? 'bg-[#EFF6FF] dark:bg-blue-950/40 border-[#2563EB]'
                      : 'bg-white dark:bg-slate-900 border-[#E5E7EB] dark:border-slate-800 hover:border-blue-300'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      activeTool === tool.id
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#F7F9FC] dark:bg-slate-800 text-[#2563EB]'
                    }`}
                  >
                    {tool.icon}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#172033] dark:text-white">
                      {tool.name}
                    </div>
                    <div className="text-xs text-[#64748B] dark:text-slate-400">
                      {tool.desc}
                    </div>
                  </div>
                </button>
              ))}
            </aside>

            {/* Active Tool Panel */}
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
              {/* 1. WORD COUNTER */}
              {activeTool === 'word-counter' && (
                <>
                  <div>
                    <h2 className="text-xl font-bold text-[#172033] dark:text-white">Word Counter</h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      Paste or type your essay, cover letter, or blog draft to check length and reading time.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: 'Words', val: words },
                      { label: 'Characters', val: charsWithSpaces },
                      { label: 'Sentences', val: sentences },
                      { label: 'Read Time', val: `${words ? readingMin : 0} min` },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="p-3.5 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800"
                      >
                        <div className="text-xs text-[#64748B]">{stat.label}</div>
                        <div className="text-xl font-bold text-[#172033] dark:text-white tabular-nums mt-0.5">
                          {stat.val}
                        </div>
                      </div>
                    ))}
                  </div>
                  <textarea
                    rows={8}
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="Type or paste text here..."
                    className="w-full p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                  />
                </>
              )}

              {/* 2. CHARACTER COUNTER */}
              {activeTool === 'char-counter' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-xl font-bold text-[#172033] dark:text-white">
                        Character Counter
                      </h2>
                      <p className="text-xs text-[#64748B] mt-1">
                        Measure character limits for meta descriptions, bios, and forms.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-[#64748B]">Target Limit:</span>
                      <input
                        type="number"
                        min={10}
                        max={10000}
                        value={charLimit}
                        onChange={(e) => setCharLimit(Math.max(1, Number(e.target.value)))}
                        className="w-20 px-2.5 py-1 rounded-lg bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 tabular-nums"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800">
                      <div className="text-xs text-[#64748B]">With Spaces</div>
                      <div className="text-xl font-bold tabular-nums">{charsWithSpaces}</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800">
                      <div className="text-xs text-[#64748B]">Without Spaces</div>
                      <div className="text-xl font-bold tabular-nums">{charsNoSpaces}</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800">
                      <div className="text-xs text-[#64748B]">Remaining</div>
                      <div
                        className={`text-xl font-bold tabular-nums ${
                          charLimit - charsWithSpaces < 0 ? 'text-red-600' : 'text-[#16A34A]'
                        }`}
                      >
                        {charLimit - charsWithSpaces}
                      </div>
                    </div>
                  </div>
                  <textarea
                    rows={7}
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="Type or paste text to count characters..."
                    className="w-full p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                  />
                </>
              )}

              {/* 3. UPPERCASE / LOWERCASE CONVERTER */}
              {activeTool === 'upper-lower' && (
                <>
                  <div>
                    <h2 className="text-xl font-bold text-[#172033] dark:text-white">
                      Uppercase / Lowercase Converter
                    </h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      Instantly convert pasted text to uppercase or lowercase and copy the result.
                    </p>
                  </div>
                  <textarea
                    rows={6}
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="Enter text to convert..."
                    className="w-full p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                  />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setTextInput(textInput.toUpperCase())}
                      className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold"
                    >
                      CONVERT TO UPPERCASE
                    </button>
                    <button
                      type="button"
                      onClick={() => setTextInput(textInput.toLowerCase())}
                      className="px-4 py-2 rounded-xl bg-[#172033] text-white text-xs font-semibold"
                    >
                      convert to lowercase
                    </button>
                    <button
                      type="button"
                      onClick={() => copyText('ul', textInput)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-slate-700 text-xs font-semibold"
                    >
                      {copiedId === 'ul' ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                      Copy Result
                    </button>
                  </div>
                </>
              )}

              {/* 4. TEXT CASE CONVERTER */}
              {activeTool === 'case-converter' && (
                <>
                  <div>
                    <h2 className="text-xl font-bold text-[#172033] dark:text-white">
                      Text Case Converter
                    </h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      Switch headings, slugs, and variable names across Title, Sentence, camelCase, snake_case, and kebab-case.
                    </p>
                  </div>
                  <textarea
                    rows={5}
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="Enter heading or phrase..."
                    className="w-full p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                  />
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Title Case', fn: () => setTextInput(toTitleCase(textInput)) },
                      { label: 'Sentence case', fn: () => setTextInput(toSentenceCase(textInput)) },
                      { label: 'camelCase', fn: () => setTextInput(toCamelCase(textInput)) },
                      { label: 'snake_case', fn: () => setTextInput(toSnakeCase(textInput)) },
                      { label: 'kebab-case', fn: () => setTextInput(toKebabCase(textInput)) },
                    ].map((btn) => (
                      <button
                        key={btn.label}
                        type="button"
                        onClick={btn.fn}
                        className="px-3.5 py-2 rounded-xl bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold hover:bg-blue-100"
                      >
                        {btn.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => copyText('case', textInput)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5E7EB] text-xs font-semibold"
                    >
                      {copiedId === 'case' ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                      Copy
                    </button>
                  </div>
                </>
              )}

              {/* 5. QR CODE GENERATOR */}
              {activeTool === 'qr-generator' && (
                <>
                  <div>
                    <h2 className="text-xl font-bold text-[#172033] dark:text-white">
                      QR Code Generator
                    </h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      Generate a crisp QR code for your portfolio URL, CV link, or contact info and download it as PNG.
                    </p>
                  </div>
                  <input
                    type="text"
                    value={qrInput}
                    onChange={(e) => setQrInput(e.target.value)}
                    placeholder="https://amitjoshi.info.np"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-sm"
                  />
                  {qrError && <p className="text-xs text-red-600">{qrError}</p>}
                  {qrDataUrl && (
                    <div className="flex flex-col sm:flex-row items-center gap-6 p-5 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800">
                      <img
                        src={qrDataUrl}
                        alt="Generated QR code"
                        className="w-44 h-44 rounded-lg bg-white p-2 border border-[#E5E7EB]"
                      />
                      <div className="space-y-3">
                        <p className="text-xs text-[#64748B]">
                          Ready to print on CVs, portfolios, or handouts.
                        </p>
                        <a
                          href={qrDataUrl}
                          download="qr-code.png"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs sm:text-sm font-semibold"
                        >
                          <Download className="w-4 h-4" />
                          Download PNG
                        </a>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* 6. IMAGE RESIZER */}
              {activeTool === 'image-resizer' && (
                <>
                  <div>
                    <h2 className="text-xl font-bold text-[#172033] dark:text-white">
                      Image Resizer
                    </h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      Resize PNG, JPEG, or WebP images right in your browser without uploading files.
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleResizeFile}
                    className="block w-full text-xs file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-[#EFF6FF] file:text-[#2563EB] file:font-semibold"
                  />
                  {resizeSrc && (
                    <div className="space-y-4">
                      <div className="text-xs text-[#64748B] tabular-nums">
                        Original dimensions: {origDims.w} × {origDims.h} px
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 items-end">
                        <div>
                          <label className="block text-xs font-semibold mb-1">Width (px)</label>
                          <input
                            type="number"
                            min={16}
                            max={4096}
                            value={targetW}
                            onChange={(e) => {
                              const w = Math.max(1, Number(e.target.value));
                              setTargetW(w);
                              if (lockRatio && origDims.w > 0) {
                                setTargetH(Math.round((w / origDims.w) * origDims.h));
                              }
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm tabular-nums"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">Height (px)</label>
                          <input
                            type="number"
                            min={16}
                            max={4096}
                            value={targetH}
                            onChange={(e) => {
                              const h = Math.max(1, Number(e.target.value));
                              setTargetH(h);
                              if (lockRatio && origDims.h > 0) {
                                setTargetW(Math.round((h / origDims.h) * origDims.w));
                              }
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm tabular-nums"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={runResize}
                          className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
                        >
                          Resize Image
                        </button>
                      </div>
                      <label className="inline-flex items-center gap-2 text-xs text-[#64748B]">
                        <input
                          type="checkbox"
                          checked={lockRatio}
                          onChange={(e) => setLockRatio(e.target.checked)}
                        />
                        Keep aspect ratio locked
                      </label>
                      {resizedUrl && (
                        <div className="pt-2 space-y-3">
                          <img
                            src={resizedUrl}
                            alt="Resized output"
                            className="max-h-56 rounded-xl border border-[#E5E7EB]"
                          />
                          <a
                            href={resizedUrl}
                            download={`resized-${targetW}x${targetH}.png`}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#16A34A] text-white text-xs font-semibold"
                          >
                            <Download className="w-4 h-4" />
                            Download Resized PNG
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              {/* 7. IMAGE COMPRESSOR */}
              {activeTool === 'image-compressor' && (
                <>
                  <div>
                    <h2 className="text-xl font-bold text-[#172033] dark:text-white">
                      Image Compressor
                    </h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      Reduce image file size cleanly for websites and online applications.
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCompressFile}
                    className="block w-full text-xs file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-[#EFF6FF] file:text-[#2563EB] file:font-semibold"
                  />
                  {compFile && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold mb-1">
                            Quality: {Math.round(compQuality * 100)}%
                          </label>
                          <input
                            type="range"
                            min={0.2}
                            max={0.95}
                            step={0.05}
                            value={compQuality}
                            onChange={(e) => setCompQuality(Number(e.target.value))}
                            className="w-full"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">Output Format</label>
                          <select
                            value={compFormat}
                            onChange={(e) =>
                              setCompFormat(e.target.value as 'image/jpeg' | 'image/webp')
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] text-sm"
                          >
                            <option value="image/jpeg">JPEG (.jpg)</option>
                            <option value="image/webp">WebP (.webp)</option>
                          </select>
                        </div>
                      </div>
                      {compResult && (
                        <div className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
                          <div className="text-xs space-y-1 tabular-nums">
                            <div>
                              Original: <strong>{(compFile.size / 1024).toFixed(1)} KB</strong>
                            </div>
                            <div className="text-[#16A34A]">
                              Compressed: <strong>{(compResult.size / 1024).toFixed(1)} KB</strong>
                            </div>
                          </div>
                          <a
                            href={compResult.url}
                            download={`compressed.${compFormat === 'image/webp' ? 'webp' : 'jpg'}`}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold"
                          >
                            <Download className="w-4 h-4" />
                            Download Compressed
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              {/* 8. PASSWORD GENERATOR */}
              {activeTool === 'password-generator' && (
                <>
                  <div>
                    <h2 className="text-xl font-bold text-[#172033] dark:text-white">
                      Simple Password Generator
                    </h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      Generates strong random passwords locally using the browser&apos;s cryptographic random generator.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F7F9FC] dark:bg-slate-950 border border-[#E5E7EB] flex items-center justify-between gap-3">
                    <code className="font-mono text-sm sm:text-base font-semibold break-all text-[#172033] dark:text-white">
                      {generatedPw}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyText('pw', generatedPw)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#E5E7EB] text-xs font-semibold shrink-0"
                    >
                      {copiedId === 'pw' ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                      Copy
                    </button>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold">Length: {pwLen} characters</label>
                      <input
                        type="range"
                        min={8}
                        max={40}
                        value={pwLen}
                        onChange={(e) => setPwLen(Number(e.target.value))}
                        className="w-full mt-1"
                      />
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs">
                      {[
                        { label: 'Uppercase (A-Z)', val: pwUpper, set: setPwUpper },
                        { label: 'Lowercase (a-z)', val: pwLower, set: setPwLower },
                        { label: 'Numbers (0-9)', val: pwNums, set: setPwNums },
                        { label: 'Symbols (!@#)', val: pwSymbols, set: setPwSymbols },
                      ].map((opt) => (
                        <label key={opt.label} className="inline-flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={opt.val}
                            onChange={(e) => opt.set(e.target.checked)}
                          />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={generatePassword}
                      className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs sm:text-sm font-semibold"
                    >
                      Generate New Password
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
