import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import kadambaTreeImage from '../../assets/Symmetrical Lush Green Tree with Roots.png';

export const TREE_SECTIONS = [
  {
    key: 'roots',
    label: 'Roots',
    title: 'Strong Roots · Engineering Foundations',
    description:
      'Clean codebases, security-first APIs, and resilient cloud architecture built for long-term stability.',
    popupPosition: 'bottom-[13%] right-0',
    anchor: { x: 250, y: 258 },
    threadPath: 'M 250 258 L 296 244 L 328 244',
  },
  {
    key: 'branches',
    label: 'Branches',
    title: 'Agile Branches · Technology & Teams',
    description:
      'Specialized web, mobile, SaaS, DevOps, and AI engineering delivered by dedicated teams.',
    popupPosition: 'top-[39%] right-0',
    anchor: { x: 242, y: 152 },
    threadPath: 'M 242 152 L 292 132 L 324 132',
  },
  {
    key: 'leaves',
    label: 'Leaves',
    title: 'Fresh Leaves · Innovation & Opportunity',
    description:
      'Human-centered UI/UX, intelligent automation, and digital experiences that drive growth.',
    popupPosition: 'top-[6%] right-0',
    anchor: { x: 265, y: 58 },
    threadPath: 'M 265 58 L 300 32 L 330 32',
  },
];

export default function InteractiveKadambaTree({ activeKey, onSelect }) {
  const shouldReduceMotion = useReducedMotion();
  const activeSection =
    TREE_SECTIONS.find((s) => s.key === activeKey) || TREE_SECTIONS[0];

  return (
    <div className="w-full">
      {/* Symmetrical Lush Green Tree with Roots & Pop-out Callout Badge */}
      <div className="relative mx-auto my-2 flex max-w-[340px] items-center justify-center sm:max-w-[400px]">
        <img
          src={kadambaTreeImage}
          alt="Kadamba Software Private Limited Natural Tree"
          loading="eager"
          decoding="async"
          className="relative z-10 h-56 w-auto select-none object-contain sm:h-64 lg:h-72"
        />

        {/* Animated Connector Thread & Pop-out Text Badge */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection.key}
            className="pointer-events-none absolute inset-0 z-30"
          >
            {/* SVG Thread Connecting Tree Region to Popup */}
            <svg
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full overflow-visible"
            >
              {/* Anchor Dot on the Tree */}
              <motion.circle
                cx={activeSection.anchor.x}
                cy={activeSection.anchor.y}
                r="4.5"
                fill="#57952D"
                stroke="#FFFFFF"
                strokeWidth="2"
                initial={shouldReduceMotion ? { scale: 1 } : { scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ duration: 0.2 }}
              />
              {/* Leader Thread Line */}
              <motion.path
                d={activeSection.threadPath}
                fill="none"
                stroke="#57952D"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                exit={{ pathLength: 0 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
              />
            </svg>

            {/* Pop-out Text Badge */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.78, x: -6 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.78, x: -4 }}
              transition={{ type: 'spring', stiffness: 380, damping: 24, delay: shouldReduceMotion ? 0 : 0.1 }}
              className={`absolute flex items-center gap-1.5 rounded-full border border-[#57952D] bg-white/95 px-3 py-1 shadow-md backdrop-blur-sm ${activeSection.popupPosition}`}
            >
              <span className="h-2 w-2 rounded-full bg-[#57952D]" />
              <span className="font-display text-xs font-bold tracking-wide text-[#263238]">
                {activeSection.label}
              </span>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Accessible Clickable Region Overlays matching Leaves, Branches & Roots */}
        <button
          type="button"
          onClick={() => onSelect('leaves')}
          aria-label="Select Leaves: Innovation and Opportunity"
          className="absolute inset-x-4 top-0 z-20 h-[36%] cursor-pointer rounded-t-full bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#57952D]"
        />
        <button
          type="button"
          onClick={() => onSelect('branches')}
          aria-label="Select Branches: Technology and Teams"
          className="absolute inset-x-6 top-[36%] z-20 h-[28%] cursor-pointer bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#57952D]"
        />
        <button
          type="button"
          onClick={() => onSelect('roots')}
          aria-label="Select Roots: Engineering Foundations"
          className="absolute inset-x-4 bottom-0 z-20 h-[36%] cursor-pointer rounded-b-xl bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#57952D]"
        />
      </div>

      {/* Three Interactive Controls: Roots | Branches | Leaves */}
      <div
        role="tablist"
        aria-label="Kadamba Tree Pillars"
        className="mt-4 grid grid-cols-3 gap-1.5 rounded-full border border-[#E5E7EB] bg-white p-1"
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

      {/* Smoothly Emerging Concise Information Panel */}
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
          <h3 className="font-display text-sm font-bold text-[#263238] sm:text-base">
            {activeSection.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#64748B] sm:text-sm">
            {activeSection.description}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
