import React, { useState } from 'react';
import { Camera, ExternalLink, Mail, MapPin, Send } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { submitContactInquiry } from '../services/firebase/portfolioService';
import { SeoHead } from '../components/seo/SeoHead';

export function ContactPage() {
  const { settings } = usePortfolio();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (honeypot.trim().length > 0) {
      setStatus({ type: 'ok', text: 'Thank you! Your inquiry has been received.' });
      return;
    }

    const lastSent = Number(sessionStorage.getItem('aj_last_contact_ts') || '0');
    if (Date.now() - lastSent < 30000) {
      setStatus({
        type: 'err',
        text: 'Please wait 30 seconds before sending another message.',
      });
      return;
    }

    if (
      name.trim().length < 2 ||
      !email.includes('@') ||
      subject.trim().length < 2 ||
      message.trim().length < 10
    ) {
      setStatus({
        type: 'err',
        text: 'Please provide your name, a valid email address, a subject, and at least 10 characters in your message.',
      });
      return;
    }

    setSubmitting(true);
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
      setStatus({
        type: 'ok',
        text: 'Message sent! Thank you for reaching out — I will reply as soon as possible.',
      });
    } catch {
      setStatus({
        type: 'err',
        text: 'Could not send your message right now. Please try emailing directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title={`Contact | ${settings.ownerName || 'Amit Joshi'}`}
        description="Get in touch with Amit Joshi for website development projects, creative collaborations, or questions about the career tools."
        path="/contact/"
      />

      <section className="bg-white dark:bg-slate-950 py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Contact
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-white mt-2">
              Have a Project or Opportunity?
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 mt-2 leading-relaxed">
              Send a message below for web projects, internship inquiries, or suggestions about the career tools.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 space-y-4">
                <h2 className="text-base font-bold text-[#172033] dark:text-white">
                  Direct Channels
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <a
                      href={`mailto:${settings.contactEmail || 'contact@amitjoshi.info.np'}`}
                      className="text-[#172033] dark:text-slate-200 hover:text-[#2563EB] break-all"
                    >
                      {settings.contactEmail || 'contact@amitjoshi.info.np'}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-[#64748B] dark:text-slate-400">
                    <MapPin className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span>{settings.location || 'Nepal'}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Camera className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <a
                      href={settings.photoStudioUrl || 'https://pic.amitjoshi.info.np'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2563EB] hover:underline inline-flex items-center gap-1 font-medium"
                    >
                      pic.amitjoshi.info.np
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E5E7EB] dark:border-slate-800 flex flex-wrap gap-2">
                  {[
                    { label: 'LinkedIn', url: settings.linkedinUrl },
                    { label: 'GitHub', url: settings.githubUrl },
                    { label: 'Facebook', url: settings.facebookUrl },
                    { label: 'Instagram', url: settings.instagramUrl },
                  ]
                    .filter((s) => Boolean(s.url))
                    .map((social) => (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-700 text-xs font-semibold text-[#172033] dark:text-slate-200 hover:border-[#2563EB]"
                      >
                        {social.label}
                      </a>
                    ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4"
              >
                <input
                  type="text"
                  name="company_website"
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
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
                      Email *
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
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={200}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What is this regarding?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    maxLength={4000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here (minimum 10 characters)..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                {status && (
                  <div
                    className={`p-3 rounded-xl text-sm border ${
                      status.type === 'ok'
                        ? 'bg-emerald-50 border-emerald-200 text-[#16A34A]'
                        : 'bg-red-50 border-red-200 text-red-700'
                    }`}
                  >
                    {status.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
