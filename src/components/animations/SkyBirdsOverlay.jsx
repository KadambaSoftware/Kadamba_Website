import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const MAX_ACTIVE_BIRDS = 5;

function GreenBirdSvg({ size = 26, flapDuration = '0.68s', facingRight = true, isCursor = false }) {
  return (
    <svg
      width={size}
      height={size * 0.72}
      viewBox="0 0 36 26"
      fill="none"
      style={{
        transform: facingRight ? 'scaleX(1)' : 'scaleX(-1)',
        filter: isCursor ? 'drop-shadow(0 2px 4px rgba(38, 50, 56, 0.22))' : 'none',
      }}
    >
      {/* Natural Flapping Green Wings */}
      <g
        className="animate-bird-wings"
        style={{ '--flap-duration': flapDuration }}
      >
        <path
          d="M17.5 14.5C14 9 8.2 4.8 2 4.2C6.8 7.3 11.4 11.2 14.8 15C15.7 15.4 16.8 15.2 17.5 14.5Z"
          fill="#79B83B"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="0.6"
        />
        <path
          d="M18.3 14.5C21.8 8.4 27.8 4.4 34 4C29.2 7 24.5 11 20.9 15C20 15.4 19 15.2 18.3 14.5Z"
          fill="#57952D"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="0.6"
        />
      </g>
      {/* Slender Green Bird Body, Head, Beak & Tail */}
      <path
        d="M13.2 15.6C16 14.4 19.8 14.4 23.2 15.6C24.8 16.1 26.2 15.5 27.4 15.2L25.4 16.8C24.4 17.4 22.8 17.7 21.2 17.7C18.5 17.8 15.8 17.4 12.2 16.6L9.6 17.8L11.3 15.9L9.6 14.6L13.2 15.6Z"
        fill="#57952D"
        stroke="#FFFFFF"
        strokeOpacity="0.7"
        strokeWidth="0.6"
      />
      {/* Subtle Beak Accent */}
      <path d="M25.6 15.4L28.2 15.1L25.9 16.4Z" fill="#A6D957" />
    </svg>
  );
}

function createBird({ x, y, direction }) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const goingRight = direction === 'right';
  const distanceX = (goingRight ? 1 : -1) * (180 + Math.random() * 150);
  const distanceY = -(90 + Math.random() * 130);
  const size = 22 + Math.random() * 7;
  const duration = 2.2 + Math.random() * 1.0;
  const flapDuration = (0.48 + Math.random() * 0.2).toFixed(2);
  const tiltDeg = goingRight ? -12 - Math.random() * 8 : 12 + Math.random() * 8;

  return {
    id,
    startX: x,
    startY: y,
    endX: x + distanceX,
    endY: y + distanceY,
    goingRight,
    size,
    duration,
    flapDuration: `${flapDuration}s`,
    tiltDeg,
    opacity: 0.92,
  };
}

/**
 * Green Bird Cursor & Tap-to-Fly Sky Animation:
 * - Desktop: Replaces the pointer with a smooth green bird cursor.
 *   Clicking/tapping launches a green bird into flight from the cursor.
 * - Mobile / Touch: Tapping anywhere launches a green bird into flight,
 *   plus occasional gentle sky birds.
 * - Respects prefers-reduced-motion and never blocks interactions.
 */
