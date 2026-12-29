import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FadeIn } from '../components/animations/MotionPrimitives';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';

const CATEGORIES = ['All', 'Enterprise Software', 'Healthcare', 'AI & SaaS', 'Retail & E-commerce'];

export default function PortfolioPage() {
  useDocumentTitle(
    'Portfolio',
    'Demonstration projects and reference software architectures by Kadamba Software Private Limited.'
  );
  const [filter, setFilter] = useState('All');

  const projects =
    filter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      {/* Clean Typographic Header */}
      <section className="border-b border-[#E5E7EB] bg-white pt-[clamp(6.5rem,12vw,9.5rem)] pb-[clamp(2.5rem,5vw,4rem)]">
        <div className="fluid-container">
          <FadeIn className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#57952D] sm:text-sm">
              Portfolio & Demonstration Gallery
            </p>
            <h1 className="fluid-h1 mt-3 font-display font-extrabold tracking-tight text-[#263238]">
              Reference Architectures &{' '}
              <span className="text-[#57952D]">Demonstration Projects</span>
            </h1>
            <p className="fluid-lead mt-4 text-[#64748B]">
              Explore our demonstration concepts illustrating Kadamba’s UI/UX, engineering, and
              security standards. Real client case studies will be added as engagements are
              published.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="fluid-section bg-white">
        <div className="fluid-container">
          <div className="mb-10 flex flex-wrap gap-2">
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

          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/portfolio/${project.id}`}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#57952D] hover:shadow-elevated"
              >
                <div>
                  <div className="flex h-44 items-center justify-between border-b border-[#E5E7EB] bg-[#263238] p-6 text-white">
                    <div>
                      <span className="inline-block rounded-md bg-[#A6D957] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#263238]">
                        {project.badge}
                      </span>
                      <p className="mt-3 font-mono text-xs text-slate-300">
                        {project.category}
                      </p>
                    </div>
                    <svg
                      viewBox="0 0 96 72"
                      className="h-20 w-24 shrink-0 opacity-85"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect x="4" y="6" width="88" height="60" rx="6" stroke="#A6D957" strokeWidth="1.5" />
                      <line x1="4" y1="20" x2="92" y2="20" stroke="#A6D957" strokeOpacity="0.4" strokeWidth="1.5" />
                      <rect x="14" y="28" width="28" height="28" rx="4" fill="#57952D" fillOpacity="0.7" />
                      <line x1="50" y1="34" x2="80" y2="34" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" />
                      <line x1="50" y1="44" x2="72" y2="44" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>

                  <div className="p-6">
                    <h2 className="font-display text-xl font-bold text-[#263238] transition-colors group-hover:text-[#57952D]">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#E5E7EB] px-6 py-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-[#F4F8F1] px-2 py-0.5 font-mono text-[11px] font-medium text-[#57952D]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#57952D]">
                    Details <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
