import React from 'react';
import { MISSION_MANIFEST } from '../../data/missionManifest';

export const EditorialStatsSection: React.FC = () => {
  return (
    <section
      id="manifesto"
      className="relative z-10 py-24 sm:py-36 px-6 sm:px-10 lg:px-16 bg-[#0C0D10]/70 backdrop-blur-[1px] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        {/* Left: Mercedes-style 2x2 Pure-Type Stat Grid + Narrow Bio */}
        <div className="lg:col-span-6 space-y-12">
          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#FC3D21] mb-3">
              01 // PROFILE &amp; TELEMETRY
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-white">
              Builder. Researcher.{' '}
              <span className="font-editorial italic font-normal text-[#D99B26]">
                Thinker.
              </span>
            </h2>
          </div>

          {/* 2x2 Typographic Stat Grid (mercedesamgf1.com style — zero bars/charts) */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-10 pt-4 border-t border-white/15">
            {MISSION_MANIFEST.heroMetrics.map((m) => (
              <div key={m.code} className="space-y-1.5">
                <div className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
                  {m.value}
                </div>
                <div className="text-xs sm:text-sm text-[#9CA3AF] leading-snug max-w-[20ch]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed max-w-md pt-4 border-t border-white/10">
            {MISSION_MANIFEST.director.aboutLead}
          </p>
        </div>

        {/* Right: Clean Hairline Doctrine List (no boxed cards) */}
        <div className="lg:col-span-6 divide-y divide-white/15 border-t border-b border-white/15 bg-[#0C0D10]/55 px-2 sm:px-4">
          {MISSION_MANIFEST.manifestoBeats.map((beat) => (
            <div key={beat.step} className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-3 font-mono-tech text-[11px] tracking-widest text-[#FC3D21] pt-1">
                {beat.step}
              </div>
              <div className="sm:col-span-9 space-y-1.5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {beat.headline}{' '}
                  <span className="font-editorial italic font-normal text-[#D99B26]">
                    {beat.emphasis}
                  </span>
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">{beat.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
