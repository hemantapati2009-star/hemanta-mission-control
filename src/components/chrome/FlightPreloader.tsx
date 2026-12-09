import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FlightPreloaderProps {
  onComplete: () => void;
}

export const FlightPreloader: React.FC<FlightPreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setDone(true);
      onComplete();
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 14 + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 280);
      } else {
        setProgress(Math.floor(current));
      }
    }, 65);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => {
            setDone(true);
            onComplete();
          }}
          className="fixed inset-0 z-[200] bg-[#07090E] text-[#E6E8EC] flex flex-col justify-between p-6 sm:p-10 cursor-pointer select-none"
          aria-label="Flight computer power-on self test"
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.2em] text-[#94A3B8]">
            <span>LCC-39A // FLIGHT COMPUTER POST</span>
            <span className="text-[#34D399]">CLICK TO SKIP</span>
          </div>

          <div className="my-auto max-w-3xl">
            <div className="font-mono-tech text-xs text-[#FC3D21] tracking-[0.24em] mb-3">
              INITIALIZING TELEMETRY BUS // HP-01
            </div>
            <div className="font-display text-6xl sm:text-8xl font-bold tracking-tighter leading-none flex items-baseline gap-4">
              <span>{String(progress).padStart(3, '0')}</span>
              <span className="font-editorial italic text-4xl sm:text-6xl text-[#F59E0B] font-normal">
                % nominal
              </span>
            </div>

            <div className="mt-6 h-[2px] w-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#FC3D21] transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4 font-mono-tech text-[10px] tracking-widest text-[#94A3B8]">
              <span className={progress > 25 ? 'text-[#34D399]' : ''}>
                GNC_AVIONICS: {progress > 25 ? 'GO' : 'SYNC'}
              </span>
              <span className={progress > 60 ? 'text-[#34D399]' : ''}>
                IASC_EPHEMERIS: {progress > 60 ? 'GO' : 'LOAD'}
              </span>
              <span className={progress > 90 ? 'text-[#34D399]' : ''}>
                RANGE_SAFETY: {progress > 90 ? 'ARMED' : 'WAIT'}
              </span>
            </div>
          </div>

          <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[#94A3B8]/60 flex justify-between">
            <span>HEMANTA PATI // PORTFOLIO</span>
            <span>CLASS OF 2028 // CIRS</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
