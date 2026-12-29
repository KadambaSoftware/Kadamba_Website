import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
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
  HeartPulse,
  GraduationCap,
  Landmark,
  ShoppingBag,
  Building,
  Factory,
  Truck,
  Rocket,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Search,
  ListChecks,
  PenTool,
  Terminal,
  FlaskConical,
  UploadCloud,
  LifeBuoy,
  Users,
  TrendingUp,
  Cpu,
  Lock,
  Award,
  Handshake,
  Database,
  Server,
  X,
} from 'lucide-react';
import { Dialog, DialogContent, IconButton } from '@mui/material';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PrimaryButton, SecondaryButton, GhostLinkButton } from '../components/buttons/Buttons';
import { FadeIn } from '../components/animations/MotionPrimitives';
import InteractiveKadambaTree from '../components/brand/InteractiveKadambaTree';
import { COMPANY } from '../data/company';
import { SERVICES } from '../data/services';

const SERVICE_ICONS = {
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

const HOME_INDUSTRIES = [
  { name: 'Healthcare', icon: HeartPulse, desc: 'Patient portals, clinical workflows, and interoperable health platforms.' },
  { name: 'Education', icon: GraduationCap, desc: 'Interactive learning management systems and digital campus tools.' },
  { name: 'Finance', icon: Landmark, desc: 'Secure financial dashboards, payment integrations, and reporting.' },
  { name: 'Retail & E-commerce', icon: ShoppingBag, desc: 'Fast storefronts, inventory synchronization, and omnichannel UX.' },
  { name: 'Real Estate', icon: Building, desc: 'Property management portals, CRM pipelines, and listing engines.' },
  { name: 'Manufacturing', icon: Factory, desc: 'Production visibility, quality tracking, and ERP modernization.' },
  { name: 'Logistics', icon: Truck, desc: 'Fleet tracking dashboards, dispatch automation, and route analytics.' },
  { name: 'Startups', icon: Rocket, desc: 'Lean MVP engineering, SaaS architecture, and rapid product iteration.' },
];

const SOLUTION_CATEGORIES = [
  {
    title: 'Enterprise Management Systems',
    desc: 'Unified internal platforms connecting operations, resource planning, and executive reporting.',
    tag: 'Example Solution Category',
  },
  {
    title: 'Healthcare Management Systems',
    desc: 'Appointment scheduling, patient records, and clinician coordination portals built with privacy in mind.',
    tag: 'Example Solution Category',
  },
  {
    title: 'Customer Management Platforms',
    desc: 'Tailored CRM workflows, client onboarding portals, and automated service ticketing.',
    tag: 'Example Solution Category',
  },
  {
    title: 'SaaS Applications',
    desc: 'Multi-tenant cloud products with role-based access, subscription billing, and analytics.',
    tag: 'Example Solution Category',
  },
  {
    title: 'Business Automation Solutions',
    desc: 'AI-assisted document processing, approval pipelines, and cross-system API orchestration.',
    tag: 'Example Solution Category',
  },
];

const TECH_TABS = [
  {
    key: 'Frontend',
    icon: Globe,
    items: ['React.js', 'Next.js', 'JavaScript (ES2024)', 'TypeScript', 'Tailwind CSS', 'Material UI', 'Framer Motion'],
  },
  {
    key: 'Backend',
    icon: Server,
    items: ['Node.js', 'Python (FastAPI / Django)', 'Java (Spring Boot)', 'Go', 'REST & GraphQL APIs'],
  },
  {
    key: 'Mobile',
    icon: Smartphone,
    items: ['React Native', 'Flutter', 'Swift (iOS)', 'Kotlin (Android)', 'Progressive Web Apps'],
  },
  {
    key: 'Databases',
    icon: Database,
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Elasticsearch / Vector DBs'],
  },
  {
    key: 'Cloud',
    icon: CloudCog,
    items: ['Amazon Web Services (AWS)', 'Google Cloud Platform (GCP)', 'Microsoft Azure', 'Cloudflare'],
  },
  {
    key: 'DevOps',
    icon: Terminal,
    items: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'CI/CD Pipelines'],
  },
  {
    key: 'AI & Machine Learning',
    icon: BrainCircuit,
    items: ['PyTorch', 'LangChain', 'RAG Architectures', 'OpenAI / Gemini APIs', 'Predictive Analytics'],
  },
];

