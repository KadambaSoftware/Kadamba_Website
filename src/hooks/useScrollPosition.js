import { useState, useEffect } from 'react';

/**
 * Returns a boolean indicating whether window.scrollY exceeds threshold.
 * Only triggers a React re-render when the threshold is crossed.
 */
export function useScrolled(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const check = () => {
      const next = (window.scrollY || 0) > threshold;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [threshold]);

  return scrolled;
}
