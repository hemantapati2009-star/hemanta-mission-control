import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Mail, Linkedin } from 'lucide-react';
import { useMissionScroll } from './SmoothScrollProvider';
import { MISSION_MANIFEST } from '../../data/missionManifest';
import { telemetryAudio } from '../../utils/telemetryAudio';

interface FullScreenMissionOverlayProps {
  open: boolean;
  activeStage: string;
  onClose: () => void;
}

const STAGES = [
  { id: 'launchpad', code: '00', title: 'Dual Portrait', subtitle: 'Podium × Stage Reveal' },
  { id: 'manifesto', code: '01', title: 'Profile & Stats', subtitle: 'Background Ascent & Bio' },
  { id: 'payload-bay', code: '02', title: 'Selected Missions', subtitle: 'Research, IASC & AARM' },
  { id: 'field-deck', label: '03', code: '03', title: 'Field Deck', subtitle: 'CIRS, TED-Ed & Prototyping' },
  { id: 'optics-strip', code: '04', title: '100 Frames', subtitle: 'Dissolving Optics Wall' },
  { id: 'flight-log', code: '05', title: 'Career & Honours', subtitle: '47 Verified Citations' },
  { id: 'dsn-comms', code: '06', title: 'Education & Contact', subtitle: 'Academic Path & Uplink' },
];

export const FullScreenMissionOverlay: React.FC<FullScreenMissionOverlayProps> = ({
  open,
  activeStage,
  onClose,
}) => {
  const { scrollToId } = useMissionScroll();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[160] bg-[#07090E]/97 backdrop-blur-2xl text-[#E6E8EC] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mission stage directory"
        >
          {/* Faint orbital topographic rings in background (landonorris.com texture) */}
          <div className="pointer-events-none fixed inset-0 bg-orbital-grid opacity-50" />

          <div className="relative z-10 max-w-6xl mx-auto min-h-screen px-6 sm:px-10 py-6 flex flex-col justify-between">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="font-mono-tech text-xs tracking-[0.22em] text-[#94A3B8]">
                MISSION DIRECTORY // <span className="text-[#FC3D21]">LCC-39A</span>
              </div>
              <button
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-xs font-mono-tech hover:border-[#FC3D21] hover:text-[#FC3D21] transition-colors cursor-pointer"
              >
                <span>CLOSE</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Stacked Large-Scale Stage Links with SVG Active Trajectory Strike */}
            <nav className="my-5 divide-y divide-white/10">
              {STAGES.map((stage) => {
                const isCurrent = activeStage === stage.id;
                return (
                  <button
                    key={stage.id}
                    onClick={() => {
                      telemetryAudio.beep(760, 0.05);
                      onClose();
                      setTimeout(() => scrollToId(stage.id), 160);
                    }}
                    className="group w-full py-2.5 sm:py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8 relative">
                      <span
                        className={`font-mono-tech text-xs sm:text-sm ${
                          isCurrent ? 'text-[#FC3D21]' : 'text-[#94A3B8]'
                        }`}
                      >
                        {stage.code}
                      </span>
                      <div className="relative">
                        <span className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#E6E8EC] group-hover:text-[#FC3D21] transition-colors">
                          {stage.title}
                        </span>
                        {/* Jagged orbital trajectory strike across active route (landonorris.com signature) */}
                        {isCurrent && (
                          <svg
                            viewBox="0 0 320 20"
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-5 pointer-events-none"
                            preserveAspectRatio="none"
                          >
                            <path
                              d="M0 10 L75 10 L92 3 L114 17 L136 7 L154 12 L320 10"
                              fill="none"
                              stroke="#FC3D21"
                              strokeWidth="3"
                            />
                          </svg>
                        )}
                      </div>
                    </div>

                    <div className="hidden md:flex items-center gap-3 font-mono-tech text-xs text-[#94A3B8] group-hover:text-white">
                      <span>{stage.subtitle}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#FC3D21] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>
                );
              })}
            </nav>

            {/* Footer Contact Strip */}
            <div className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-xs text-[#94A3B8]">
              <span>{MISSION_MANIFEST.director.location}</span>
              <div className="flex items-center gap-5">
                <a
                  href={`mailto:${MISSION_MANIFEST.director.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#FC3D21] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{MISSION_MANIFEST.director.email}</span>
                </a>
                <a
                  href={MISSION_MANIFEST.director.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FC3D21] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
