import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const PrecisionReticle: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const sx = useSpring(mx, { stiffness: 360, damping: 32 });
  const sy = useSpring(my, { stiffness: 360, damping: 32 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduced.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      setInteractive(Boolean(target?.closest('a, button, input, textarea, [data-interactive="true"]')));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mx, my]);

  if (!enabled) return null;

  return (
    <motion.div
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{ opacity: visible ? 1 : 0, scale: interactive ? 1.45 : 1 }}
      transition={{ duration: 0.14 }}
      className="fixed top-0 left-0 pointer-events-none z-[180] select-none"
      aria-hidden="true"
    >
      {/* cirschool.org circular precision ring + subtle NASA orange lock dot */}
      <div
        className={`w-8 h-8 rounded-full border transition-colors duration-150 flex items-center justify-center ${
          interactive
            ? 'border-[#FC3D21] bg-[#FC3D21]/10'
            : 'border-white/45 mix-blend-difference'
        }`}
      >
        <span
          className={`w-1 h-1 rounded-full ${
            interactive ? 'bg-[#FC3D21]' : 'bg-white/80'
          }`}
        />
      </div>
    </motion.div>
  );
};
