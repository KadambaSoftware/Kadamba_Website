import { CheckCircle2 } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FadeIn } from '../components/animations/MotionPrimitives';
import { SurfaceCard } from '../components/cards/Cards';
import { PrimaryButton } from '../components/buttons/Buttons';
import { SOLUTIONS, ENGAGEMENT_MODELS } from '../data/solutions';

export default function SolutionsPage() {
  useDocumentTitle(
    'Solutions',
    'Example business software solutions including Hospital Management, ERP, CRM, HR, Inventory, SaaS, and Custom Applications.'
  );

  return (
    <>
      {/* Business Solutions Header + 9-Card Grid */}
      <section className="bg-white pb-12 pt-[clamp(6.5rem,12vw,9.5rem)] sm:pb-16">
        <div className="fluid-container">
          <FadeIn className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#57952D] sm:text-sm">
              Business Solutions
            </p>
            <h1 className="fluid-h1 mt-3 font-display font-extrabold tracking-tight text-[#263238]">
              Example Solution Architectures{' '}
              <span className="text-[#57952D]">Built Around Your Operations</span>
            </h1>
            <p className="fluid-lead mt-4 text-[#64748B]">
              Representative business solution categories we design and customize—distinct from
              completed client engagements.
            </p>
          </FadeIn>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((sol) => (
              <SurfaceCard key={sol.id} className="flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#263238] sm:text-2xl">
                    {sol.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                    {sol.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {sol.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-[#263238]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#57952D]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 border-t border-[#E5E7EB] pt-5">
                  <PrimaryButton to="/contact" className="w-full">
                    Request Solution Blueprint
                  </PrimaryButton>
                </div>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      <section className="fluid-section bg-[#F4F8F1]/55">
        <div className="fluid-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#57952D]">
              Engagement Models
            </p>
            <h2 className="fluid-h2 mt-3 font-display font-extrabold text-[#263238]">
              Flexible <span className="text-[#57952D]">Collaboration Models</span>
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <SurfaceCard key={model.name}>
                <h3 className="font-display text-xl font-bold text-[#263238]">{model.name}</h3>
                <p className="mt-2 text-xs font-semibold text-[#57952D]">
                  Best for: {model.bestFor}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">{model.details}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
