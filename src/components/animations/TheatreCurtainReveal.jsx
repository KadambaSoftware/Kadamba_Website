import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import kadambaFooterLogo from '../../assets/KadambaLogoFooter.png';

const SLOW_CURTAIN_EASE = [0.45, 0, 0.2, 1];

export default function TheatreCurtainReveal() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }

    // Lock body scroll while curtain is active
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Branded intro moment, then hoist curtain slowly from bottom to top
    const openTimer = setTimeout(() => {
      setOpening(true);
    }, 1050);

    // Unmount overlay cleanly after slow-motion rise completes
    const doneTimer = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setVisible(false);
    }, 3450);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [shouldReduceMotion]);

  if (!visible || shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-auto fixed inset-0 z-[120] overflow-hidden"
      style={{ perspective: '1400px' }}
    >
      {/* Rising Bottom-to-Top Velvet Stage Curtain */}
      <motion.div
        initial={{ y: '0%', scaleY: 1, rotateX: 0 }}
        animate={
          opening
            ? { y: '-125%', scaleY: 0.9, rotateX: 6 }
            : { y: '0%', scaleY: 1, rotateX: 0 }
        }
        transition={{ duration: 2.35, ease: SLOW_CURTAIN_EASE }}
        style={{ transformOrigin: 'top center' }}
        className="curtain-velvet-stage relative flex h-full w-full flex-col items-center justify-center"
      >
        {/* Subtle depth lighting gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/25" />

        {/* Center Branded Spotlight & Logo Intro */}
        <AnimatePresence>
          {!opening && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none relative z-10 flex flex-col items-center px-6 text-center"
            >
              <div className="flex flex-col items-center rounded-2xl border border-[#A6D957]/40 bg-[#263238]/80 px-8 py-7 shadow-2xl backdrop-blur-sm sm:px-12 sm:py-9">
                <img
                  src={kadambaFooterLogo}
                  alt="Kadamba Software Private Limited"
                  className="h-14 w-auto object-contain sm:h-18 md:h-20"
                />
                <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A6D957] sm:text-xs">
                  Technology Rooted in Growth
                </p>

                {/* Sleek Branded Intro Progress Bar */}
                <div className="mt-5 h-[2px] w-40 overflow-hidden rounded-full bg-white/15 sm:w-48">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.95, ease: 'easeInOut' }}
                    style={{ transformOrigin: 'left' }}
                    className="h-full w-full bg-[#A6D957]"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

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
    </div>
  );
}
