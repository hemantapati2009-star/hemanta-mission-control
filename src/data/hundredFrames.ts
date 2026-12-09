export type FrameAspect = 'square' | 'landscape' | 'portrait';

export interface HundredFrameItem {
  id: number;
  code: string;
  src: string;
  secondarySrc: string;
  aspect: FrameAspect;
  crossDelay: string;
  toneHue: number;
}

const ASPECT_CYCLE: FrameAspect[] = ['landscape', 'portrait', 'square', 'landscape', 'square', 'portrait'];
const DELAYS = ['0s', '-2.29s', '-4.57s', '-6.86s', '-9.14s', '-11.43s', '-13.71s'];
const HUES = [14, 34, 205, 162, 28, 355];

export const HUNDRED_FRAMES: HundredFrameItem[] = Array.from({ length: 100 }, (_, index) => {
  const num = index + 1;
  const padded = String(num).padStart(3, '0');
  const partnerNum = ((index + 37) % 100) + 1;
  const partnerPadded = String(partnerNum).padStart(3, '0');

  return {
    id: num,
    code: `FRM-${padded}`,
    src: `/frames/${padded}.jpg`,
    secondarySrc: `/frames/${partnerPadded}.jpg`,
    aspect: ASPECT_CYCLE[index % ASPECT_CYCLE.length],
    crossDelay: DELAYS[index % DELAYS.length],
    toneHue: HUES[index % HUES.length],
  };
});

export const FRAME_ROWS = {
  rowA: HUNDRED_FRAMES.slice(0, 34),
  rowB: HUNDRED_FRAMES.slice(34, 67),
  rowC: HUNDRED_FRAMES.slice(67, 100),
};
