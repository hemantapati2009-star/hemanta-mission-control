import React, { useState, useEffect } from 'react';
import { SmoothScrollProvider } from './components/chrome/SmoothScrollProvider';
import { FlightPreloader } from './components/chrome/FlightPreloader';
import { MissionHeader } from './components/chrome/MissionHeader';
import { FullScreenMissionOverlay } from './components/chrome/FullScreenMissionOverlay';
import { PrecisionReticle } from './components/chrome/PrecisionReticle';
import { ConsoleControls } from './components/chrome/ConsoleControls';
import { BackgroundRocketLayer } from './components/chrome/BackgroundRocketLayer';
import { LaunchpadHero } from './components/sections/LaunchpadHero';
import { EditorialStatsSection } from './components/sections/EditorialStatsSection';
import { PayloadBayPinned } from './components/sections/PayloadBayPinned';
import { FieldDeckPinned } from './components/sections/FieldDeckPinned';
import { FlightLogHonours } from './components/sections/FlightLogHonours';
import { OpticsFilmstrip } from './components/sections/OpticsFilmstrip';
import { AcademyAndCommsFooter } from './components/sections/AcademyAndCommsFooter';
import { MISSION_MANIFEST } from './data/missionManifest';

const SECTION_IDS = [
  'launchpad',
  'manifesto',
  'payload-bay',
  'field-deck',
  'optics-strip',
  'flight-log',
  'dsn-comms',
];

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStage, setActiveStage] = useState('launchpad');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 260;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= y) {
          setActiveStage(SECTION_IDS[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, []);

  const handleDownloadDossier = () => {
    const lines = [
      `NASA LCC-39A // ${MISSION_MANIFEST.director.name.toUpperCase()} DOSSIER`,
      '========================================================',
      `${MISSION_MANIFEST.director.graduation} | ${MISSION_MANIFEST.director.location}`,
      `Email: ${MISSION_MANIFEST.director.email}`,
      `LinkedIn: ${MISSION_MANIFEST.director.linkedin}`,
      '',
      'PAYLOADS & RESEARCH:',
      ...MISSION_MANIFEST.payloads.map(
        (p) => `[${p.code}] ${p.title} (${p.year}) — ${p.subtitle}`
      ),
      '',
      'VERIFIED HONOURS & DISTINCTIONS:',
      ...MISSION_MANIFEST.honours.map(
        (h) => `[${h.tier} · ${h.year}] ${h.title} — ${h.organization}`
      ),
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Hemanta_Pati_Mission_Dossier.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <SmoothScrollProvider>
      {!preloaderDone && <FlightPreloader onComplete={() => setPreloaderDone(true)} />}

      <PrecisionReticle />

      <MissionHeader
        activeStage={activeStage}
        onOpenMenu={() => setMenuOpen(true)}
        onDownloadDossier={handleDownloadDossier}
      />

      <FullScreenMissionOverlay
        open={menuOpen}
        activeStage={activeStage}
        onClose={() => setMenuOpen(false)}
      />

      <BackgroundRocketLayer />

      <ConsoleControls activeStage={activeStage} />

      <main className="relative z-10">
        <LaunchpadHero />
        <EditorialStatsSection />
        <PayloadBayPinned />
        <FieldDeckPinned />
        <OpticsFilmstrip />
        <FlightLogHonours />
        <AcademyAndCommsFooter />
      </main>
    </SmoothScrollProvider>
  );
}
