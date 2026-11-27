import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Share2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SeoHead } from '../components/seo/SeoHead';

interface BlogDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function BlogDetailPage({ slug, onNavigate }: BlogDetailPageProps) {
  const { articles } = usePortfolio();
  const [copiedLink, setCopiedLink] = useState(false);

  const article = articles.find((a) => a.slug === slug || a.id === slug);

  if (!article) {
    return (
      <section className="min-h-[60vh] bg-white dark:bg-slate-950 flex items-center justify-center px-4 py-16">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-[#172033] dark:text-white">
            Article Not Found
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('/blog/')}
            className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
          >
            Back to Blog
          </button>
        </div>
      </section>
    );
  }

  const related = articles
    .filter((a) => a.id !== article.id && a.published)
    .slice(0, 2);

  const shareUrl = `https://amitjoshi.info.np/blog/${article.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <SeoHead
        title={`${article.title} | Amit Joshi`}
        description={article.excerpt}
        path={`/blog/${article.slug}`}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          author: { '@type': 'Person', name: article.authorName || 'Amit Joshi' },
          datePublished: article.publishedDate,
          dateModified: article.updatedDate || article.publishedDate,
          url: shareUrl,
        }}
      />

      <article className="bg-white dark:bg-slate-950 py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <button
            type="button"
            onClick={() => onNavigate('/blog/')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            All Articles
          </button>

          <header className="space-y-4 border-b border-[#E5E7EB] dark:border-slate-800 pb-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#64748B]">
              <span className="font-semibold text-[#2563EB]">{article.category}</span>
              <span>•</span>
              <span className="tabular-nums">{article.readingMinutes} min read</span>
              <span>•</span>
              <span className="tabular-nums">Published {article.publishedDate}</span>
              {article.updatedDate && (
                <>
                  <span>•</span>
                  <span className="tabular-nums">Updated {article.updatedDate}</span>
                </>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-white leading-tight">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="text-xs font-medium text-[#64748B]">
                By <strong className="text-[#172033] dark:text-white">{article.authorName}</strong>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-slate-700 text-xs font-semibold text-[#172033] dark:text-white"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Share2 className="w-3.5 h-3.5" />}
                {copiedLink ? 'Link Copied' : 'Share Link'}
              </button>
            </div>
          </header>

          {article.coverImageUrl && (
            <img
              src={article.coverImageUrl}
              alt={article.title}
              className="w-full max-h-96 object-cover rounded-2xl border border-[#E5E7EB]"
            />
          )}

          <div className="prose prose-slate dark:prose-invert max-w-none text-base leading-relaxed text-[#172033] dark:text-slate-200 whitespace-pre-line">
            {article.content}
          </div>

          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#E5E7EB] dark:border-slate-800">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-xs text-[#64748B]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {related.length > 0 && (
            <section className="pt-8 border-t border-[#E5E7EB] dark:border-slate-800 space-y-4">
              <h2 className="text-lg font-bold text-[#172033] dark:text-white">
                More Articles
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(`/blog/${item.slug}`)}
                    className="text-left p-5 rounded-2xl bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 hover:border-[#2563EB] transition-colors"
                  >
                    <div className="text-xs font-semibold text-[#2563EB]">{item.category}</div>
                    <div className="text-sm font-bold text-[#172033] dark:text-white mt-1">
                      {item.title}
                    </div>
                    <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] mt-3">
                      Read Article
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
