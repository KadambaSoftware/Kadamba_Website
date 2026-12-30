import { useState } from 'react';
import {
  Globe,
  Smartphone,
  BrainCircuit,
  Code2,
  Layers,
  CloudCog,
  Palette,
  Compass,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FadeIn } from '../components/animations/MotionPrimitives';
import { PrimaryButton } from '../components/buttons/Buttons';
import { SERVICES } from '../data/services';

const ICON_MAP = {
  Globe,
  Smartphone,
  BrainCircuit,
  Code2,
  Layers,
  CloudCog,
  Palette,
  Compass,
  ShieldCheck,
  Sparkles,
};

export default function ServicesPage() {
  useDocumentTitle(
    'Services',
    'Detailed overview of all 10 software development, AI, cloud, design, cybersecurity, and consulting services at Kadamba Software.'
  );
  const [selectedId, setSelectedId] = useState('All');

  const visibleServices =
    selectedId === 'All' ? SERVICES : SERVICES.filter((s) => s.id === selectedId);

  return (
    <>
      {/* Clean Typographic Header (Consistent with other pages) */}
      <section className="bg-white pt-[clamp(6.5rem,12vw,9.5rem)] pb-[clamp(2.5rem,5vw,4rem)]">
        <div className="fluid-container">
          <FadeIn className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#57952D] sm:text-sm">
              Our Services
            </p>
            <h1 className="fluid-h1 mt-3 font-display font-extrabold tracking-tight text-[#263238]">
              Ten Specialized Capabilities.{' '}
              <span className="text-[#57952D]">End-to-End Delivery.</span>
            </h1>
            <p className="fluid-lead mt-4 text-[#64748B]">
              Explore how Kadamba Software addresses real business challenges across web, mobile,
              AI, cloud, design, and security.
            </p>
          </FadeIn>

          {/* Pill Filter Bar */}
          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedId('All')}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                selectedId === 'All'
                  ? 'bg-[#57952D] text-white shadow-greenGlow'
                  : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#57952D] hover:text-[#263238]'
              }`}
            >
              All 10 Services
            </button>
            {SERVICES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedId(s.id)}
                className={`min-h-[40px] rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                  selectedId === s.id
                    ? 'bg-[#57952D] text-white shadow-greenGlow'
                    : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#57952D] hover:text-[#263238]'
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Unique Alternating Full-Bleed Service Dossier Sections */}
      <div>
        {visibleServices.map((service, visibleIdx) => {
          const originalIndex = SERVICES.findIndex((s) => s.id === service.id);
          const num = String(originalIndex + 1).padStart(2, '0');
          const isEven = originalIndex % 2 === 1;
          const isGreenTint = visibleIdx % 2 === 0;
          const Icon = ICON_MAP[service.icon] || Code2;

          return (
            <article
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 py-14 sm:py-20 ${
                isGreenTint ? 'bg-[#F4F8F1]/55' : 'bg-white'
              }`}
            >
              <div className="fluid-container">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Left Column: Oversized Index, Title, Intro, Tech & CTA */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-5 ${
                      isEven ? 'lg:order-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-4">
                        <span className="font-display text-5xl font-extrabold leading-none text-[#57952D]/20 sm:text-6xl">
                          {num}
                        </span>
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4F8F1] text-[#57952D]">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>

                      <h2 className="mt-5 font-display text-2xl font-bold text-[#263238] sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                        {service.introduction}
                      </p>

                      {/* Development Approach */}
                      <div className="mt-6 border-l-2 border-[#57952D] pl-4">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#57952D]">
                          Development Approach
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#263238]">
                          {service.approach}
                        </p>
                      </div>

                      {/* Technologies */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {service.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 font-mono text-xs font-medium text-[#263238]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8">
                      <PrimaryButton to="/contact" className="w-full sm:w-auto">
                        Enquire About {service.title}
                      </PrimaryButton>
                    </div>
                  </div>

                  {/* Right Column: Problems vs Solutions + Key Capabilities */}
                  <div
                    className={`space-y-8 lg:col-span-7 ${
                      isEven ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      {/* Problems Addressed */}
                      <div className="border-t-2 border-[#CBD5E1] pt-5">
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#64748B]">
                          Problems Addressed
                        </p>
                        <ul className="mt-4 space-y-3">
                          {service.problemsAddressed.map((prob) => (
                            <li
                              key={prob}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#64748B]"
                            >
                              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]" />
                              <span>{prob}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Solutions Provided */}
                      <div className="border-t-2 border-[#57952D] pt-5">
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#57952D]">
                          Solutions Provided
                        </p>
                        <ul className="mt-4 space-y-3">
                          {service.solutionsProvided.map((sol) => (
                            <li
                              key={sol}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#263238]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#57952D]" />
                              <span>{sol}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Key Capabilities Strip */}
                    <div className="border-t border-[#E5E7EB] pt-6">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#263238]">
                        Key Capabilities
                      </p>
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {service.capabilities.map((cap) => (
                          <div
                            key={cap}
                            className="flex items-center gap-2.5 text-sm font-medium text-[#263238]"
                          >
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#A6D957]" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
