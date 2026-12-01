import React from 'react';

export function SaduLogoIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="18"
        y="2.5"
        width="21.9"
        height="21.9"
        rx="2"
        transform="rotate(45 18 2.5)"
        stroke="#FF6B2C"
        strokeWidth="2.2"
      />
      <rect
        x="18"
        y="7.8"
        width="14.4"
        height="14.4"
        rx="1"
        transform="rotate(45 18 7.8)"
        stroke="#F3E5AB"
        strokeWidth="1.6"
      />
      <path
        d="M18 12.5L23.5 18L18 23.5L12.5 18L18 12.5Z"
        fill="#FF6B2C"
      />
      <circle cx="18" cy="18" r="1.8" fill="#0F1E36" />
    </svg>
  );
}

export function SaduDiamondSeparator({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 1L15 8L8 15L1 8L8 1Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 4.5L11.5 8L8 11.5L4.5 8L8 4.5Z" fill="currentColor" />
    </svg>
  );
}

export function SaduPatternOverlay({
  opacityClass = 'opacity-[0.06]',
  color = '#F3E5AB',
}: {
  opacityClass?: string;
  color?: string;
}) {
  const patternId = React.useId();
  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${opacityClass}`}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M28 4L52 28L28 52L4 28L28 4Z"
            fill="none"
            stroke={color}
            strokeWidth="1.2"
          />
          <path
            d="M28 13L43 28L28 43L13 28L28 13Z"
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
          <path d="M28 22L34 28L28 34L22 28L28 22Z" fill={color} />
          <path d="M0 0L8 0L0 8Z M56 0L48 0L56 8Z M0 56L8 56L0 48Z M56 56L48 56L56 48Z" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

export function SaduDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 py-2 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-l from-[#0F1E36]/20 to-transparent" />
      <svg
        width="88"
        height="16"
        viewBox="0 0 88 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 8L18 2L24 8L18 14L12 8Z" stroke="#FF6B2C" strokeWidth="1.4" />
        <path d="M32 8L44 1.5L56 8L44 14.5L32 8Z" stroke="#0F1E36" strokeWidth="1.4" />
        <path d="M40 8L44 4.5L48 8L44 11.5L40 8Z" fill="#FF6B2C" />
        <path d="M64 8L70 2L76 8L70 14L64 8Z" stroke="#FF6B2C" strokeWidth="1.4" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-r from-[#0F1E36]/20 to-transparent" />
    </div>
  );
}

export function DesertDunesTransition() {
  return (
    <div className="relative w-full overflow-hidden leading-none select-none pointer-events-none">
      <svg
        viewBox="0 0 1440 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[106%] -mr-[3%] h-[64px] sm:h-[96px] md:h-[118px] block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Back Terracotta Ridge */}
        <path
          d="M0 54C185 18 350 94 560 72C790 48 970 12 1210 48C1315 64 1390 66 1440 54V130H0V54Z"
          fill="#FF6B2C"
          fillOpacity="0.9"
          className="desert-dune-glide"
        />
        {/* Mid Warm Sand Wave */}
        <path
          d="M0 78C230 112 430 34 690 58C950 82 1170 28 1440 72V130H0V78Z"
          fill="#F3E5AB"
          className="animate-dune-slow"
        />
        {/* Foreground Vanilla Surface Transition */}
        <path
          d="M0 102C280 76 520 122 810 96C1060 74 1270 108 1440 90V130H0V102Z"
          fill="#FAF6EE"
        />
      </svg>
    </div>
  );
}
