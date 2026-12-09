import React, { useEffect, useRef, useState } from 'react';
import { FRAME_ROWS, HUNDRED_FRAMES, HundredFrameItem } from '../../data/hundredFrames';

const aspectClassMap = {
  square: 'glimpse-tile--square',
  landscape: 'glimpse-tile--landscape',
  portrait: 'glimpse-tile--portrait',
} as const;

export const OpticsFilmstrip: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [toneFlipped, setToneFlipped] = useState(false);
  const [inView, setInView] = useState(false);
  const [missingIds, setMissingIds] = useState<Record<number, boolean>>({});
  const [swapTicks, setSwapTicks] = useState<Record<number, number>>({});

  // Track visibility (matches cirschool.org IntersectionObserver with 200px margin)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '200px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Alternating 4000ms grayscale/color polarity flip while in view (cirschool.org is-tone-flipped)
  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const id = setInterval(() => {
      setToneFlipped((prev) => !prev);
    }, 4000);
    return () => clearInterval(id);
  }, [inView]);

  // Subtle 1200ms background photo-pair swap while in view (cirschool.org retire() pattern)
  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const id = setInterval(() => {
      const targetId = Math.floor(Math.random() * 100) + 1;
      setSwapTicks((prev) => ({
        ...prev,
        [targetId]: (prev[targetId] ?? 0) + 1,
      }));
    }, 1200);
    return () => clearInterval(id);
  }, [inView]);

  const markMissing = (id: number) => {
    setMissingIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const rows = [
    { key: 'a', className: 'glimpse-row--a', items: FRAME_ROWS.rowA },
    { key: 'b', className: 'glimpse-row--b', items: FRAME_ROWS.rowB },
    { key: 'c', className: 'glimpse-row--c', items: FRAME_ROWS.rowC },
  ];

  return (
    <section
      id="optics-strip"
      ref={sectionRef}
      className={`glimpse-section bg-[#07090E] text-[#E6E8EC] py-20 sm:py-28 border-b border-white/10 overflow-hidden ${
        toneFlipped ? 'is-tone-flipped' : ''
      }`}
    >
      {/* Left-aligned cirschool.org editorial header block */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-16 mb-10 sm:mb-14">
        <div className="max-w-[760px]">
          <div className="flex items-center gap-3.5 mb-5">
            <span
              className="w-[7px] h-[7px] rotate-45 border border-[#F59E0B] shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono-tech text-xs tracking-[0.14em] uppercase text-[#94A3B8]">
              04 // Optics Telemetry · 100 Frames
            </span>
            <span className="h-[1px] flex-1 bg-white/15" aria-hidden="true" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.06] text-[#F8FAFC]">
            One Journey,
            <span className="block font-editorial italic font-normal text-[#F59E0B]">
              in a Hundred Frames.
            </span>
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[#CBD5E1] leading-[1.58] max-w-[62ch]">
            Every frame here documents the path — laboratories and observatories, prototype benches,
            Model UN chambers, stages, and the Siruvani foothills. The wall keeps moving, and every
            frame is dissolving into another. Point at one to stop the band and bring its colour back.
          </p>
        </div>
      </div>

      {/* 3-Row Continuous Dissolving Wall with CSS mask-image edge fade */}
      <div className="glimpse-rows" aria-hidden="true">
        {rows.map((row) => (
          <div key={row.key} className={`glimpse-row ${row.className}`}>
            <div className="glimpse-track">
              {[0, 1].map((dupIdx) => (
                <div key={dupIdx} className="glimpse-set">
                  {row.items.map((item) => {
                    const swapCount = swapTicks[item.id] ?? 0;
                    const partnerA = HUNDRED_FRAMES[(item.id - 1 + swapCount * 7) % 100];
                    const partnerB = HUNDRED_FRAMES[(item.id + 36 + swapCount * 11) % 100];

                    return (
                      <GlimpseTile
                        key={`${dupIdx}-${item.id}`}
                        baseItem={item}
                        layerA={partnerA}
                        layerB={partnerB}
                        isMissingA={Boolean(missingIds[partnerA.id])}
                        isMissingB={Boolean(missingIds[partnerB.id])}
                        onImageError={markMissing}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-16 mt-6 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] tracking-widest text-[#94A3B8]/80">
        <span>100-FRAME TELEMETRY ARCHIVE // DROP 001.JPG – 100.JPG IN PUBLIC/FRAMES/</span>
        <span className="text-[#F59E0B]">HOVER ANY BAND TO PAUSE &amp; RESTORE COLOUR</span>
      </div>
    </section>
  );
};

interface GlimpseTileProps {
  baseItem: HundredFrameItem;
  layerA: HundredFrameItem;
  layerB: HundredFrameItem;
  isMissingA: boolean;
  isMissingB: boolean;
  onImageError: (id: number) => void;
}

const GlimpseTile: React.FC<GlimpseTileProps> = ({
  baseItem,
  layerA,
  layerB,
  isMissingA,
  isMissingB,
  onImageError,
}) => {
  return (
    <figure className={`glimpse-tile ${aspectClassMap[baseItem.aspect]}`}>
      {/* Layer A (Base) */}
      {!isMissingA ? (
        <img
          src={layerA.src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => onImageError(layerA.id)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <ContactSheetPlaceholder item={layerA} variant="a" />
      )}

      {/* Layer B (16s crossfade dissolve on top) */}
      <div
        className="glimpse-layer-b absolute inset-0"
        style={{ animationDelay: baseItem.crossDelay }}
      >
        {!isMissingB ? (
          <img
            src={layerB.src}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => onImageError(layerB.id)}
            className="w-full h-full object-cover"
          />
        ) : (
          <ContactSheetPlaceholder item={layerB} variant="b" />
        )}
      </div>
    </figure>
  );
};

const ContactSheetPlaceholder: React.FC<{
  item: HundredFrameItem;
  variant: 'a' | 'b';
}> = ({ item, variant }) => {
  const bg =
    variant === 'a'
      ? `linear-gradient(145deg, hsl(${item.toneHue}, 28%, 18%) 0%, #101217 100%)`
      : `linear-gradient(155deg, hsl(${(item.toneHue + 24) % 360}, 34%, 22%) 0%, #14171F 100%)`;

  return (
    <div style={{ background: bg }} className="w-full h-full p-3 flex flex-col justify-end">
      <span className="font-mono-tech text-[9px] tracking-widest text-white/45">{item.code}</span>
    </div>
  );
};
