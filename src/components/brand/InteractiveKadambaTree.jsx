import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import kadambaTreeOnly from '../../assets/kadamba-tree-only.png';

export const TREE_SECTIONS = [
  {
    key: 'roots',
    label: 'Roots',
    eyebrow: 'Foundation & Engineering Core',
    title: 'Strong Roots · Engineering Foundations',
    description:
      'Clean, modular codebases, security-first APIs, and resilient cloud architectures that give your digital products long-term stability.',
    highlights: ['Clean Architecture', 'Security-First APIs', 'Scalable Cloud Core'],
  },
  {
    key: 'branches',
    label: 'Branches',
    eyebrow: 'Services & Technology',
    title: 'Agile Branches · Technology & Teams',
    description:
      'Ten specialized engineering and consulting practices—spanning web, mobile, SaaS, DevOps, and applied AI—delivered by dedicated teams.',
    highlights: ['10 Core Services', 'Full-Stack & AI Teams', 'Cloud & DevOps'],
  },
  {
    key: 'leaves',
    label: 'Leaves',
    eyebrow: 'Creativity & Growth',
    title: 'Fresh Leaves · Innovation & Opportunity',
    description:
      'Human-centered UI/UX design, intelligent automation, and new digital experiences that unlock measurable business growth.',
    highlights: ['UI/UX Craftsmanship', 'Applied Generative AI', 'Business Growth'],
  },
];

export default function InteractiveKadambaTree({ activeKey, onSelect }) {
  const shouldReduceMotion = useReducedMotion();
  const activeSection =
    TREE_SECTIONS.find((s) => s.key === activeKey) || TREE_SECTIONS[0];

  const isRoots = activeKey === 'roots';
  const isBranches = activeKey === 'branches';
  const isLeaves = activeKey === 'leaves';

  return (
    <div className="w-full">
      {/* Official Kadamba Logo Tree Symbol with Subtle Non-Distorting Region Highlights */}
      <div className="relative mx-auto my-3 flex max-w-[300px] items-center justify-center sm:max-w-[330px]">
        {/* Leaves Canopy Subtle Highlight */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: isLeaves ? 0.85 : 0,
            scale: isLeaves && !shouldReduceMotion ? 1.05 : 0.92,
          }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-x-3 top-0 h-28 rounded-full bg-[#A6D957]/35 blur-2xl"
        />

        {/* Branches Subtle Highlight */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: isBranches ? 0.85 : 0,
            scale: isBranches && !shouldReduceMotion ? 1.05 : 0.92,
          }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="pointer-events-none absolute left-[18%] right-[8%] top-[28%] h-20 rounded-full bg-[#79B83B]/30 blur-2xl"
        />

        {/* Roots / Lower Trunk Subtle Green Glow */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: isRoots ? 0.9 : 0,
            scale: isRoots && !shouldReduceMotion ? 1.06 : 0.92,
          }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="pointer-events-none absolute bottom-0 inset-x-4 h-16 rounded-full bg-[#57952D]/30 blur-2xl"
        />

        {/* Actual Extracted Natural Kadamba Tree Asset (No K, Transparent PNG) */}
        <img
          src={kadambaTreeOnly}
          alt="Kadamba Software Private Limited Natural Tree"
          loading="eager"
          decoding="async"
          className="relative z-10 h-48 w-auto select-none object-contain sm:h-56"
        />

        {/* Accessible Clickable Region Overlays matching Leaves, Branches & Roots */}
        <button
          type="button"
          onClick={() => onSelect('leaves')}
          aria-label="Highlight Leaves: Innovation and Opportunity"
          className="absolute inset-x-4 top-0 z-20 h-[36%] cursor-pointer rounded-t-full bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#57952D]"
        />
        <button
          type="button"
          onClick={() => onSelect('branches')}
          aria-label="Highlight Branches: Services and Technology"
          className="absolute inset-x-6 top-[36%] z-20 h-[28%] cursor-pointer bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#57952D]"
        />
        <button
          type="button"
          onClick={() => onSelect('roots')}
          aria-label="Highlight Roots: Engineering Foundations"
          className="absolute inset-x-4 bottom-0 z-20 h-[36%] cursor-pointer rounded-b-xl bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#57952D]"
        />
      </div>

      {/* Three Interactive Controls: Roots | Branches | Leaves */}
      <div
        role="tablist"
        aria-label="Kadamba Tree Pillars"
        className="mt-4 grid grid-cols-3 gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8FAFC] p-1"
      >
        {TREE_SECTIONS.map((section) => {
          const active = activeKey === section.key;
          return (
            <button
              key={section.key}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`tree-panel-${section.key}`}
              onClick={() => onSelect(section.key)}
              className={`relative min-h-[40px] rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#57952D] sm:text-sm ${
                active ? 'text-white' : 'text-[#64748B] hover:text-[#263238]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="hero-pillar-bg"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#57952D] shadow-greenGlow"
                />
              )}
              <span className="relative z-10">{section.label}</span>
            </button>
          );
        })}
      </div>

      {/* Smoothly Emerging Information Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection.key}
          id={`tree-panel-${activeSection.key}`}
          role="tabpanel"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 border-l-2 border-[#57952D] pl-4"
        >
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#57952D]">
            {activeSection.eyebrow}
          </p>
          <h3 className="mt-1 font-display text-base font-bold text-[#263238]">
            {activeSection.title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#64748B] sm:text-sm">
            {activeSection.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {activeSection.highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#A6D957]/60 bg-[#F4F8F1] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#57952D]"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
