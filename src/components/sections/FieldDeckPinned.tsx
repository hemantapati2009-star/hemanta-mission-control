import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { MISSION_MANIFEST } from '../../data/missionManifest';
import { useMissionScroll } from '../chrome/SmoothScrollProvider';
import { telemetryAudio } from '../../utils/telemetryAudio';

gsap.registerPlugin(ScrollTrigger);

export const FieldDeckPinned: React.FC = () => {
  const { scrollToId } = useMissionScroll();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const cards = MISSION_MANIFEST.fieldDeck;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      if (!sectionRef.current) return;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: `+=${cards.length * 420}`,
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const next = Math.min(cards.length - 1, Math.floor(self.progress * cards.length));
          setActiveIdx(next);
        },
      });
    });

    return () => mm.revert();
  }, [cards.length]);

  const current = cards[activeIdx];

  return (
    <section
      id="field-deck"
      ref={sectionRef}
      className="relative z-10 min-h-screen bg-[#F4F0E6] text-[#141413] py-20 px-6 sm:px-10 lg:px-16 border-b border-[#141413]/10 flex flex-col justify-between overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 border-b border-[#111318]/15 pb-5">
        <div>
          <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#FC3D21]">
            03 // FLIGHT DATA FILE // FIELD &amp; STAGE LOG
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mt-1">
            Life in{' '}
            <span className="font-editorial italic font-normal text-[#B45309]">Motion</span>
          </h2>
        </div>

        {/* Counter + cirschool.org "Skip sequence" escape pill */}
        <div className="flex items-center gap-3 font-mono-tech text-xs">
          <span className="px-3 py-1.5 bg-[#111318] text-[#F2EFE9] rounded-full">
            {current.indexLabel}
          </span>
          <button
            onClick={() => {
              telemetryAudio.beep(640, 0.04);
              scrollToId('optics-strip');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#111318]/30 hover:border-[#FC3D21] hover:text-[#FC3D21] transition-colors cursor-pointer"
          >
            <span>Skip sequence</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Pinned 3D Stacked Card Deck (cirschool.org + chinmayayuvakendra.com) */}
      <div className="max-w-7xl mx-auto w-full my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Active Card Narrative */}
        <div className="lg:col-span-5 space-y-5">
          <div className="font-mono-tech text-[11px] tracking-widest text-[#B45309]">
            {current.location} · {current.year}
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#111318]">
            {current.title}
          </h3>
          <p className="text-base text-[#334155] leading-relaxed">{current.caption}</p>
          <div className="inline-block font-mono-tech text-xs px-3 py-1.5 bg-[#111318] text-[#F2EFE9]">
            {current.metric}
          </div>

          <div className="pt-4 flex items-center gap-2">
            <button
              onClick={() => {
                telemetryAudio.beep(560, 0.04);
                setActiveIdx((i) => Math.max(0, i - 1));
              }}
              disabled={activeIdx === 0}
              className="p-2.5 rounded-full border border-[#111318]/25 disabled:opacity-30 hover:border-[#FC3D21] cursor-pointer"
              aria-label="Previous field card"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                telemetryAudio.beep(680, 0.04);
                setActiveIdx((i) => Math.min(cards.length - 1, i + 1));
              }}
              disabled={activeIdx === cards.length - 1}
              className="p-2.5 rounded-full border border-[#111318]/25 disabled:opacity-30 hover:border-[#FC3D21] cursor-pointer"
              aria-label="Next field card"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: 3D Tilted Stack */}
        <div className="lg:col-span-7 relative h-[360px] sm:h-[420px] flex items-center justify-center">
          {cards.map((card, i) => {
            const offset = i - activeIdx;
            const visible = offset >= -1 && offset <= 3;
            if (!visible) return null;

            const rotateDeg = offset === 0 ? -1.5 : offset * 3.5;
            const translateX = offset * 22;
            const translateY = Math.abs(offset) * 10;
            const scale = offset < 0 ? 0.92 : 1 - offset * 0.05;
            const opacity = offset < 0 ? 0 : 1 - offset * 0.16;

            return (
              <div
                key={card.id}
                onClick={() => {
                  telemetryAudio.beep(700, 0.04);
                  setActiveIdx((idx) => (idx + 1) % cards.length);
                }}
                style={{
                  zIndex: cards.length - Math.abs(offset),
                  transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotateDeg}deg) scale(${scale})`,
                  opacity,
                }}
                className="absolute w-full max-w-[440px] bg-white border border-[#141413]/15 rounded-[4px] shadow-[0_24px_50px_rgba(20,20,19,0.12)] p-6 sm:p-8 transition-all duration-500 ease-out cursor-pointer select-none"
              >
                <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#64748B] border-b border-[#111318]/10 pb-3 mb-5">
                  <span>{card.indexLabel}</span>
                  <span className="text-[#FC3D21] font-semibold">{card.year}</span>
                </div>

                <div className="h-36 sm:h-44 bg-[#F2EFE9] border border-[#111318]/10 p-5 flex flex-col justify-between mb-5">
                  <span className="font-mono-tech text-[10px] tracking-widest text-[#B45309]">
                    {card.location}
                  </span>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#111318] leading-tight">
                    {card.title}
                  </div>
                </div>

                <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#111318]/70">
                  <span>{card.metric}</span>
                  <span className="text-[#FC3D21]">CLICK TO ADVANCE →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
