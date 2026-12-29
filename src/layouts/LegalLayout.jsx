import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from '../components/animations/MotionPrimitives';

export default function LegalLayout({ eyebrow, title, lastUpdated, notice, sections }) {
  return (
    <>
      {/* Clean Typographic Header */}
      <section className="border-b border-[#E5E7EB] bg-white pt-[clamp(6.5rem,12vw,9.5rem)] pb-[clamp(2.5rem,5vw,4rem)]">
        <div className="fluid-container">
          <FadeIn className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#57952D] sm:text-sm">
              {eyebrow}
            </p>
            <h1 className="fluid-h1 mt-3 font-display font-extrabold tracking-tight text-[#263238]">
              {title}
            </h1>
            <p className="mt-4 font-mono text-xs font-medium text-[#64748B] sm:text-sm">
              {lastUpdated}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Editorial 2-Column Legal Reader (Sticky TOC + Numbered Clauses) */}
      <section className="fluid-section bg-white">
        <div className="fluid-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Sticky Index & Placeholder Notice */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#57952D]">
                  Contents
                </p>
                <nav aria-label="Document sections" className="mt-4 space-y-2 border-b border-[#E5E7EB] pb-6">
                  {sections.map((section, idx) => (
                    <a
                      key={section.heading}
                      href={`#clause-${idx + 1}`}
                      className="flex items-baseline gap-3 py-1.5 text-sm font-medium text-[#64748B] transition-colors hover:text-[#57952D]"
                    >
                      <span className="font-mono text-xs font-bold text-[#57952D]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{section.heading}</span>
                    </a>
                  ))}
                </nav>

                {notice && (
                  <div className="mt-6 border-l-2 border-[#57952D] pl-4">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#57952D]">
                      Template Notice
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                      {notice}
                    </p>
                  </div>
                )}

                <div className="mt-8">
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-5 py-2 text-xs font-semibold text-[#263238] transition-colors hover:border-[#57952D] hover:text-[#57952D]"
                  >
                    <span>Legal & Privacy Enquiries</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Numbered Clauses */}
            <div className="divide-y divide-[#E5E7EB] border-t border-[#E5E7EB] lg:col-span-8 lg:border-t-0">
              {sections.map((section, idx) => (
                <article
                  key={section.heading}
                  id={`clause-${idx + 1}`}
                  className="scroll-mt-28 py-8 first:pt-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-2xl font-extrabold text-[#57952D]/30 sm:text-3xl">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className="font-display text-xl font-bold text-[#263238] sm:text-2xl">
                      {section.heading}
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 pl-0 text-base leading-relaxed text-[#64748B] sm:pl-12">
                    {section.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
