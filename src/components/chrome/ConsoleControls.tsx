import React, { useState } from 'react';
import { Volume2, VolumeX, Compass, ChevronUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMissionScroll } from './SmoothScrollProvider';
import { telemetryAudio } from '../../utils/telemetryAudio';

interface ConsoleControlsProps {
  activeStage: string;
}

const JUMP_ITEMS = [
  { id: 'launchpad', label: '00 Hero Portraits' },
  { id: 'manifesto', label: '01 Profile & Stats' },
  { id: 'payload-bay', label: '02 Selected Missions' },
  { id: 'field-deck', label: '03 Field Deck' },
  { id: 'optics-strip', label: '04 100 Frames' },
  { id: 'flight-log', label: '05 Honours (47)' },
  { id: 'dsn-comms', label: '06 Contact' },
];

export const ConsoleControls: React.FC<ConsoleControlsProps> = ({ activeStage }) => {
  const { scrollToId } = useMissionScroll();
  const [audioOn, setAudioOn] = useState(false);
  const [jumpOpen, setJumpOpen] = useState(false);

  return (
    <>
      {/* Bottom-left: chinmayayuvakendra.com-style persistent Audio Telemetry pill */}
      <button
        onClick={() => setAudioOn(telemetryAudio.toggle())}
        className="hidden lg:inline-flex fixed bottom-5 left-5 z-40 items-center gap-2 px-3.5 py-2 rounded-full bg-[#0D1119]/90 backdrop-blur-md border border-white/15 text-[#E6E8EC] hover:border-[#F59E0B] font-mono-tech text-[10px] tracking-widest shadow-lg transition-colors cursor-pointer"
        aria-label="Toggle telemetry ambient sound"
      >
        {audioOn ? (
          <Volume2 className="w-3.5 h-3.5 text-[#34D399]" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#94A3B8]" />
        )}
        <span>COMM AUDIO: {audioOn ? 'ON' : 'OFF'}</span>
      </button>

      {/* Bottom-right: cirschool.org-style "On this console" quick-jump pill */}
      <div className="fixed bottom-5 right-5 z-40">
        <AnimatePresence>
          {jumpOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="mb-2.5 w-56 bg-[#14161B]/95 backdrop-blur-xl border border-white/15 p-2 shadow-2xl rounded-xl"
            >
              <div className="px-2.5 py-1.5 font-mono-tech text-[10px] tracking-widest text-[#94A3B8] border-b border-white/10 mb-1">
                STAGE JUMP
              </div>
              {JUMP_ITEMS.map((item) => {
                const active = activeStage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      telemetryAudio.beep(660, 0.04);
                      setJumpOpen(false);
                      scrollToId(item.id);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 font-mono-tech text-[11px] flex items-center justify-between transition-colors cursor-pointer ${
                      active
                        ? 'text-[#FC3D21] bg-white/5 font-semibold'
                        : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-[#FC3D21]" />}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => {
            telemetryAudio.beep(700, 0.03);
            setJumpOpen((v) => !v);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D1119]/90 backdrop-blur-md border border-white/15 text-[#E6E8EC] hover:border-[#FC3D21] font-mono-tech text-[10px] tracking-widest shadow-lg transition-colors cursor-pointer"
        >
          <Compass className="w-3.5 h-3.5 text-[#FC3D21]" />
          <span>ON THIS CONSOLE</span>
          <ChevronUp
            className={`w-3.5 h-3.5 transition-transform ${jumpOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
    </>
  );
};
