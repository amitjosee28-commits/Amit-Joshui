import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <>
      <SeoHead
        title="Page Not Found | Amit Joshi"
        description="The requested page could not be found on amitjoshi.info.np."
        path="/404"
      />
      <section className="min-h-[70vh] bg-white dark:bg-slate-950 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full text-center space-y-4">
          <div className="text-5xl font-extrabold text-[#2563EB] tabular-nums">404</div>
          <h1 className="text-2xl font-bold text-[#172033] dark:text-white">
            Page Not Found
          </h1>
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            The link may have moved or the URL may contain a typo. You can head back to the homepage or open our career tools.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-semibold hover:bg-blue-700"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/tools/')}
              className="px-5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-slate-700 text-sm font-semibold text-[#172033] dark:text-white"
            >
              Explore Tools
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
