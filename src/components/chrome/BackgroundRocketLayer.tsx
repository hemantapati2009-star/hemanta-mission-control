import React, { useEffect, useState } from 'react';

export const BackgroundRocketLayer: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [vh, setVh] = useState(900);

  useEffect(() => {
    const update = () => {
      setScrollY(window.scrollY);
      setVh(window.innerHeight || 900);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Scroll journey:
  // 0px - 180px: silent dark atmosphere behind Hero portraits
  // 180px - 650px: rocket appears from lower horizon & ignites
  // 650px - 1900px: rocket lifts off cleanly through the background
  const appearProgress = Math.max(0, Math.min(1, (scrollY - 120) / 360));
  const liftoffProgress = Math.max(0, Math.min(1, (scrollY - 480) / (vh * 1.45)));
  const fadeOut = Math.max(0, Math.min(1, 1 - (scrollY - vh * 1.75) / 380));

  const layerOpacity = appearProgress * fadeOut;
  if (layerOpacity <= 0.01) return null;

  const translateY = (1 - liftoffProgress) * 42 - liftoffProgress * 92; // vh units
  const plumeScale = 0.25 + Math.min(1, appearProgress * 0.4 + liftoffProgress * 0.95);
  const glowOpacity = Math.min(0.65, appearProgress * 0.5 * (1 - liftoffProgress * 0.7));

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      style={{ opacity: layerOpacity }}
      aria-hidden="true"
    >
      {/* Subtle Mercedes-style wide radial ignition wash along lower edge */}
      <div
        className="absolute inset-x-0 bottom-[-10%] h-[55vh]"
        style={{
          opacity: glowOpacity,
          background:
            'radial-gradient(ellipse 55% 60% at 72% 95%, rgba(252,61,33,0.28) 0%, rgba(217,155,38,0.12) 42%, transparent 72%)',
        }}
      />

      {/* Ascending Launch Vehicle Silhouette in Right-Center Background */}
      <div
        className="absolute right-[6%] sm:right-[10%] lg:right-[14%] bottom-0 w-44 sm:w-56 md:w-64 opacity-45"
        style={{
          transform: `translate3d(0, ${translateY}vh, 0)`,
          willChange: 'transform',
        }}
      >
        <svg viewBox="0 0 240 460" className="w-full h-auto overflow-visible" fill="none">
          <defs>
            <linearGradient id="bgRocketHull" x1="120" y1="20" x2="120" y2="310" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F3F4F6" stopOpacity="0.92" />
              <stop offset="70%" stopColor="#64748B" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#1E293B" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="bgPlume" x1="120" y1="308" x2="120" y2="460" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.95" />
              <stop offset="30%" stopColor="#FC3D21" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#FC3D21" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Engine Exhaust Plume */}
          <g
            style={{
              transformOrigin: '120px 308px',
              transform: `scaleY(${plumeScale})`,
            }}
            className="plume-flicker"
          >
            <path d="M98 308 C88 370 106 425 120 456 C134 425 152 370 142 308 Z" fill="url(#bgPlume)" />
          </g>

          {/* Twin Side Boosters */}
          <path d="M84 152 L91 132 L98 152 L98 300 L84 300 Z" fill="#334155" fillOpacity="0.55" />
          <path d="M142 152 L149 132 L156 152 L156 300 L142 300 Z" fill="#334155" fillOpacity="0.55" />

          {/* Main Core Body */}
          <path
            d="M120 20 C134 50 141 86 140 300 L100 300 C99 86 106 50 120 20 Z"
            fill="url(#bgRocketHull)"
          />
          <path d="M120 20 C129 40 135 60 137 78 L103 78 C105 60 111 40 120 20 Z" fill="#FC3D21" fillOpacity="0.78" />
        </svg>
      </div>
    </div>
  );
};
