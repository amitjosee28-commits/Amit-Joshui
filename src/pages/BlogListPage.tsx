import React, { useState } from 'react';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SeoHead } from '../components/seo/SeoHead';

interface BlogListPageProps {
  onNavigate: (path: string) => void;
}

export function BlogListPage({ onNavigate }: BlogListPageProps) {
  const { articles } = usePortfolio();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const published = articles.filter((a) => a.published);
  const categories = ['All', ...Array.from(new Set(published.map((a) => a.category)))];

  const filtered = published.filter((a) => {
    if (category !== 'All' && a.category !== category) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <>
      <SeoHead
        title="Blog & Articles | Amit Joshi"
        description="Articles and notes on website development, responsive web design, and student career preparation by Amit Joshi."
        path="/blog/"
      />

      <section className="bg-white dark:bg-slate-950 py-14 md:py-20 min-h-[70vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Writing & Notes
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-white mt-2">
              Blog & Articles
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 mt-2">
              Clear notes on building websites, learning modern tools, and student career readiness.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    category === cat
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-[#64748B] dark:text-slate-300'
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
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles or tags..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-sm"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-12 text-center">
              <BookOpen className="w-8 h-8 text-[#64748B] mx-auto mb-3" />
              <h2 className="text-base font-bold text-[#172033] dark:text-white">
                No articles found
              </h2>
              <p className="text-sm text-[#64748B] mt-1">
                Try clearing the search box or choosing another category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((article) => (
                <article
                  key={article.id}
                  className="bg-white dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-300 transition-colors"
                >
                  <div>
                    {article.coverImageUrl && (
                      <img
                        src={article.coverImageUrl}
                        alt={article.title}
                        className="w-full h-40 object-cover rounded-xl mb-4 border border-[#E5E7EB]"
                      />
                    )}
                    <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
                      <span className="font-semibold text-[#2563EB]">{article.category}</span>
                      <span className="tabular-nums">{article.readingMinutes} min read</span>
                    </div>
                    <h2 className="text-lg font-bold text-[#172033] dark:text-white leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-sm text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                    {article.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {article.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-[#F7F9FC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-[11px] text-[#64748B]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#E5E7EB] dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-[#64748B] tabular-nums">
                      {article.publishedDate}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/blog/${article.slug}`)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline"
                    >
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
