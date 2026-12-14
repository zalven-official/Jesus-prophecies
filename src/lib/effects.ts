import type { Arc } from '@/lib/arcs';
import type { Camera, Layout } from '@/lib/chart';
import type { Step } from '@/lib/intro';

import { SOLO_LINES, TOUCH } from '@/lib/intro';

// Fixed, evenly scattered points, so the sky is the same on every frame.
const SKY = Array.from({ length: 180 }, (_, index) => ({
  alpha: 0.12 + ((index * 37) % 100) / 300,
  size: index % 11 === 0 ? 1.8 : 1,
  x: (index * 0.618034) % 1,
  y: (index * 0.754878) % 1,
}));

/** A ring of light where each line has just landed. */
export function drawRipples(
  context: CanvasRenderingContext2D,
  arcs: Arc[],
  steps: Step[],
  time: number,
  { base, left, scale }: Layout,
  camera: Camera,
  /** Lines that make a sound, so their ripples are easier to see. */
  heard: Set<number>,
) {
  context.strokeStyle = '#fff';

  arcs.forEach((arc, index) => {
    const featured = index < SOLO_LINES;
    const loud = heard.has(index);
    const age =
      (time - steps[index].start - steps[index].duration * TOUCH) /
      (featured ? 1.4 : loud ? 1 : 0.6);

    if (age < 0 || age >= 1) return;

    context.globalAlpha = (1 - age) * (featured || loud ? 0.9 : 0.35);
    context.lineWidth = featured || loud ? 2 : 1;
    context.beginPath();
    context.arc(
      (left + arc.to * scale) * camera.k + camera.x,
      base * camera.k + camera.y,
      4 + Math.sqrt(age) * (featured ? 70 : loud ? 36 : 16),
      Math.PI,
      Math.PI * 2,
    );
    context.stroke();
  });

  context.globalAlpha = 1;
}

/** A faint starfield that drifts a little as the camera moves. */
export function drawSky(
  context: CanvasRenderingContext2D,
  { height, width }: Layout,
  camera: Camera,
) {
  const wrap = (value: number, size: number) => ((value % size) + size) % size;

  context.fillStyle = '#fff';

  for (const star of SKY) {
    context.globalAlpha = star.alpha;
    context.fillRect(
      wrap(star.x * width + camera.x * 0.04 * star.size, width),
      wrap(star.y * height + camera.y * 0.04 * star.size, height),
      star.size,
      star.size,
    );
  }

  context.globalAlpha = 1;
}
