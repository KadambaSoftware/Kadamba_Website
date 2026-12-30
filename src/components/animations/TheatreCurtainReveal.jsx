import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import kadambaTreeImage from '../../assets/K Logo.png';

const SLOW_CURTAIN_EASE = [0.45, 0, 0.2, 1];

export default function TheatreCurtainReveal() {
  const shouldReduceMotion = useReducedMotion();
  // Phases: 'loading' (white bg + tree + circle) -> 'curtain' (white fades out) -> 'opening' (curtain lifts) -> 'done'
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    if (shouldReduceMotion) {
      setPhase('done');
      return;
    }

    // Lock body scroll while preloader and curtain are active
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // 1. Finish circular loading on white background, then fade to reveal the curtain
    const curtainTimer = setTimeout(() => {
      setPhase('curtain');
    }, 1200);

    // 2. After white loader fades out, hoist the curtain open
    const openTimer = setTimeout(() => {
      setPhase('opening');
    }, 1550);

    // 3. Unmount overlay cleanly after curtain finishes opening
    const doneTimer = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setPhase('done');
    }, 3550);

    return () => {
      clearTimeout(curtainTimer);
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [shouldReduceMotion]);

  if (phase === 'done' || shouldReduceMotion) return null;

  const isOpening = phase === 'opening';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-auto fixed inset-0 z-[120] overflow-hidden"
      style={{ perspective: '1400px' }}
    >
      {/* Phase 2: Rising Bottom-to-Top Velvet Stage Curtain */}
      <motion.div
        initial={{ y: '0%', scaleY: 1, rotateX: 0 }}
        animate={
          isOpening
            ? { y: '-125%', scaleY: 0.9, rotateX: 6 }
            : { y: '0%', scaleY: 1, rotateX: 0 }
        }
        transition={{ duration: 2.0, ease: SLOW_CURTAIN_EASE }}
        style={{ transformOrigin: 'top center' }}
        className="curtain-velvet-stage relative z-10 flex h-full w-full flex-col items-center justify-center"
      >
        {/* Subtle depth lighting gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/25" />

        {/* Deep Curved Scalloped Draped Bottom Hem */}
        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-full -mt-px h-20 w-full sm:h-28 md:h-32"
        >
          <defs>
            <linearGradient id="curtain-hem-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#57952D" />
              <stop offset="100%" stopColor="#3E6E1E" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,18 Q1260,126 1080,18 Q900,126 720,18 Q540,126 360,18 Q180,126 0,18 Z"
            fill="url(#curtain-hem-grad)"
          />
          <path
            d="M0,18 Q180,126 360,18 Q540,126 720,18 Q900,126 1080,18 Q1260,126 1440,18"
            fill="none"
            stroke="#A6D957"
            strokeOpacity="0.7"
            strokeWidth="4"
          />
        </svg>
      </motion.div>

      {/* Phase 1: White Background Preloader with Centered Tree & Circular Loader */}
      <AnimatePresence>
        {phase === 'loading' && (
          <motion.div
            key="white-preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white px-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52"
            >
              {/* Circular Track & Animated Progress Ring */}
              <svg
                viewBox="0 0 180 180"
                className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="82"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="4"
                />
                <motion.circle
                  cx="90"
                  cy="90"
                  r="82"
                  fill="none"
                  stroke="#57952D"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, ease: 'easeInOut' }}
                />
              </svg>

              {/* Rotating Accent Arc */}
              <svg
                viewBox="0 0 180 180"
                className="pointer-events-none absolute inset-0 h-full w-full animate-spin"
                style={{ animationDuration: '1.4s' }}
              >
                <circle
                  cx="90"
                  cy="90"
                  r="74"
                  fill="none"
                  stroke="#A6D957"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="70 395"
                />
              </svg>

              {/* Centered Symmetrical Lush Green Tree with Roots */}
              <div className="relative z-10 flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-white p-3 sm:h-36 sm:w-36">
                <img
                  src={kadambaTreeImage}
                  alt="Kadamba Software"
                  className="h-full w-full object-contain"
                />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#57952D] sm:text-xs"
            >
              Technology Rooted in Growth
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
