import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/headings/Headings';
import { INSIGHTS } from '../data/insights';

const CATEGORIES = ['All', 'Architecture', 'AI & ML', 'UI/UX Design', 'Cloud & DevOps'];

export default function InsightsPage() {
  useDocumentTitle(
    'Insights',
    'Engineering perspectives, architecture guides, and sample draft articles from Kadamba Software.'
  );
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const featured = INSIGHTS.find((a) => a.featured) || INSIGHTS[0];

  const articles = INSIGHTS.filter((a) => {
    const matchesCat = filter === 'All' || a.category === filter;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <PageHero
        eyebrow="Insights & Editorial"
        title="Engineering Perspectives & Draft Guides"
        subtitle="Explore architectural notes and practical guides from our engineering teams. Articles below are clearly labeled sample drafts."
      />

      <section className="fluid-section bg-white">
        <div className="fluid-container">
          {/* Featured Article */}
          {featured && (
            <Link
              to={`/insights/${featured.id}`}
              className="group mb-12 block rounded-xl border border-[#E5E7EB] bg-[#F4F8F1]/60 p-6 shadow-soft transition-all hover:border-[#57952D] sm:p-10"
            >
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="rounded-md bg-[#57952D] px-2.5 py-1 font-semibold text-white">
                  Featured
                </span>
                <span className="rounded-md bg-white px-2.5 py-1 font-mono font-semibold text-[#57952D] border border-[#A6D957]/60">
                  {featured.draftBadge}
                </span>
                <span className="text-[#64748B]">
                  {featured.category} · {featured.readTime}
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#263238] transition-colors group-hover:text-[#57952D] sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#64748B]">
                {featured.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#57952D]">
                Read Article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          )}

          {/* Category Filter + Search */}
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    filter === cat
                      ? 'bg-[#57952D] text-white shadow-greenGlow'
                      : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#57952D]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="min-h-[42px] w-full rounded-lg border border-[#E5E7EB] bg-white pl-10 pr-4 text-sm text-[#263238] placeholder:text-[#64748B] focus:border-[#57952D] focus:outline-none"
              />
            </div>
          </div>

          {/* Article Grid */}
          {articles.length === 0 ? (
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-10 text-center text-sm text-[#64748B]">
              No matching articles found. Try clearing your search filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <Link
                  key={article.id}
                  to={`/insights/${article.id}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#57952D] hover:shadow-elevated"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded-md bg-[#F4F8F1] px-2.5 py-1 font-semibold text-[#57952D]">
                        {article.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#64748B]">
                        {article.draftBadge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#263238] transition-colors group-hover:text-[#57952D]">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E5E7EB] pt-4 text-xs text-[#64748B]">
                    <span>
                      {article.author} · {article.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#57952D]">
                      Read <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
