import { useState } from 'react';
import {
  HeartPulse,
  GraduationCap,
  Landmark,
  ShoppingBag,
  Building,
  Factory,
  Truck,
  Rocket,
  CheckCircle2,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FadeIn } from '../components/animations/MotionPrimitives';
import { PrimaryButton } from '../components/buttons/Buttons';
import { INDUSTRIES } from '../data/industries';

const INDUSTRY_ICONS = {
  healthcare: HeartPulse,
  education: GraduationCap,
  finance: Landmark,
  'retail-ecommerce': ShoppingBag,
  'real-estate': Building,
  manufacturing: Factory,
  logistics: Truck,
  'startups-enterprises': Rocket,
};

export default function IndustriesPage() {
  useDocumentTitle(
    'Industries',
    'How Kadamba Software supports Healthcare, Education, Finance, Retail, Real Estate, Manufacturing, Logistics, and Startups & Enterprises.'
  );
  const [selectedId, setSelectedId] = useState('All');

  const visibleIndustries =
    selectedId === 'All'
      ? INDUSTRIES
      : INDUSTRIES.filter((ind) => ind.id === selectedId);

  return (
    <>
      {/* Clean Typographic Header */}
      <section className="bg-white pt-[clamp(6.5rem,12vw,9.5rem)] pb-[clamp(2.5rem,5vw,4rem)]">
        <div className="fluid-container">
          <FadeIn className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#57952D] sm:text-sm">
              Industries We Serve
            </p>
            <h1 className="fluid-h1 mt-3 font-display font-extrabold tracking-tight text-[#263238]">
              Domain-Aligned Software Across{' '}
              <span className="text-[#57952D]">Eight Core Sectors</span>
            </h1>
            <p className="fluid-lead mt-4 text-[#64748B]">
              We tailor software architecture, user experience, and security practices to the
              operational realities of your industry.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Sector Filter + Card-Free Editorial Grid */}
      <section className="bg-[#F4F8F1]/55 py-12 sm:py-16">
        <div className="fluid-container">
          {/* Pill Filter Bar */}
          <div className="mb-12 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedId('All')}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                selectedId === 'All'
                  ? 'bg-[#57952D] text-white shadow-greenGlow'
                  : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#57952D] hover:text-[#263238]'
              }`}
            >
              All 8 Industries
            </button>
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedId(ind.id)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  selectedId === ind.id
                    ? 'bg-[#57952D] text-white shadow-greenGlow'
                    : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#57952D] hover:text-[#263238]'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>

          {/* Clean Editorial 2-Column Layout (No Background Cards) */}
          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-x-16">
            {visibleIndustries.map((ind, idx) => {
              const Icon = INDUSTRY_ICONS[ind.id] || Rocket;
              const num = String(
                INDUSTRIES.findIndex((item) => item.id === ind.id) + 1 || idx + 1
              ).padStart(2, '0');

              return (
                <article
                  key={ind.id}
                  className="flex flex-col justify-between border-t-2 border-[#57952D] pt-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-[#57952D]" />
                        <span className="font-mono text-xs font-bold tracking-wider text-[#57952D]">
                          SECTOR {num}
                        </span>
                      </div>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-bold text-[#263238] sm:text-3xl">
                      {ind.name}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-[#57952D]">{ind.summary}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                      {ind.support}
                    </p>

                    <div className="mt-6">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#263238]">
                        How Kadamba Supports You
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {ind.focusAreas.map((area) => (
                          <li key={area} className="flex items-start gap-2.5 text-sm text-[#263238]">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#57952D]" />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="bg-white py-14 text-center sm:py-16">
        <div className="fluid-container">
          <h2 className="fluid-h2 font-display font-bold text-[#263238]">
            Looking for Industry-Specific Software?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#64748B] sm:text-base">
            Speak with our team to explore how we can design and engineer a solution tailored to
            your sector.
          </p>
          <div className="mt-7">
            <PrimaryButton to="/contact" className="w-full sm:w-auto">
              Discuss Your Industry Needs
            </PrimaryButton>
          </div>
        </div>
      </section>
    </>
  );
}
