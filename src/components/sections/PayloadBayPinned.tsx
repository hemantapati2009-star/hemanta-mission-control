import React, { useState } from 'react';
import { Check, Users } from 'lucide-react';
import { MISSION_MANIFEST, PayloadCategory } from '../../data/missionManifest';
import { telemetryAudio } from '../../utils/telemetryAudio';

export const PayloadBayPinned: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | PayloadCategory>('ALL');
  const [activeId, setActiveId] = useState<string>(MISSION_MANIFEST.payloads[0].id);

  const filtered =
    filter === 'ALL'
      ? MISSION_MANIFEST.payloads
      : MISSION_MANIFEST.payloads.filter((p) => p.category === filter);

  const selected = filtered.find((p) => p.id === activeId) || filtered[0];

  const categories: ('ALL' | PayloadCategory)[] = [
    'ALL',
    'ASTRONOMY & RESEARCH',
    'ENGINEERING & SYSTEMS',
    'FABRICATION & STAGE',
  ];

  return (
    <section
      id="payload-bay"
      className="relative z-10 bg-[#111318] text-[#F3F4F6] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-12 border-b border-white/15">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#FC3D21]">
              02 // PAYLOADS &amp; RESEARCH
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mt-2">
              Selected{' '}
              <span className="font-editorial italic font-normal text-[#D99B26]">
                Missions
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 font-mono-tech text-[10px]">
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    telemetryAudio.beep(680, 0.04);
                    setFilter(cat);
                    const first =
                      cat === 'ALL'
                        ? MISSION_MANIFEST.payloads[0]
                        : MISSION_MANIFEST.payloads.find((p) => p.category === cat);
                    if (first) setActiveId(first.id);
                  }}
                  className={`px-3.5 py-2 border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#FC3D21] bg-[#FC3D21] text-white font-semibold'
                      : 'border-white/15 text-[#9CA3AF] hover:border-white/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop: Mercedes F1 "Kimi's Milestones" Horizontal Accordion */}
        <div className="hidden lg:flex gap-3 min-h-[470px]">
          {filtered.map((item, idx) => {
            const isOpen = selected.id === item.id;
            const num = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (!isOpen) {
                    telemetryAudio.beep(740, 0.04);
                    setActiveId(item.id);
                  }
                }}
                className={`relative overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border ${
                  isOpen
                    ? 'flex-[5] bg-[#181B22] border-white/20 rounded-br-[48px] cursor-default'
                    : 'w-16 xl:w-20 bg-[#0C0D10] border-white/10 hover:border-[#FC3D21]/60 cursor-pointer shrink-0'
                }`}
              >
                {!isOpen ? (
                  /* Collapsed Slice with 90-degree rotated numeral (Mercedes F1 pattern) */
                  <div className="h-full w-full flex flex-col items-center justify-between py-6">
                    <span className="font-mono-tech text-[10px] text-[#9CA3AF]">
                      {item.year.slice(0, 4)}
                    </span>
                    <span className="-rotate-90 whitespace-nowrap font-display text-2xl font-bold tracking-tight text-white/45">
                      {num} · {item.code}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                  </div>
                ) : (
                  /* Expanded Editorial Brief */
                  <div className="p-8 xl:p-10 h-full flex flex-col justify-between">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-white/10 pb-4">
                        <div className="flex items-center gap-4">
                          <span className="font-display text-3xl font-bold text-[#FC3D21]">
                            {num}
                          </span>
                          <div>
                            <div className="font-mono-tech text-[10px] tracking-widest text-[#D99B26]">
                              {item.telemetryTag}
                            </div>
                            <div className="font-mono-tech text-[11px] text-[#9CA3AF]">
                              {item.category} · {item.year}
                            </div>
                          </div>
                        </div>
                        <span className="font-mono-tech text-[10px] px-2.5 py-1 border border-white/15 text-[#34D399]">
                          {item.status}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-3xl xl:text-4xl font-bold text-white leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#9CA3AF] mt-1">{item.subtitle}</p>
                      </div>

                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 pt-2">
                        <div className="space-y-4 text-sm text-[#D1D5DB] leading-relaxed">
                          <div>
                            <span className="font-mono-tech text-[10px] text-[#FC3D21] block mb-1">
                              HYPOTHESIS / PROBLEM
                            </span>
                            <p>{item.problemOrHypothesis}</p>
                          </div>
                          <div>
                            <span className="font-mono-tech text-[10px] text-[#D99B26] block mb-1">
                              ARCHITECTURE
                            </span>
                            <p>{item.technicalArchitecture}</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <span className="font-mono-tech text-[10px] text-[#34D399] block">
                            VERIFIED OUTCOMES
                          </span>
                          <ul className="space-y-2.5 text-sm text-[#E5E7EB]">
                            {item.verifiedOutcomes.map((o) => (
                              <li key={o} className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                                <span>{o}</span>
                              </li>
                            ))}
                          </ul>
                          {item.collaborators && (
                            <div className="pt-3 border-t border-white/10 flex items-center gap-2 font-mono-tech text-xs text-[#9CA3AF]">
                              <Users className="w-3.5 h-3.5 text-[#D99B26]" />
                              <span>With {item.collaborators}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="font-mono-tech text-[10px] px-2.5 py-1 bg-[#0C0D10] text-[#9CA3AF]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FC3D21]" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet: Clean Vertical Accordion */}
        <div className="lg:hidden divide-y divide-white/15 border-t border-b border-white/15">
          {filtered.map((item, idx) => {
            const isOpen = selected.id === item.id;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <div key={item.id} className="py-5">
                <button
                  onClick={() => setActiveId(item.id)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-[#FC3D21]">{num}</span>
                    <div>
                      <div className="font-display text-lg font-bold text-white">{item.title}</div>
                      <div className="font-mono-tech text-[10px] text-[#9CA3AF]">
                        {item.year} · {item.telemetryTag}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-tech text-xs text-[#D99B26]">
                    {isOpen ? '—' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 pl-8 space-y-3 text-sm text-[#D1D5DB] leading-relaxed">
                    <p>{item.problemOrHypothesis}</p>
                    <p className="text-[#9CA3AF]">{item.technicalArchitecture}</p>
                    <ul className="space-y-1.5 pt-1">
                      {item.verifiedOutcomes.map((o) => (
                        <li key={o} className="flex items-start gap-2 text-xs text-white">
                          <Check className="w-3.5 h-3.5 text-[#34D399] shrink-0 mt-0.5" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
