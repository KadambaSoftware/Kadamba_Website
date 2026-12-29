import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/headings/Headings';
import { SurfaceCard } from '../components/cards/Cards';
import { PrimaryButton } from '../components/buttons/Buttons';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = PORTFOLIO_PROJECTS.find((p) => p.id === id);

  useDocumentTitle(
    project ? project.title : 'Project Not Found',
    project ? project.summary : 'Demonstration project details'
  );

  if (!project) {
    return (
      <section className="flex min-h-[65svh] items-center justify-center px-4 pt-28 pb-16 text-center">
        <div>
          <h1 className="fluid-h2 font-display font-bold text-[#263238]">
            Project not found
          </h1>
          <div className="mt-6">
            <PrimaryButton to="/portfolio">Back to Portfolio</PrimaryButton>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={`${project.badge} · ${project.category}`}
        title={project.title}
        subtitle={project.summary}
      >
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#57952D] hover:text-[#79B83B]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Portfolio
        </Link>
      </PageHero>

      <section className="fluid-section bg-white">
        <div className="fluid-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <SurfaceCard hover={false}>
                <h2 className="font-display text-xl font-bold text-[#263238]">Overview</h2>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  {project.overview}
                </p>
              </SurfaceCard>

              <SurfaceCard hover={false}>
                <h2 className="font-display text-xl font-bold text-[#263238]">
                  Key Objectives
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2.5 text-sm text-[#263238]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#57952D]" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </SurfaceCard>

              <SurfaceCard hover={false}>
                <h2 className="font-display text-xl font-bold text-[#263238]">
                  Architecture & Implementation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                  {project.architecture}
                </p>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.features.map((feat) => (
                    <div
                      key={feat}
                      className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3.5 text-xs font-medium text-[#263238]"
                    >
                      {feat}
                    </div>
                  ))}
                </div>
              </SurfaceCard>
            </div>

            <div className="space-y-6 lg:col-span-4">
              <SurfaceCard hover={false}>
                <p className="text-xs font-bold uppercase tracking-wider text-[#57952D]">
                  Technology Stack
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-medium text-[#263238]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-[#E5E7EB] pt-6">
                  <p className="text-xs text-[#64748B]">
                    Note: This is a demonstration reference concept showcasing Kadamba’s
                    engineering capabilities.
                  </p>
                  <PrimaryButton to="/contact" className="mt-4 w-full">
                    Discuss a Similar Build
                  </PrimaryButton>
                </div>
              </SurfaceCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
