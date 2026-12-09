import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, RefreshCw } from 'lucide-react';
import { MISSION_MANIFEST } from '../../data/missionManifest';
import { useMissionScroll } from '../chrome/SmoothScrollProvider';
import { telemetryAudio } from '../../utils/telemetryAudio';

interface Droplet {
  x: number;
  y: number;
  r: number;
  maxR: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  seed: number;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  focalX: number,
  focalY: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;
  let drawW = w;
  let drawH = h;
  if (imgRatio > boxRatio) {
    drawH = h;
    drawW = h * imgRatio;
  } else {
    drawW = w;
    drawH = w / imgRatio;
  }
  const dx = (w - drawW) * focalX;
  const dy = (h - drawH) * focalY;
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

export const LaunchpadHero: React.FC = () => {
  const { scrollToId } = useMissionScroll();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [swapped, setSwapped] = useState(false);

  const pointerRef = useRef({
    x: 0,
    y: 0,
    prevX: 0,
    prevY: 0,
    active: false,
  });
  const dropletsRef = useRef<Droplet[]>([]);
  const imgsRef = useRef<{ podium: HTMLImageElement | null; stage: HTMLImageElement | null }>({
    podium: null,
    stage: null,
  });

  // Preload both portrait images for smooth Canvas 2D compositing
  useEffect(() => {
    const pImg = new Image();
    pImg.src = '/images/hemanta-podium.jpg';
    pImg.onload = () => {
      imgsRef.current.podium = pImg;
    };

    const sImg = new Image();
    sImg.src = '/images/hemanta-stage.jpg';
    sImg.onload = () => {
      imgsRef.current.stage = sImg;
    };
  }, []);

  // Fluid Lando Norris-style liquid trail mask:
  // - 0% mask when cursor is NOT over the photo
  // - Irregular, non-fixed liquid trail when cursor moves over the photo
  // - Smoothly contracts & vanishes completely when cursor leaves
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = stageRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let tick = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      tick += 0.06;
      const rect = container.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      const droplets = dropletsRef.current;
      const ptr = pointerRef.current;

      // While cursor is ON the portrait, gently replenish active tip droplets
      if (ptr.active) {
        const speed = Math.hypot(ptr.x - ptr.prevX, ptr.y - ptr.prevY);
        if (droplets.length === 0 || speed > 1.5 || tick % 0.18 < 0.065) {
          droplets.push({
            x: ptr.x + (Math.random() - 0.5) * 10,
            y: ptr.y + (Math.random() - 0.5) * 10,
            r: 24,
            maxR: Math.min(122, 74 + speed * 1.1 + Math.random() * 18),
            vx: (ptr.x - ptr.prevX) * 0.12 + (Math.random() - 0.5) * 0.45,
            vy: (ptr.y - ptr.prevY) * 0.12 + (Math.random() - 0.5) * 0.45,
            life: 1,
            decay: 0.024,
            seed: Math.random() * Math.PI * 2,
          });
        }
        ptr.prevX = ptr.x;
        ptr.prevY = ptr.y;
      }

      // Advance & prune droplets (faster shrink when cursor leaves so mask clears completely)
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.x += d.vx;
        d.y += d.vy;
        d.vx *= 0.92;
        d.vy *= 0.92;
        d.life -= ptr.active ? d.decay : d.decay * 2.15;

        if (d.life <= 0) {
          droplets.splice(i, 1);
          continue;
        }
        const targetR = d.maxR * Math.sin(Math.min(1, d.life) * Math.PI * 0.5);
        d.r += (targetR - d.r) * 0.25;
      }

      const revealImg = swapped ? imgsRef.current.podium : imgsRef.current.stage;

      // Only composite if there are active droplets (when cursor is off & faded, canvas stays 100% clear)
      if (droplets.length > 0 && revealImg && revealImg.complete && revealImg.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath();

        for (let i = 0; i < droplets.length; i++) {
          const d = droplets[i];
          if (d.r < 1) continue;

          // Draw an organic irregular polygon-bezier per droplet so shape is never a rigid circle
          const lobes = 8;
          const pts: { x: number; y: number }[] = [];
          for (let k = 0; k < lobes; k++) {
            const ang = (k / lobes) * Math.PI * 2;
            const mod =
              1 +
              0.18 * Math.sin(ang * 3 + d.seed + tick) +
              0.11 * Math.cos(ang * 2 - d.seed * 1.4 - tick * 0.8);
            const rr = d.r * mod;
            pts.push({
              x: d.x + Math.cos(ang) * rr,
              y: d.y + Math.sin(ang) * rr,
            });
          }

          ctx.moveTo((pts[0].x + pts[lobes - 1].x) / 2, (pts[0].y + pts[lobes - 1].y) / 2);
          for (let k = 0; k < lobes; k++) {
            const next = pts[(k + 1) % lobes];
            const midX = (pts[k].x + next.x) / 2;
            const midY = (pts[k].y + next.y) / 2;
            ctx.quadraticCurveTo(pts[k].x, pts[k].y, midX, midY);
          }
          ctx.closePath();
        }

        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Composite revealed portrait strictly inside the dynamic organic trail
        ctx.globalCompositeOperation = 'source-in';
        const focalX = swapped ? 0.5 : 0.62;
        const focalY = swapped ? 0.2 : 0.22;
        drawCoverImage(ctx, revealImg, w, h, focalX, focalY);
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [swapped]);

