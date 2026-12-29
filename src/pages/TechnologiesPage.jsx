import { useState } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/headings/Headings';
import { SurfaceCard } from '../components/cards/Cards';
import { PrimaryButton } from '../components/buttons/Buttons';
import { TECH_CATEGORIES } from '../data/technologies';

export default function TechnologiesPage() {
  useDocumentTitle(
    'Technologies',
    'Technologies across Frontend, Backend, Mobile Development, Database, Cloud, DevOps, AI, and Security at Kadamba Software.'
  );
  const [selectedCat, setSelectedCat] = useState('All');

  const visible =
    selectedCat === 'All'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((c) => c.category === selectedCat);

  return (
    <>
      <PageHero
        eyebrow="Technology Stack"
        title="Modern Technologies Across Eight Core Domains"
        subtitle="We select proven frameworks, databases, cloud platforms, and security tools built for long-term maintainability."
      />

      <section className="fluid-section bg-white">
        <div className="fluid-container">
          <div className="mb-10 flex flex-wrap gap-2">
            {['All', ...TECH_CATEGORIES.map((c) => c.category)].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  selectedCat === cat
                    ? 'bg-[#57952D] text-white shadow-greenGlow'
                    : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#57952D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visible.map((group) => (
              <SurfaceCard key={group.category} hover={false}>
                <h2 className="font-display text-xl font-bold text-[#263238] sm:text-2xl">
                  {group.category}
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">{group.description}</p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3.5 py-2 font-mono text-xs font-medium text-[#263238] transition-colors hover:border-[#57952D] hover:bg-[#F4F8F1] hover:text-[#57952D]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SurfaceCard>
            ))}
          </div>

          <div className="mt-12 text-center sm:mt-14">
            <PrimaryButton to="/contact" className="w-full sm:w-auto">
              Discuss Your Technology Stack
            </PrimaryButton>
          </div>
        </div>
      </section>
    </>
  );
}
