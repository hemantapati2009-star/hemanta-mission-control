import React, { useEffect, useState } from 'react';
import { Download, Menu } from 'lucide-react';
import { useMissionScroll } from './SmoothScrollProvider';
import { MISSION_MANIFEST } from '../../data/missionManifest';
import { telemetryAudio } from '../../utils/telemetryAudio';

interface MissionHeaderProps {
  activeStage: string;
  onOpenMenu: () => void;
  onDownloadDossier: () => void;
}

export const MissionHeader: React.FC<MissionHeaderProps> = ({
  activeStage,
  onOpenMenu,
  onDownloadDossier,
}) => {
  const { scrollToId } = useMissionScroll();
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [utc, setUtc] = useState('--:--:-- UTC');

  useEffect(() => {
    const updateClock = () => {
      setUtc(new Date().toISOString().slice(11, 19) + ' UTC');
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 56);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { id: 'launchpad', label: 'Hero' },
    { id: 'manifesto', label: 'Profile' },
    { id: 'payload-bay', label: 'Missions' },
    { id: 'flight-log', label: 'Honours' },
    { id: 'dsn-comms', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Top 2px International Orange Orbital Progress Track (cirschool / CHYK signature) */}
      <div className="h-[2px] w-full bg-white/10">
        <div
          className="h-full bg-[#FC3D21] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Morphing Edge-to-Edge -> Floating Frosted Pill Container (cirschool.org) */}
      <div
        className={`mx-auto transition-all duration-500 ease-out pointer-events-auto ${
          scrolled
            ? 'mt-3 max-w-5xl px-4 sm:px-6 py-2.5 rounded-full bg-[#0D1119]/85 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'mt-0 max-w-full px-5 sm:px-8 py-4 bg-transparent border-b border-white/10'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Left: Callsign + UTC */}
          <button
            onClick={() => {
              telemetryAudio.beep(720, 0.04);
              scrollToId('launchpad');
            }}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] shadow-[0_0_8px_#34D399]" />
            <div className="leading-none">
              <span className="font-display text-xs sm:text-sm font-bold tracking-wider text-[#E6E8EC] group-hover:text-[#FC3D21] transition-colors">
                {MISSION_MANIFEST.director.callsign} // HEMANTA PATI
              </span>
              <span className="hidden md:block font-mono-tech text-[10px] text-[#94A3B8] mt-1">
                {utc} · LCC-39A
              </span>
            </div>
          </button>

          {/* Center: Compact Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 font-mono-tech text-[11px] tracking-wider">
            {navLinks.map((item) => {
              const isActive = activeStage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    telemetryAudio.beep(600, 0.04);
                    scrollToId(item.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FC3D21] text-white font-semibold'
                      : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Extract Dossier + Fullscreen Menu */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                telemetryAudio.beep(840, 0.05);
                onDownloadDossier();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/20 text-[#E6E8EC] hover:border-[#FC3D21] hover:text-[#FC3D21] font-mono-tech text-[11px] tracking-wider transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Dossier</span>
            </button>

            <button
              onClick={() => {
                telemetryAudio.beep(680, 0.04);
                onOpenMenu();
              }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#07090E] hover:bg-[#FC3D21] hover:text-white font-mono-tech text-[11px] font-semibold tracking-wider transition-colors cursor-pointer"
              aria-label="Open mission directory"
            >
              <span>MENU</span>
              <Menu className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
