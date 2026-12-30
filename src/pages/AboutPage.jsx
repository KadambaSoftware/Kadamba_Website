import { Leaf, Shield, Cpu, Globe2, Target, Compass, CheckCircle2 } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FadeIn } from '../components/animations/MotionPrimitives';
import { PrimaryButton, SecondaryButton } from '../components/buttons/Buttons';
import { COMPANY } from '../data/company';

const CORE_VALUES = [
  {
    icon: Leaf,
    title: 'Sustainable Engineering',
    desc: 'Like the Kadamba tree, we architect software with deep roots—clean, modular codebases built to thrive long term.',
  },
  {
    icon: Cpu,
    title: 'Pragmatic Innovation',
    desc: 'We adopt AI, cloud-native patterns, and modern frameworks where they deliver clear, measurable value.',
  },
  {
    icon: Shield,
    title: 'Security by Design',
    desc: 'Every system is engineered with least-privilege access, automated checks, and thoughtful data protection.',
  },
  {
    icon: Globe2,
    title: 'Transparent Partnership',
    desc: 'We communicate openly, share progress clearly, and stay invested in your business outcomes.',
  },
];

const APPROACH_STEPS = [
  {
    num: '01',
    title: 'Business-First Discovery',
    desc: 'We listen before we architect—understanding your workflows, constraints, and growth objectives.',
  },
  {
    num: '02',
    title: 'Modular Architecture',
    desc: 'We separate UI, business logic, and integrations cleanly so your platform evolves without costly rewrites.',
  },
  {
    num: '03',
    title: 'Iterative Delivery & Support',
    desc: 'Short, transparent sprints paired with continuous testing and reliable post-launch support.',
  },
];

export default function AboutPage() {
  useDocumentTitle(
    'About Us',
    'Learn about Kadamba Software Private Limited—our story, mission, vision, core values, and engineering philosophy.'
  );

  return (
    <>
      {/* Clean Typographic Header */}
      <section className="bg-white pb-10 pt-[clamp(6.5rem,12vw,9.5rem)] sm:pb-12">
        <div className="fluid-container">
          <FadeIn className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#57952D] sm:text-sm">
              About Kadamba
            </p>
            <h1 className="fluid-h1 mt-3 font-display font-extrabold tracking-tight text-[#263238]">
              Technology Rooted in{' '}
              <span className="text-[#57952D]">Sustainable Growth.</span>
            </h1>
            <p className="fluid-lead mt-4 text-[#64748B]">
              Kadamba Software Private Limited is a software development, IT consulting, and
              technology services company in Hyderabad building resilient, human-centered digital
              products.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Editorial Story + Card-Free Kadamba Pillars */}
      <section className="bg-[#F4F8F1]/55 py-12 sm:py-16">
        <div className="fluid-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#57952D]">
                Our Story
              </p>
              <blockquote className="mt-4 border-l-[3px] border-[#57952D] pl-5 font-display text-2xl font-bold leading-snug text-[#263238] sm:text-3xl">
                “Great software should grow naturally alongside the business it serves—never
                becoming a fragile bottleneck.”
              </blockquote>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#64748B]">
                <p>
                  In nature, the Kadamba is celebrated for its deep roots, balanced canopy,
                  and ability to nourish a thriving ecosystem. That metaphor guides every system
                  we design.
                </p>
                <p>
                  From startups launching their first product to established enterprises
                  modernizing core operations, we bring architectural clarity, modern engineering,
                  and long-term reliability to every engagement.
                </p>
              </div>
            </div>

            <div className="space-y-6 border-l-2 border-[#57952D]/30 pl-6 lg:col-span-5">
              {[
                {
                  label: 'ROOTS',
                  title: 'Engineering Core',
                  desc: 'Clean, modular codebases and security-first foundations built to endure.',
                },
                {
                  label: 'BRANCHES',
                  title: 'Full-Stack & AI',
                  desc: 'Scalable web, mobile, cloud, and applied AI systems tailored to your workflows.',
                },
                {
                  label: 'LEAVES',
                  title: 'Human-Centered UX',
                  desc: 'Intuitive interfaces and digital experiences that unlock measurable growth.',
                },
                {
                  label: 'CANOPY',
                  title: 'Long-Term Partnership',
                  desc: 'Dedicated collaboration, transparent delivery, and support well beyond launch.',
                },
              ].map((pillar) => (
                <div key={pillar.label} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#57952D] ring-4 ring-[#F4F8F1]"
                  />
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-bold tracking-wider text-[#57952D]">
                      {pillar.label}
                    </span>
                    <span className="text-[#CBD5E1]">·</span>
                    <h3 className="font-display text-base font-bold text-[#263238]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Bleed Dark Charcoal Mission & Vision Split (Unique to About Us) */}
      <section className="bg-[#263238] py-16 text-white sm:py-20">
        <div className="fluid-container">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
            <div className="md:border-r md:border-white/15 md:pr-12">
              <div className="flex items-center gap-2.5 text-[#A6D957]">
                <Target className="h-5 w-5" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em]">
                  Our Mission
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                {COMPANY.tagline}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                To empower businesses with reliable, scalable, and thoughtfully designed software
                solutions that simplify operations and accelerate digital growth.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2.5 text-[#A6D957]">
                <Compass className="h-5 w-5" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em]">
                  Our Vision
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                A Trusted Long-Term Technology Partner
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                To be recognized globally for engineering clarity, ethical AI adoption, and
                enduring software craftsmanship across every industry we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values (Minimalist 4-Column Strip) */}
      <section className="fluid-section bg-white">
        <div className="fluid-container">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#57952D]">
              Core Values
            </p>
            <h2 className="fluid-h2 mt-2 font-display font-bold text-[#263238]">
              Principles That Guide Every Engagement
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="border-b-2 border-[#57952D]/30 pb-6">
                  <Icon className="h-6 w-6 text-[#57952D]" />
                  <h3 className="mt-4 font-display text-lg font-bold text-[#263238]">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Philosophy & Horizontal Approach Track */}
      <section className="fluid-section bg-[#F4F8F1]/55">
        <div className="fluid-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#57952D]">
                Engineering Philosophy
              </p>
              <h2 className="fluid-h2 mt-2 font-display font-bold text-[#263238]">
                Calm, Clean, and Built to Last
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                We prioritize readability, security, and maintainability over unnecessary
                complexity.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[#263238]">
                {[
                  'Reusable component architectures and clean code standards',
                  'Responsive, accessible UI across every device and viewport',
                  'Security-first thinking from initial wireframe to deployment',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#57952D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#57952D]">
                Our Approach
              </p>
              <div className="mt-6 space-y-6">
                {APPROACH_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="flex items-start gap-5 border-b border-[#E5E7EB] pb-6 last:border-0 last:pb-0"
                  >
                    <span className="font-display text-3xl font-extrabold leading-none text-[#57952D]/30">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#263238]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Bottom CTA Section (Alternating White Background) */}
      <section className="bg-white py-14 text-center sm:py-16">
        <div className="fluid-container">
          <h2 className="fluid-h2 font-display font-bold text-[#263238]">
            Ready to Build With Kadamba?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#64748B] sm:text-base">
            Explore our ten specialized services or connect with our Hyderabad team to discuss
            your next software initiative.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3.5 sm:flex-row">
            <PrimaryButton to="/contact" className="w-full sm:w-auto">
              Get in Touch
            </PrimaryButton>
            <SecondaryButton to="/services" className="w-full sm:w-auto">
              Explore Services
            </SecondaryButton>
          </div>
        </div>
      </section>
    </>
  );
}