const WHY_KADAMBA = [
  {
    icon: Users,
    title: 'Customer-Focused Engineering',
    desc: 'Every architectural choice starts with your users, business goals, and operational realities.',
  },
  {
    icon: TrendingUp,
    title: 'Scalable Solutions',
    desc: 'Modular systems designed to grow smoothly from initial launch to high-concurrency workloads.',
  },
  {
    icon: Cpu,
    title: 'Modern Technologies',
    desc: 'Proven, contemporary frameworks and cloud-native tooling selected for long-term maintainability.',
  },
  {
    icon: Lock,
    title: 'Security-First Development',
    desc: 'Proactive threat modeling, strict access controls, and clean data-handling practices built in.',
  },
  {
    icon: Award,
    title: 'Quality-Driven Delivery',
    desc: 'Automated testing, code reviews, and accessible UI craftsmanship across every sprint.',
  },
  {
    icon: Handshake,
    title: 'Long-Term Technical Partnership',
    desc: 'We stay invested beyond launch with transparent communication and continuous evolution.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    icon: Search,
    desc: 'Align on business goals, user needs, and technical scope.',
    outcome: 'Clear requirements, risk map & project brief.',
  },
  {
    step: '02',
    title: 'Plan',
    icon: ListChecks,
    desc: 'Define architecture, milestones, and delivery roadmap.',
    outcome: 'System blueprint, stack choice & sprint schedule.',
  },
  {
    step: '03',
    title: 'Design',
    icon: PenTool,
    desc: 'Craft intuitive wireframes, UI systems, and prototypes.',
    outcome: 'Responsive Figma designs & component tokens.',
  },
  {
    step: '04',
    title: 'Develop',
    icon: Terminal,
    desc: 'Write clean, modular frontend, backend, and AI code.',
    outcome: 'Iterative builds with peer-reviewed code.',
  },
  {
    step: '05',
    title: 'Test',
    icon: FlaskConical,
    desc: 'Validate functionality, responsiveness, and security.',
    outcome: 'Cross-device QA & accessibility verification.',
  },
  {
    step: '06',
    title: 'Deploy',
    icon: UploadCloud,
    desc: 'Ship smoothly with automated CI/CD and monitoring.',
    outcome: 'Zero-surprise release on reliable cloud infra.',
  },
  {
    step: '07',
    title: 'Support',
    icon: LifeBuoy,
    desc: 'Provide ongoing maintenance, optimization, and growth.',
    outcome: 'Continuous enhancements & long-term partnership.',
  },
];

const DEMO_PROJECTS = [
  {
    id: 'demo-erp',
    badge: 'Demonstration Project',
    title: 'Unified Enterprise Operations Portal',
    category: 'Enterprise Management',
    summary:
      'A modular web platform demonstrating multi-department workflow tracking, role-based dashboards, and automated reporting.',
    details:
      'This demonstration concept illustrates how Kadamba structures complex enterprise operations into a fast, clean React + Material UI interface backed by scalable cloud APIs.',
    tech: ['React.js', 'Tailwind CSS', 'Material UI', 'PostgreSQL'],
    accentColor: '#57952D',
  },
  {
    id: 'demo-health',
    badge: 'Demonstration Project',
    title: 'Digital Clinic & Patient Care Hub',
    category: 'Healthcare Systems',
    summary:
      'An accessible patient scheduling and clinician dashboard concept focused on clarity, privacy, and mobile responsiveness.',
    details:
      'Built as a reference architecture for healthcare providers seeking seamless appointment management, digital intake forms, and structured clinical summaries.',
    tech: ['React.js', 'Framer Motion', 'Cloud APIs', 'RBAC'],
    accentColor: '#79B83B',
  },
  {
    id: 'demo-ai-saas',
    badge: 'Demonstration Project',
    title: 'AI Knowledge & Document Assistant',
    category: 'AI & SaaS Product',
    summary:
      'A multi-tenant SaaS workspace concept integrating retrieval-augmented search with citation-backed responses.',
    details:
      'Demonstrates our approach to combining intuitive human-centered UI design with modern LLM orchestration and workspace-level access controls.',
    tech: ['React.js', 'Python', 'RAG / LLMs', 'AWS'],
    accentColor: '#57952D',
  },
];

function SectionEyebrow({ number, label, center = false }) {
  return (
    <p
      className={`font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#57952D] ${
        center ? 'text-center' : ''
      }`}
    >
      {number ? `${number} · ${label}` : label}
    </p>
  );
}

