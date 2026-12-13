import type { Camera, Layout } from '@/lib/chart';

import { GAP, NEW_TESTAMENT_START, TOTAL_CHAPTERS } from '@/lib/arcs';
import { glowSprite } from '@/lib/chart';
import { SILENT_YEARS } from '@/lib/dates';
import { ease } from '@/lib/intro';

type Caption = {
  centre: number;
  colour: string;
  drop: number;
  duration: number;
  font: string;
  spacing: number;
  start: number;
  text: string;
};

/** Written one after another, in the order of history. */
const CAPTIONS: Caption[] = [
  {
    centre: (NEW_TESTAMENT_START - GAP) / 2,
    colour: '#fff',
    drop: 116,
    duration: 2.6,
    font: '600 12px system-ui, sans-serif',
    spacing: 4,
    start: 0.4,
    text: 'OLD TESTAMENT',
  },
  {
    centre: NEW_TESTAMENT_START - GAP / 2,
    colour: '#a3a3a3',
    drop: 138,
    duration: 2.4,
    font: '11px system-ui, sans-serif',
    spacing: 0,
    start: 3,
    text: `≈ ${SILENT_YEARS} years (estimated)`,
  },
  {
    centre: (NEW_TESTAMENT_START + TOTAL_CHAPTERS) / 2,
    colour: '#fff',
    drop: 116,
    duration: 2.6,
    font: '600 12px system-ui, sans-serif',
    spacing: 4,
    start: 5.4,
    text: 'NEW TESTAMENT',
  },
];

/** How far behind the star a letter is once it is fully sharp. */
const SETTLE = 70;

/**
 * The names under the chart. A shooting star crosses each one, and every letter
 * it passes comes into focus. `elapsed` is in seconds.
 */
export function drawCaptions(
  context: CanvasRenderingContext2D,
  { base, left, scale }: Layout,
  camera: Camera,
  elapsed: number,
) {
  context.textAlign = 'left';

  for (const caption of CAPTIONS) {
    const amount = Math.min(
      Math.max((elapsed - caption.start) / caption.duration, 0),
      1,
    );

    if (!amount) continue;

    context.font = caption.font;

    const letters = [...caption.text];
    const widths = letters.map(
      (letter) => context.measureText(letter).width + caption.spacing,
    );
    const width = widths.reduce((sum, value) => sum + value, 0);
    const start =
      (left + caption.centre * scale) * camera.k + camera.x - width / 2;
    const y = base * camera.k + camera.y + caption.drop;
    // The star runs on past the end, so the last letters can settle.
    const head = start + ease(amount) * (width + SETTLE);
    let x = start;

    context.fillStyle = caption.colour;
    context.shadowColor = '#c7d2fe';

    letters.forEach((letter, index) => {
      const clear = Math.min(Math.max((head - x) / SETTLE, 0), 1);

      if (clear) {
        context.globalAlpha = clear;
        // Browsers without canvas filters still get the fade and the glow.
        context.filter = `blur(${(1 - clear) * 6}px)`;
        context.shadowBlur = (1 - clear) * 14;
        context.fillText(letter, x, y);
      }

      x += widths[index];
    });

    context.filter = 'none';
    context.shadowBlur = 0;

    if (amount < 1) drawComet(context, head, y - 4, start, amount);
  }

  context.globalAlpha = 1;
}

/** The star doing the writing, fading as it arrives. */
function drawComet(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  from: number,
  amount: number,
) {
  const strength = Math.min(amount * 8, (1 - amount) * 4, 1);
  const tail = Math.max(x - 80, from);

  context.globalAlpha = strength;

  if (x > tail) {
    const light = context.createLinearGradient(tail, 0, x, 0);

    light.addColorStop(0, 'rgb(199 210 254 / 0%)');
    light.addColorStop(1, '#fff');
    context.fillStyle = light;
    context.fillRect(tail, y - 0.75, x - tail, 1.5);
  }

  context.drawImage(glowSprite(), x - 16, y - 16, 32, 32);
}
