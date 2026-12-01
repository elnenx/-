import { motion } from 'motion/react';

const STARS = [
  { top: '9%', right: '12%', size: 3, delay: 0, dur: 3.4 },
  { top: '14%', right: '28%', size: 2, delay: 0.8, dur: 4.1 },
  { top: '7%', right: '46%', size: 3.5, delay: 1.5, dur: 3.8 },
  { top: '18%', right: '62%', size: 2.5, delay: 0.4, dur: 4.5 },
  { top: '11%', right: '78%', size: 3, delay: 1.9, dur: 3.2 },
  { top: '22%', right: '89%', size: 2, delay: 1.1, dur: 4.0 },
  { top: '26%', right: '19%', size: 2.5, delay: 2.2, dur: 3.7 },
  { top: '16%', right: '37%', size: 2, delay: 0.3, dur: 4.6 },
];

const SAND_MOTES = [
  { top: '34%', delay: '0s', dur: '11s', size: 4, opacity: 0.55 },
  { top: '44%', delay: '-3s', dur: '14s', size: 3, opacity: 0.4 },
  { top: '52%', delay: '-6s', dur: '12s', size: 5, opacity: 0.45 },
  { top: '61%', delay: '-1.5s', dur: '15s', size: 3.5, opacity: 0.5 },
  { top: '69%', delay: '-8s', dur: '10.5s', size: 4, opacity: 0.6 },
  { top: '76%', delay: '-4.5s', dur: '13s', size: 3, opacity: 0.42 },
  { top: '40%', delay: '-9.2s', dur: '16s', size: 2.5, opacity: 0.35 },
  { top: '57%', delay: '-2.2s', dur: '11.8s', size: 4.5, opacity: 0.5 },
];

export function HeroDesertMotion() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Twinkling Desert Sky Stars */}
      {STARS.map((star, idx) => (
        <motion.span
          key={idx}
          style={{
            top: star.top,
            right: star.right,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.2, 0.95, 0.2], scale: [0.85, 1.25, 0.85] }}
          transition={{
            duration: star.dur,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-[#F3E5AB]"
        />
      ))}

      {/* Subtle Periodic Shooting Star across the Desert Night */}
      <span className="desert-shooting-star absolute top-[14%] right-[18%] h-[2px] w-24 rounded-full bg-gradient-to-l from-[#F3E5AB] via-[#FF6B2C]/70 to-transparent" />

      {/* Rotating Geometric Desert Sun & Sadu Orbital Rings */}
      <div className="absolute -top-12 left-[-8%] sm:left-[6%] h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] opacity-35">
        {/* Glowing Terracotta Sun Core */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-[28%] rounded-full bg-radial from-[#FF6B2C]/55 via-[#FFA500]/20 to-transparent blur-md"
        />

        {/* Rotating Sadu Sun Compass SVG */}
        <svg
          viewBox="0 0 240 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="desert-sun-spin h-full w-full"
        >
          <circle
            cx="120"
            cy="120"
            r="108"
            stroke="#F3E5AB"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle
            cx="120"
            cy="120"
            r="84"
            stroke="#FF6B2C"
            strokeOpacity="0.32"
            strokeWidth="1.2"
            strokeDasharray="12 6"
          />
          <rect
            x="120"
            y="36"
            width="118.8"
            height="118.8"
            transform="rotate(45 120 36)"
            stroke="#F3E5AB"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <rect
            x="120"
            y="52"
            width="96.2"
            height="96.2"
            transform="rotate(45 120 52)"
            stroke="#FF6B2C"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Drifting Wind & Golden Sand Motes */}
      {SAND_MOTES.map((mote, idx) => (
        <span
          key={idx}
          style={{
            top: mote.top,
            width: mote.size,
            height: mote.size,
            opacity: mote.opacity,
            animationDelay: mote.delay,
            animationDuration: mote.dur,
          }}
          className="desert-sand-mote absolute -left-8 rounded-full bg-[#F3E5AB] shadow-[0_0_8px_rgba(255,165,0,0.45)]"
        />
      ))}

      {/* Distant Rolling Desert Dunes Silhouettes + Wind Ribbons */}
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="desert-dune-glide absolute bottom-8 left-[-6%] w-[112%] h-[130px] sm:h-[180px] opacity-40"
      >
        <path
          d="M0 140C210 86 420 175 690 120C950 68 1190 155 1440 96V220H0V140Z"
          fill="#1B3156"
        />
        <path
          d="M0 165C260 125 510 198 820 148C1090 105 1290 165 1440 138"
          stroke="#FF6B2C"
          strokeOpacity="0.35"
          strokeWidth="1.6"
        />
      </svg>

      {/* Flowing Desert Breeze Wind Curves */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="desert-wind-flow absolute bottom-16 left-[-10%] w-[120%] h-[200px] opacity-25"
      >
        <path
          d="M-60 220C220 150 480 260 760 190C1040 120 1260 210 1520 145"
          stroke="#F3E5AB"
          strokeWidth="1.5"
          strokeDasharray="10 10"
        />
        <path
          d="M-40 265C260 210 540 295 860 230C1140 170 1320 245 1540 195"
          stroke="#FF6B2C"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

export function DesertWindStreams({
  variant = 'light',
}: {
  variant?: 'light' | 'dark';
}) {
  const strokePrimary = variant === 'light' ? '#FF6B2C' : '#F3E5AB';
  const strokeSecondary = variant === 'light' ? '#0F1E36' : '#FF6B2C';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Animated Sweeping Desert Dune Ribbons */}
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="desert-wind-flow absolute top-6 left-[-8%] w-[116%] h-[240px] opacity-[0.14]"
      >
        <path
          d="M-80 180C220 90 480 250 780 150C1060 55 1290 195 1520 120"
          stroke={strokePrimary}
          strokeWidth="2"
        />
        <path
          d="M-80 245C250 175 520 310 840 215C1130 130 1320 255 1520 185"
          stroke={strokeSecondary}
          strokeWidth="1.4"
          strokeDasharray="8 10"
        />
      </svg>

      {/* Bottom Rolling Dune Contour Motion */}
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="desert-dune-glide absolute bottom-0 left-[-6%] w-[112%] h-[130px] opacity-[0.12]"
      >
        <path
          d="M0 120C280 55 560 170 860 105C1140 45 1310 135 1440 95V220H0V120Z"
          fill={strokePrimary}
        />
      </svg>

      {/* Floating Golden Sand Particles */}
      {SAND_MOTES.slice(0, 5).map((mote, idx) => (
        <span
          key={idx}
          style={{
            top: `${16 + idx * 17}%`,
            width: mote.size + 1,
            height: mote.size + 1,
            opacity: variant === 'light' ? 0.35 : 0.42,
            animationDelay: mote.delay,
            animationDuration: `${12 + idx * 2}s`,
          }}
          className="desert-sand-mote absolute -left-6 rounded-full bg-[#FF6B2C]"
        />
      ))}
    </div>
  );
}
