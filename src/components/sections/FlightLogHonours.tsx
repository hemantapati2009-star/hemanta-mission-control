import React, { useState } from 'react';
import { Award } from 'lucide-react';
import {
  MISSION_MANIFEST,
  HonourTier,
  HonourDomain,
} from '../../data/missionManifest';
import { telemetryAudio } from '../../utils/telemetryAudio';

export const FlightLogHonours: React.FC = () => {
  const [tierFilter, setTierFilter] = useState<'ALL' | HonourTier>('ALL');
  const [domainFilter, setDomainFilter] = useState<'ALL' | HonourDomain>('ALL');

  const featured = MISSION_MANIFEST.honours.filter((h) => h.featured);

  const filtered = MISSION_MANIFEST.honours.filter((h) => {
    const tierOk = tierFilter === 'ALL' || h.tier === tierFilter;
    const domOk = domainFilter === 'ALL' || h.domain === domainFilter;
    return tierOk && domOk;
  });

  const tiers: ('ALL' | HonourTier)[] = ['ALL', 'INTERNATIONAL', 'NATIONAL', 'STATE', 'DISTRICT'];
  const domains: ('ALL' | HonourDomain)[] = [
    'ALL',
    'ASTRONOMY & STEM',
    'MUN & POLICY',
    'SPEAKING & ARTS',
  ];

  return (
    <section
      id="flight-log"
      className="relative z-10 bg-white text-[#141413] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-b border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#141413]/15">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#FC3D21]">
              05 // CAREER &amp; HONOURS HISTORY
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mt-2">
              Milestones &amp;{' '}
              <span className="font-editorial italic font-normal text-[#8F6E2F]">
                Citations
              </span>
            </h2>
          </div>

          <div className="font-mono-tech text-xs text-[#6B7280]">
            {filtered.length} VERIFIED ENTRIES
          </div>
        </div>

        {/* Highlighted Marquee Credentials (Pure hairline editorial grid — Mercedes pattern) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 my-14">
          {featured.map((item) => (
            <div
              key={item.id}
              className="border-t border-[#141413]/25 pt-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between font-mono-tech text-[11px] mb-2">
                  <span className="font-bold text-[#141413]">{item.year}</span>
                  <span className="text-[#FC3D21] font-semibold">{item.tier}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#141413] leading-snug">
                  {item.title}
                </h3>
                <p className="font-mono-tech text-[11px] text-[#8F6E2F] mt-1.5">
                  {item.organization}
                </p>
              </div>
              <p className="text-sm text-[#4B5563] mt-3 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Tier + Domain Filters */}
        <div className="border-t border-b border-[#141413]/15 py-4 mb-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-[10px]">
            <span className="text-[#6B7280] mr-1">TIER:</span>
            {tiers.map((t) => (
              <button
                key={t}
                onClick={() => {
                  telemetryAudio.beep(640, 0.03);
                  setTierFilter(t);
                }}
                className={`px-3 py-1.5 border transition-colors cursor-pointer ${
                  tierFilter === t
                    ? 'border-[#141413] bg-[#141413] text-white font-semibold'
                    : 'border-[#141413]/15 text-[#4B5563] hover:border-[#141413]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-[10px]">
            <span className="text-[#6B7280] mr-1">TRACK:</span>
            {domains.map((d) => (
              <button
                key={d}
                onClick={() => {
                  telemetryAudio.beep(700, 0.03);
                  setDomainFilter(d);
                }}
                className={`px-3 py-1.5 border transition-colors cursor-pointer ${
                  domainFilter === d
                    ? 'border-[#FC3D21] bg-[#FC3D21] text-white font-semibold'
                    : 'border-[#141413]/15 text-[#4B5563] hover:border-[#FC3D21]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Hairline Career History List (Mercedes F1 pattern) */}
        <div className="divide-y divide-[#141413]/10 border-b border-[#141413]/15">
          {filtered.map((rec) => (
            <div
              key={rec.id}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-[#F4F0E6]/45 transition-colors px-2"
            >
              <div className="md:col-span-3 flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] min-w-0">
                <Award className="w-3.5 h-3.5 text-[#FC3D21] shrink-0" />
                <span className="font-bold text-[#141413]">{rec.year}</span>
                <span className="text-[#6B7280]">{rec.tier}</span>
              </div>
              <div className="md:col-span-5 min-w-0">
                <div className="font-display font-bold text-base text-[#141413]">{rec.title}</div>
                <div className="font-mono-tech text-[11px] text-[#8F6E2F] mt-0.5">
                  {rec.organization}
                </div>
              </div>
              <div className="md:col-span-4 text-sm text-[#4B5563] leading-relaxed min-w-0">
                {rec.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
