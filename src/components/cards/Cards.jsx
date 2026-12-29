import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function SurfaceCard({ children, className = '', hover = true }) {
  return (
    <div
      className={`rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-soft ${
        hover
          ? 'transition-all duration-300 hover:-translate-y-0.5 hover:border-[#79B83B] hover:shadow-elevated'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function ServiceCard({ icon: Icon, title, shortDesc, tech = [], to = '/services' }) {
  return (
    <Link
      to={to}
      className="group flex h-full flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#57952D] hover:shadow-elevated sm:p-7"
    >
      <div>
        <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#A6D957]/40 bg-[#F4F8F1] text-[#57952D] transition-colors duration-300 group-hover:bg-[#57952D] group-hover:text-white">
          {Icon && <Icon className="h-5 w-5" />}
        </div>
        <h3 className="font-display text-xl font-bold text-[#263238] transition-colors group-hover:text-[#57952D]">
          {title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">{shortDesc}</p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#E5E7EB] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {tech.slice(0, 2).map((item) => (
            <span
              key={item}
              className="rounded-md bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#64748B]"
            >
              {item}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#57952D]">
          Explore <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function CaseStudyCard({ project, onSelect }) {
  return (
    <div
      onClick={() => onSelect && onSelect(project)}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={(e) => {
        if (onSelect && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#57952D] hover:shadow-elevated"
    >
      <div>
        {/* Crisp solid charcoal header with lime accent — no excessive gradient */}
        <div className="border-b border-[#E5E7EB] bg-[#263238] p-6 text-white">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-block rounded-md bg-[#57952D] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              {project.industry}
            </span>
            <span className="h-2 w-2 rounded-full bg-[#A6D957]" />
          </div>
          <p className="mt-4 font-display text-2xl font-bold leading-snug text-white">
            {project.metric}
          </p>
          <p className="mt-1 text-xs text-slate-300">{project.client}</p>
        </div>

        <div className="p-6">
          <h3 className="font-display text-xl font-bold text-[#263238] transition-colors group-hover:text-[#57952D]">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">{project.summary}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#E5E7EB] px-6 py-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-md bg-[#F4F8F1] px-2 py-0.5 font-mono text-[11px] font-medium text-[#57952D]"
            >
              {t}
            </span>
          ))}
        </div>
        <ArrowUpRight className="h-4 w-4 text-[#64748B] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#57952D]" />
      </div>
    </div>
  );
}

export function InsightCard({ article, onSelect }) {
  return (
    <article
      onClick={() => onSelect && onSelect(article)}
      className="group flex h-full cursor-pointer flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#57952D] hover:shadow-elevated"
    >
      <div>
        <div className="flex items-center justify-between text-xs text-[#64748B]">
          <span className="rounded-md bg-[#F4F8F1] px-2.5 py-1 font-semibold text-[#57952D]">
            {article.category}
          </span>
          <span>{article.readTime}</span>
        </div>
        <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#263238] transition-colors group-hover:text-[#57952D]">
          {article.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#64748B]">{article.excerpt}</p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#E5E7EB] pt-4 text-xs text-[#64748B]">
        <span>
          {article.author} · {article.date}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#57952D]">
          Read <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </article>
  );
}