  const handleMove = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const ptr = pointerRef.current;

    if (!ptr.active) {
      ptr.prevX = x;
      ptr.prevY = y;
    }

    // Interpolate along fast sweeps so liquid trail is continuous
    const dist = Math.hypot(x - ptr.prevX, y - ptr.prevY);
    const steps = Math.min(6, Math.max(1, Math.floor(dist / 24)));
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const ix = ptr.prevX + (x - ptr.prevX) * t;
      const iy = ptr.prevY + (y - ptr.prevY) * t;
      dropletsRef.current.push({
        x: ix + (Math.random() - 0.5) * 8,
        y: iy + (Math.random() - 0.5) * 8,
        r: 20,
        maxR: Math.min(126, 72 + dist * 0.45 + Math.random() * 20),
        vx: (x - ptr.prevX) * 0.08,
        vy: (y - ptr.prevY) * 0.08,
        life: 1,
        decay: 0.025,
        seed: Math.random() * Math.PI * 2,
      });
    }

    ptr.x = x;
    ptr.y = y;
    ptr.active = true;
  };

  const baseSrc = swapped ? '/images/hemanta-stage.jpg' : '/images/hemanta-podium.jpg';
  const basePos = swapped ? 'object-[62%_22%]' : 'object-[50%_20%]';

  return (
    <section
      id="launchpad"
      className="relative min-h-screen pt-20 lg:pt-0 grid grid-cols-1 lg:grid-cols-12 border-b border-white/10"
    >
      {/* Left Column (~58%): Mercedes F1-inspired Matte Obsidian Editorial Typography */}
      <div className="lg:col-span-7 bg-[#0C0D10]/90 px-6 sm:px-10 lg:px-16 py-12 lg:py-24 flex flex-col justify-between relative z-10">
        <div className="hidden lg:block h-12" />

        <div className="max-w-xl space-y-7 my-auto">
          <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#9CA3AF]">
            {MISSION_MANIFEST.director.graduation} · CIRS
          </div>

          <h1 className="font-display text-5xl sm:text-7xl xl:text-[84px] font-bold tracking-[-0.03em] leading-[0.94] text-white">
            Hemanta
            <span className="block">Pati</span>
            <span className="block mt-3 font-editorial italic font-normal text-3xl sm:text-5xl text-[#D99B26] tracking-normal">
              Astrophysics &amp; Aerospace
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed max-w-md">
            {MISSION_MANIFEST.director.heroBio}
          </p>
        </div>

        <div className="pt-10 flex items-center justify-between">
          <button
            onClick={() => {
              telemetryAudio.beep(640, 0.04);
              scrollToId('manifesto');
            }}
            className="inline-flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.2em] text-[#9CA3AF] hover:text-white transition-colors cursor-pointer"
            aria-label="Scroll to mission profile"
          >
            <span className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center">
              <ArrowDown className="w-3.5 h-3.5 text-[#FC3D21]" />
            </span>
            <span>SCROLL</span>
          </button>
        </div>
      </div>

      {/* Right Column (~42%): Pure Portrait Frame with Liquid Canvas Reveal */}
      <div className="lg:col-span-5 relative min-h-[480px] lg:min-h-screen bg-[#14161B] overflow-hidden z-10">
        <div
          ref={stageRef}
          onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
          onMouseLeave={() => {
            pointerRef.current.active = false;
          }}
          onTouchMove={(e) => {
            if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
          }}
          onTouchEnd={() => {
            pointerRef.current.active = false;
          }}
          className="relative w-full h-full min-h-[480px] lg:min-h-screen select-none touch-none"
        >
          {/* Base Photo: Completely clean when cursor is off */}
          <img
            src={baseSrc}
            alt="Hemanta Pati speaking"
            className={`absolute inset-0 w-full h-full object-cover ${basePos}`}
          />

          {/* Liquid Trail Canvas Reveal Layer */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />

          {/* Minimal Layer Swap Button */}
          <button
            onClick={() => {
              telemetryAudio.beep(720, 0.04);
              setSwapped((s) => !s);
            }}
            className="absolute bottom-5 right-5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0C0D10]/75 backdrop-blur-md border border-white/20 text-[10px] font-mono-tech tracking-widest text-white hover:border-[#FC3D21] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{swapped ? 'STAGE' : 'PODIUM'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
