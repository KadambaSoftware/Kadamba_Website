import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { useScrolled } from '../../hooks/useScrollPosition';

export default function BackToTop() {
  const { pathname } = useLocation();
  const scrolledPastThreshold = useScrolled(420);
  const [footerVisible, setFooterVisible] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') {
      setFooterVisible(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  const visible = scrolledPastThreshold && !footerVisible;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#263238] shadow-elevated transition-colors hover:bg-[#57952D] hover:text-white sm:right-6"
        >
          {/* Circular Green Scroll-Progress Border */}
          <svg
            viewBox="0 0 48 48"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="2.5"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="#57952D"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ pathLength: progress }}
              className="transition-colors group-hover:stroke-[#A6D957]"
            />
          </svg>
          <ArrowUp className="relative z-10 h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