export default function HomePage() {
  useDocumentTitle('', COMPANY.description);
  const [activePillar, setActivePillar] = useState('roots');
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [activeTechTab, setActiveTechTab] = useState(TECH_TABS[0].key);
  const [selectedDemo, setSelectedDemo] = useState(null);

  const activeService = SERVICES[activeServiceIdx] || SERVICES[0];
  const ActiveServiceIcon = SERVICE_ICONS[activeService.icon] || Code2;
  const activeStage = PROCESS_STEPS[activeProcessIdx] || PROCESS_STEPS[0];
  const currentTech = TECH_TABS.find((t) => t.key === activeTechTab) || TECH_TABS[0];

  return (
    <>
      {/* 1. FLAGSHIP EDITORIAL HERO (100svh) */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-white pt-[clamp(6.5rem,12vw,9.5rem)]">
        <div className="fluid-container relative my-auto pb-[clamp(2.5rem,5vw,4rem)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Editorial Typography */}
            <div className="lg:col-span-7">
              <FadeIn>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#57952D] sm:text-sm">
                  {COMPANY.concept}
                </p>
                <h1 className="fluid-h1 mt-4 font-display font-extrabold tracking-tight text-[#263238]">
                  Growing Ideas.
                  <span className="mt-1.5 block text-[#57952D]">
                    Engineering the{' '}
                    <span className="relative inline-block">
                      Future.
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 left-0 h-[5px] w-full rounded-full bg-[#A6D957]/80"
                      />
                    </span>
                  </span>
                </h1>
                <p className="fluid-lead mt-6 max-w-2xl text-[#64748B]">
                  Empowering businesses through innovative software solutions, intelligent
                  technologies and scalable digital experiences.
                </p>

                <div className="mt-8 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:items-center">
                  <PrimaryButton to="/services" className="w-full sm:w-auto">
                    Explore Our Services
                  </PrimaryButton>
                  <SecondaryButton to="/contact" className="w-full sm:w-auto">
                    Let’s Discuss Your Project
                  </SecondaryButton>
                </div>

                {/* Clean Architectural Metadata Strip */}
                <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-[#E5E7EB] pt-6">
                  <div>
                    <p className="font-display text-sm font-bold text-[#263238]">10 Practices</p>
                    <p className="text-xs text-[#64748B]">End-to-end delivery</p>
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#263238]">Hyderabad HQ</p>
                    <p className="text-xs text-[#64748B]">Global engineering</p>
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#263238]">Security First</p>
                    <p className="text-xs text-[#64748B]">Resilient architecture</p>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Interactive Kadamba Logo-Inspired Tree */}
            <div className="lg:col-span-5">
              <FadeIn delay={0.12}>
                <div className="pt-2 lg:pl-6 lg:pt-0">
                  <div className="mb-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#57952D]">
                      Living Canopy Architecture
                    </span>
                  </div>
                  <InteractiveKadambaTree
                    activeKey={activePillar}
                    onSelect={setActivePillar}
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>

        {/* Subtle Architectural Capability Ticker Band */}
        <div className="border-y border-[#E5E7EB] bg-[#F8FAFC] py-3.5">
          <div className="fluid-container flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B] sm:justify-between">
            <span>Web & Mobile Platforms</span>
            <span className="hidden text-[#A6D957] sm:inline">•</span>
            <span>Applied AI & Machine Learning</span>
            <span className="hidden text-[#A6D957] sm:inline">•</span>
            <span>Cloud & DevOps</span>
            <span className="hidden text-[#A6D957] sm:inline">•</span>
            <span>Cybersecurity & Consulting</span>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION (CARD-FREE EDITORIAL SPLIT) */}
      <section className="fluid-section border-b border-[#E5E7EB] bg-white">
        <div className="fluid-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionEyebrow number="01" label="Who We Are" />
              <h2 className="fluid-h2 mt-3 font-display font-extrabold text-[#263238]">
                A Technology Partner Built for{' '}
                <span className="text-[#57952D]">Long-Term Growth</span>
              </h2>
              <blockquote className="mt-6 border-l-[3px] border-[#57952D] pl-5 text-base leading-relaxed text-[#64748B] sm:text-lg">
                Kadamba Software Private Limited helps organizations modernize legacy operations,
                launch scalable digital products, and adopt intelligent automation—grounded in
                clean architecture and dependable engineering.
              </blockquote>
              <div className="mt-8">
                <PrimaryButton to="/about" className="w-full sm:w-auto">
                  Read More
                </PrimaryButton>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 xs:grid-cols-2 lg:col-span-6">
              {[
                { num: '01', label: 'Strong Roots', text: 'Clean, maintainable engineering foundations' },
                { num: '02', label: 'Agile Branches', text: 'Modern web, mobile, cloud & AI capabilities' },
                { num: '03', label: 'Fresh Leaves', text: 'Human-centered UI/UX & new opportunities' },
                { num: '04', label: 'Steady Growth', text: 'Long-term partnership beyond initial launch' },
              ].map((item) => (
                <div key={item.label} className="border-t-2 border-[#57952D]/40 pt-4">
                  <span className="font-mono text-xs font-bold text-[#57952D]">{item.num}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#263238]">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SERVICES STUDIO (ALL 10 SERVICES) */}
      <section className="fluid-section border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <div className="fluid-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionEyebrow number="02" label="Our Services" />
              <h2 className="fluid-h2 mt-3 font-display font-extrabold text-[#263238]">
                Ten Specialized Engineering &{' '}
                <span className="text-[#57952D]">Consulting Practices</span>
              </h2>
            </div>
            <GhostLinkButton to="/services" className="shrink-0">
              Explore all 10 services
            </GhostLinkButton>
          </div>

          {/* Desktop Interactive Studio (lg+) */}
          <div className="mt-12 hidden gap-10 lg:grid lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 lg:col-span-6">
              {SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.icon] || Code2;
                const active = activeServiceIdx === idx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    className={`flex items-center gap-3 border-b py-3.5 text-left transition-colors ${
                      active
                        ? 'border-[#57952D] text-[#57952D]'
                        : 'border-[#E5E7EB] text-[#263238] hover:border-[#79B83B]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-[#57952D]' : 'text-[#64748B]'
                      }`}
                    />
                    <span className="truncate font-display text-sm font-bold">
                      {service.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Charcoal Blueprint Stage */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-full flex-col justify-between rounded-2xl bg-[#263238] p-8 text-white shadow-elevated"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#57952D] text-white">
                        <ActiveServiceIcon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-[#A6D957]">
                        {String(activeServiceIdx + 1).padStart(2, '0')} / 10
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      {activeService.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {activeService.introduction}
                    </p>

                    <div className="mt-6 space-y-2 border-t border-white/10 pt-5">
                      {activeService.capabilities.slice(0, 3).map((cap) => (
                        <div key={cap} className="flex items-center gap-2 text-xs text-slate-200">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#A6D957]" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {activeService.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <Link
                      to={`/services#${activeService.id}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#A6D957] hover:text-white"
                    >
                      Learn More about {activeService.title}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile & Tablet Clean Divider List (< lg) */}
          <div className="mt-8 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] lg:hidden">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.icon] || Code2;
              return (
                <Link
                  key={service.id}
                  to={`/services#${service.id}`}
                  className="flex items-start justify-between gap-4 py-5"
                >
                  <div className="flex items-start gap-3.5">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-[#57952D]" />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#263238]">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#57952D]" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES SECTION (CARD-FREE 8-SECTOR GRID) */}
      <section className="fluid-section border-b border-[#E5E7EB] bg-white">
        <div className="fluid-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionEyebrow number="03" label="Industries We Serve" />
              <h2 className="fluid-h2 mt-3 font-display font-extrabold text-[#263238]">
                Tailored Software Across{' '}
                <span className="text-[#57952D]">Eight Core Sectors</span>
              </h2>
            </div>
            <GhostLinkButton to="/industries" className="shrink-0">
              Explore all industries
            </GhostLinkButton>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_INDUSTRIES.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <div key={ind.name} className="border-t-2 border-[#57952D]/35 pt-5">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#57952D]" />
                    <span className="font-mono text-xs font-semibold text-[#64748B]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#263238]">{ind.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{ind.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SOLUTIONS SECTION (EDITORIAL LIST) */}
      <section className="fluid-section border-b border-[#E5E7EB] bg-[#F4F8F1]/55">
        <div className="fluid-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionEyebrow number="04" label="Solution Categories" />
              <h2 className="fluid-h2 mt-3 font-display font-extrabold text-[#263238]">
                Business-Focused{' '}
                <span className="text-[#57952D]">Software Solutions</span>
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#64748B] sm:text-base">
                Representative solution categories we architect and customize—distinct from
                completed client engagements.
              </p>
            </div>
            <GhostLinkButton to="/solutions" className="shrink-0">
              View all 7 solutions
            </GhostLinkButton>
          </div>

          <div className="mt-10 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {SOLUTION_CATEGORIES.map((sol, idx) => (
              <div
                key={sol.title}
                className="flex flex-col justify-between gap-4 py-6 md:flex-row md:items-center"
              >
                <div className="flex items-start gap-5 md:items-center">
                  <span className="font-mono text-xs font-bold text-[#57952D]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#263238] sm:text-xl">
                      {sol.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B]">{sol.desc}</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-4 pl-8 md:pl-0">
                  <span className="font-mono text-[11px] font-semibold text-[#57952D]">
                    {sol.tag}
                  </span>
                  <Link
                    to="/solutions"
                    aria-label={`Explore ${sol.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#57952D] transition-colors hover:border-[#57952D] hover:bg-[#57952D] hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY EXPERTISE (ANIMATED PILL MATRIX) */}
      <section className="fluid-section border-b border-[#E5E7EB] bg-white">
        <div className="fluid-container">
          <div className="mx-auto max-w-2xl text-center">
            <SectionEyebrow number="05" label="Technology Expertise" center />
            <h2 className="fluid-h2 mt-3 font-display font-extrabold text-[#263238]">
              Modern Stack Across <span className="text-[#57952D]">Every Layer</span>
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-10">
            {TECH_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTechTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTechTab(tab.key)}
                  className={`relative inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'border border-[#E5E7EB] bg-white text-[#263238] hover:border-[#57952D] hover:text-[#57952D]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tech-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#57952D] shadow-greenGlow"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4 shrink-0" />
                  <span className="relative z-10">{tab.key}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTech.key}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-8 max-w-4xl border-y border-[#E5E7EB] py-8"
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                {currentTech.items.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-2 font-mono text-xs font-medium text-[#263238] transition-colors hover:border-[#57952D] hover:bg-[#F4F8F1] hover:text-[#57952D] sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A6D957]" />
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 7. WHY CHOOSE KADAMBA? (CARD-FREE 6-PILLAR GRID) */}
      <section className="fluid-section border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <div className="fluid-container">
          <div className="max-w-2xl">
            <SectionEyebrow number="06" label="Why Choose Kadamba" />
            <h2 className="fluid-h2 mt-3 font-display font-extrabold text-[#263238]">
              Engineering Built on{' '}
              <span className="text-[#57952D]">Trust, Clarity & Craft</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_KADAMBA.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border-l-2 border-[#57952D]/40 pl-5">
                  <Icon className="h-5 w-5 text-[#57952D]" />
                  <h3 className="mt-3 font-display text-lg font-bold text-[#263238]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE DEVELOPMENT PROCESS STEPPER */}
      <section className="fluid-section border-b border-[#E5E7EB] bg-white">
        <div className="fluid-container">
          <div className="mx-auto max-w-2xl text-center">
            <SectionEyebrow number="07" label="Development Process" center />
            <h2 className="fluid-h2 mt-3 font-display font-extrabold text-[#263238]">
              A Structured Seven-Stage{' '}
              <span className="text-[#57952D]">Delivery Lifecycle</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {PROCESS_STEPS.map((stage, idx) => {
              const Icon = stage.icon;
              const active = activeProcessIdx === idx;
              return (
                <button
                  key={stage.title}
                  type="button"
                  onClick={() => setActiveProcessIdx(idx)}
                  className={`relative flex flex-col items-start border-t-2 pt-4 text-left transition-all ${
                    active ? 'border-[#57952D]' : 'border-[#E5E7EB] hover:border-[#79B83B]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold ${
                        active ? 'text-[#57952D]' : 'text-[#64748B]'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${active ? 'text-[#57952D]' : 'text-[#64748B]'}`}
                    />
                  </div>
                  <p className="mt-2 font-display text-sm font-bold text-[#263238]">
                    {stage.title}
                  </p>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-8 max-w-4xl border-l-[3px] border-[#57952D] bg-[#F4F8F1]/60 p-6 sm:flex sm:items-center sm:justify-between sm:gap-8"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#57952D]">
                  STAGE {activeStage.step} · {activeStage.title.toUpperCase()}
                </span>
                <p className="mt-1.5 font-display text-lg font-bold text-[#263238]">
                  {activeStage.desc}
                </p>
              </div>
              <div className="mt-4 shrink-0 sm:mt-0 sm:text-right">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57952D]">
                  Deliverable Focus
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#263238]">
                  {activeStage.outcome}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 9. FEATURED DEMONSTRATION PROJECTS */}
      <section className="fluid-section bg-white">
        <div className="fluid-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionEyebrow number="08" label="Portfolio Preview" />
              <h2 className="fluid-h2 mt-3 font-display font-extrabold text-[#263238]">
                Featured{' '}
                <span className="text-[#57952D]">Demonstration Projects</span>
              </h2>
            </div>
            <GhostLinkButton to="/portfolio" className="shrink-0">
              View full portfolio
            </GhostLinkButton>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {DEMO_PROJECTS.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedDemo(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedDemo(project);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#57952D] hover:shadow-elevated"
              >
                <div>
                  <div className="relative flex h-40 items-center justify-between overflow-hidden bg-[#263238] p-6 text-white">
                    <div>
                      <span className="inline-block rounded-full bg-[#A6D957] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#263238]">
                        {project.badge}
                      </span>
                      <p className="mt-3 font-mono text-xs text-slate-300">
                        {project.category}
                      </p>
                    </div>
                    <svg
                      viewBox="0 0 80 80"
                      className="h-20 w-20 shrink-0 opacity-85 transition-transform duration-300 group-hover:scale-105"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect x="8" y="14" width="64" height="52" rx="6" stroke="#A6D957" strokeWidth="1.5" />
                      <line x1="8" y1="26" x2="72" y2="26" stroke="#A6D957" strokeOpacity="0.4" strokeWidth="1.5" />
                      <rect x="16" y="34" width="22" height="22" rx="3" fill={project.accentColor} fillOpacity="0.6" />
                      <line x1="44" y1="38" x2="64" y2="38" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
                      <line x1="44" y1="46" x2="60" y2="46" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-[#263238] transition-colors group-hover:text-[#57952D]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#E5E7EB] px-6 py-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#F4F8F1] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#57952D]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#57952D]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CAREERS PREVIEW (CLEAN SPLIT) */}
      <section className="border-t border-[#E5E7EB] bg-[#F8FAFC] py-14 sm:py-16">
        <div className="fluid-container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <SectionEyebrow label="Careers at Kadamba" />
            <h2 className="fluid-h2 mt-2 font-display font-bold text-[#263238]">
              Grow Your Craft With Us
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B] sm:text-base">
              We are looking for thoughtful engineers, AI practitioners, and product designers who
              care deeply about clean architecture and meaningful software.
            </p>
          </div>
          <PrimaryButton to="/careers" className="w-full shrink-0 sm:w-auto">
            Explore Open Roles
          </PrimaryButton>
        </div>
      </section>

      {/* 11. CONTACT CTA (FULL-BLEED BRAND BAND) */}
      <section className="bg-[#57952D] py-16 text-white sm:py-20">
        <div className="fluid-container text-center">
          <div className="mx-auto max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#A6D957]">
              {COMPANY.concept}
            </p>
            <h2 className="fluid-h2 mt-3 font-display font-extrabold text-white">
              Have an Idea? Let’s Build Something Meaningful.
            </h2>
            <p className="mt-4 text-base text-white/85 sm:text-lg">
              Tell us about your vision, timeline, or technical challenge. Our team in Hyderabad
              will respond promptly to schedule an introductory conversation.
            </p>
            <div className="mt-8 flex justify-center pb-6">
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#263238] px-8 py-3 text-sm font-semibold text-white shadow-elevated transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#263238] sm:w-auto"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Demonstration Project Modal */}
      <Dialog
        open={!!selectedDemo}
        onClose={() => setSelectedDemo(null)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { m: { xs: 1.5, sm: 3 }, width: '100%', maxHeight: '90svh', borderRadius: 3 },
        }}
      >
        {selectedDemo && (
          <DialogContent className="p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-[#F4F8F1] px-3 py-1 text-xs font-semibold text-[#57952D]">
                  {selectedDemo.badge} · {selectedDemo.category}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#263238] sm:text-2xl">
                  {selectedDemo.title}
                </h3>
              </div>
              <IconButton
                onClick={() => setSelectedDemo(null)}
                size="small"
                aria-label="Close modal"
                sx={{ minWidth: 40, minHeight: 40 }}
              >
                <X className="h-5 w-5" />
              </IconButton>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
              {selectedDemo.details}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {selectedDemo.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-[#F8FAFC] px-3 py-1 font-mono text-xs text-[#263238]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-7">
              <PrimaryButton to="/contact" className="w-full">
                Discuss a Similar Solution
              </PrimaryButton>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