export default function SkyBirdsOverlay() {
  const shouldReduceMotion = useReducedMotion();
  const [birds, setBirds] = useState([]);
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorFacingRight, setCursorFacingRight] = useState(true);
  const [cursorRespawnKey, setCursorRespawnKey] = useState(0);

  const cursorElRef = useRef(null);
  const lastXRef = useRef(null);
  const facingRightRef = useRef(true);

  useEffect(() => {
    if (shouldReduceMotion) {
      document.body.classList.remove('bird-cursor-active');
      setBirds([]);
      setCursorVisible(false);
      return;
    }

    const finePointerQuery = window.matchMedia('(pointer: fine)');
    const isFine = finePointerQuery.matches && window.innerWidth >= 768;
    setIsDesktopPointer(isFine);

    const spawnBird = (birdConfig) => {
      setBirds((prev) => {
        const next = prev.length >= MAX_ACTIVE_BIRDS ? prev.slice(1) : prev;
        return [...next, birdConfig];
      });
    };

    const handlePointerDown = (e) => {
      const { clientX, clientY } = e;
      const direction =
        isFine
          ? facingRightRef.current
            ? 'right'
            : 'left'
          : Math.random() > 0.45
            ? 'right'
            : 'left';

      spawnBird(
        createBird({
          x: clientX - 12,
          y: clientY - 10,
          direction,
        })
      );

      if (isFine) {
        setCursorRespawnKey((k) => k + 1);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    if (isFine) {
      document.body.classList.add('bird-cursor-active');

      const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        if (cursorElRef.current) {
          cursorElRef.current.style.transform = `translate3d(${clientX - 13}px, ${clientY - 10}px, 0)`;
        }
        setCursorVisible(true);

        if (lastXRef.current !== null && Math.abs(clientX - lastXRef.current) > 3) {
          const nextRight = clientX >= lastXRef.current;
          if (nextRight !== facingRightRef.current) {
            facingRightRef.current = nextRight;
            setCursorFacingRight(nextRight);
          }
        }
        lastXRef.current = clientX;
      };

      const handleMouseLeave = () => setCursorVisible(false);

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        document.body.classList.remove('bird-cursor-active');
        window.removeEventListener('pointerdown', handlePointerDown);
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
      };
    }

    // Mobile / Touch: also trigger an occasional gentle green sky bird
    const spawnMobileBird = () => {
      if (document.hidden) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const goingRight = Math.random() > 0.45;
      const startX = goingRight ? vw * 0.1 + Math.random() * (vw * 0.25) : vw * 0.65 + Math.random() * (vw * 0.22);
      const startY = vh * 0.2 + Math.random() * (vh * 0.4);

      spawnBird(
        createBird({
          x: startX,
          y: startY,
          direction: goingRight ? 'right' : 'left',
        })
      );
    };

    const initialTimer = setTimeout(spawnMobileBird, 3500);
    const intervalId = setInterval(spawnMobileBird, 7500);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      clearTimeout(initialTimer);
      clearInterval(intervalId);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Desktop Green Bird Cursor */}
      {isDesktopPointer && (
        <div
          ref={cursorElRef}
          style={{
            position: 'fixed',
            left: 0,
            top: 0,
            opacity: cursorVisible ? 1 : 0,
            transition: 'opacity 150ms ease',
            willChange: 'transform',
          }}
        >
          <motion.div
            key={cursorRespawnKey}
            initial={cursorRespawnKey > 0 ? { scale: 0.35, opacity: 0.3 } : { scale: 1, opacity: 1 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="animate-bird-bob"
          >
            <GreenBirdSvg
              size={28}
              flapDuration="0.95s"
              facingRight={cursorFacingRight}
              isCursor
            />
          </motion.div>
        </div>
      )}

      {/* Flying Green Birds Released on Click / Tap */}
      <AnimatePresence>
        {birds.map((bird) => (
          <motion.div
            key={bird.id}
            initial={{
              x: bird.startX,
              y: bird.startY,
              opacity: 0.95,
              scale: 0.95,
              rotate: bird.tiltDeg,
            }}
            animate={{
              x: bird.endX,
              y: bird.endY,
              opacity: [0.95, bird.opacity, bird.opacity, 0],
              scale: [0.95, 1.05, 0.88, 0.72],
              rotate: bird.tiltDeg * 0.55,
            }}
            transition={{
              duration: bird.duration,
              ease: [0.22, 0.61, 0.36, 1],
              times: [0, 0.2, 0.75, 1],
            }}
            onAnimationComplete={() => {
              setBirds((prev) => prev.filter((item) => item.id !== bird.id));
            }}
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              willChange: 'transform, opacity',
            }}
          >
            <div className="animate-bird-bob">
              <GreenBirdSvg
                size={bird.size}
                flapDuration={bird.flapDuration}
                facingRight={bird.goingRight}
              />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
