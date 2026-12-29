import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle organic wave transition between sections (solid green/white identity, zero heavy gradients).
 */
export function OrganicDivider({ flip = false, fill = '#F8FAFC', className = '' }) {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-full sm:h-10 md:h-12"
        preserveAspectRatio="none"
      >
        <path
          d="M0 56H1440V18C1220 48 980 6 720 26C460 46 220 8 0 30V56Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

const LEAF_CLUSTERS = [
  // Deep shadow canopy layer (#3E6E1E)
  { x: 112, y: 116, r: 26, fill: '#3E6E1E', op: 0.9 },
  { x: 208, y: 118, r: 25, fill: '#3E6E1E', op: 0.9 },
  { x: 160, y: 84, r: 30, fill: '#3E6E1E', op: 0.92 },
  { x: 135, y: 92, r: 24, fill: '#3E6E1E', op: 0.88 },
  { x: 188, y: 94, r: 24, fill: '#3E6E1E', op: 0.88 },
  // Mid-canopy primary Kadamba green (#57952D)
  { x: 96, y: 128, r: 22, fill: '#57952D', op: 0.95 },
  { x: 224, y: 128, r: 22, fill: '#57952D', op: 0.95 },
  { x: 124, y: 108, r: 25, fill: '#57952D', op: 0.96 },
  { x: 196, y: 108, r: 25, fill: '#57952D', op: 0.96 },
  { x: 160, y: 104, r: 28, fill: '#57952D', op: 0.96 },
  { x: 160, y: 66, r: 24, fill: '#57952D', op: 0.95 },
  { x: 136, y: 74, r: 20, fill: '#57952D', op: 0.92 },
  { x: 184, y: 74, r: 20, fill: '#57952D', op: 0.92 },
  // Sunlit accent foliage (#79B83B)
  { x: 106, y: 112, r: 17, fill: '#79B83B', op: 0.92 },
  { x: 214, y: 112, r: 17, fill: '#79B83B', op: 0.92 },
  { x: 146, y: 86, r: 19, fill: '#79B83B', op: 0.94 },
  { x: 176, y: 86, r: 19, fill: '#79B83B', op: 0.94 },
  { x: 160, y: 56, r: 18, fill: '#79B83B', op: 0.95 },
  { x: 130, y: 122, r: 16, fill: '#79B83B', op: 0.9 },
  { x: 190, y: 122, r: 16, fill: '#79B83B', op: 0.9 },
];

const POINTED_LEAVES = [
  { x: 84, y: 114, rot: -38, s: 1.0, fill: '#A6D957' },
  { x: 102, y: 88, rot: -24, s: 1.1, fill: '#A6D957' },
  { x: 128, y: 62, rot: -14, s: 1.05, fill: '#A6D957' },
  { x: 158, y: 42, rot: 4, s: 1.15, fill: '#A6D957' },
  { x: 190, y: 60, rot: 22, s: 1.05, fill: '#A6D957' },
  { x: 218, y: 86, rot: 32, s: 1.1, fill: '#A6D957' },
  { x: 236, y: 114, rot: 46, s: 1.0, fill: '#A6D957' },
  { x: 144, y: 102, rot: -12, s: 0.95, fill: '#A6D957' },
  { x: 176, y: 100, rot: 16, s: 0.95, fill: '#A6D957' },
  { x: 114, y: 134, rot: -48, s: 0.9, fill: '#79B83B' },
  { x: 206, y: 134, rot: 48, s: 0.9, fill: '#79B83B' },
  { x: 160, y: 74, rot: -6, s: 1.0, fill: '#A6D957' },
];

/**
 * Lush, realistic organic Kadamba tree illustration with tapered trunk, spreading roots,
 * natural boughs, and multi-layered foliage canopy.
 */
export function TreeCanopyIllustration({ className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 320 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
      transition={
        shouldReduceMotion
          ? undefined
          : { duration: 7, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      <defs>
        <linearGradient id="kadamba-trunk-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3B2A1E" />
          <stop offset="55%" stopColor="#5C402C" />
          <stop offset="100%" stopColor="#3E2B1D" />
        </linearGradient>
        <radialGradient id="kadamba-ground-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#57952D" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#57952D" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft Ground Shadow */}
      <ellipse cx="160" cy="244" rx="88" ry="12" fill="url(#kadamba-ground-shadow)" />

      {/* Organic Tapered Trunk & Spreading Roots */}
      <path
        d="M150 132 C152 170 148 205 138 228 C126 238 106 242 94 244 C112 243 130 241 144 236 C150 242 154 246 156 249 C158 244 161 239 164 236 C176 241 196 244 224 244 C206 240 188 236 178 226 C170 205 168 170 170 132 Z"
        fill="url(#kadamba-trunk-grad)"
      />
      {/* Subtle Center Tap Root */}
      <path
        d="M156 232 C158 240 160 246 160 250 C162 245 164 239 165 232 Z"
        fill="#4A3323"
      />

      {/* Natural Spreading Branches */}
      <path
        d="M156 156 C138 142 118 134 102 126"
        stroke="#4D3626"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M164 152 C182 138 202 130 218 124"
        stroke="#4D3626"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M158 140 C148 118 138 102 128 86"
        stroke="#4D3626"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M162 138 C174 116 184 100 194 84"
        stroke="#4D3626"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M160 134 C160 112 160 92 160 72"
        stroke="#4D3626"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Layered Organic Foliage Canopy */}
      {LEAF_CLUSTERS.map((c, idx) => (
        <circle key={idx} cx={c.x} cy={c.y} r={c.r} fill={c.fill} fillOpacity={c.op} />
      ))}

      {/* Crisp Pointed Leaf Accents */}
      {POINTED_LEAVES.map((leaf, idx) => (
        <g
          key={idx}
          transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.s})`}
        >
          <path
            d="M0 -11 C5 -6 6 3 0 9 C-6 3 -5 -6 0 -11 Z"
            fill={leaf.fill}
            fillOpacity="0.92"
          />
          <path
            d="M0 -8 L0 7"
            stroke="#3E6E1E"
            strokeOpacity="0.35"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </g>
      ))}
    </motion.svg>
  );
}
