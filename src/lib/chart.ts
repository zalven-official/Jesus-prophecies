import type { Arc } from '@/lib/arcs';

import {
  arcColor,
  BOOKS,
  type countByChapter,
  GAP,
  NEW_TESTAMENT_START,
  TOTAL_CHAPTERS,
} from '@/lib/arcs';
import { SILENT_YEARS } from '@/lib/dates';

export const MAX_ZOOM = 60;

/** Maps chart coordinates to the screen: screen = chart * k + (x, y). */
export type Camera = {
  k: number;
  x: number;
  y: number;
};

export type Layout = ReturnType<typeof measure>;

export const HOME: Camera = { k: 1, x: 0, y: 0 };

export function circle({ from, to }: Arc, { base, left, scale }: Layout) {
  const radius = ((to - from) * scale) / 2;

  return { radius, x: left + from * scale + radius, y: base };
}

/** Keeps the zoom in range and the view inside the unzoomed frame. */
export function clamp({ k, x, y }: Camera, { height, width }: Layout): Camera {
  const zoom = Math.min(Math.max(k, 1), MAX_ZOOM);

  return {
    k: zoom,
    x: Math.min(Math.max(x, width - width * zoom), 0),
    y: Math.min(Math.max(y, height - height * zoom), 0),
  };
}

export function drawArcs(
  context: CanvasRenderingContext2D,
  arcs: Arc[],
  layout: Layout,
  camera: Camera,
  progress: (index: number) => number,
  /** Lines drawn heavier, from start to finish. */
  isBold: (index: number) => boolean,
) {
  // Fainter on narrow screens, where the arcs crowd together.
  const alpha = Math.min(Math.max(layout.width / 4800, 0.1), 0.28);

  context.globalCompositeOperation = 'lighter';

  arcs.forEach((arc, index) => {
    const amount = progress(index);

    if (!amount) return;

    const bold = isBold(index);

    context.lineWidth = bold ? 2 : 0.7;
    context.strokeStyle = arcColor(
      (arc.to - arc.from) / TOTAL_CHAPTERS,
      bold ? 0.95 : alpha,
    );
    strokeArc(context, arc, layout, camera, amount);

    if (amount < 1) drawStar(context, arc, layout, camera, amount);
  });

  context.globalCompositeOperation = 'source-over';
}

const STRIP = 16;
const TALLEST = 80;

const TESTAMENTS = [
  { end: NEW_TESTAMENT_START - GAP, name: 'OLD TESTAMENT', start: 0 },
  { end: TOTAL_CHAPTERS, name: 'NEW TESTAMENT', start: NEW_TESTAMENT_START },
];

/** The two shelves of books, with a bar under each cited chapter. */
export function drawAxis(
  context: CanvasRenderingContext2D,
  counts: ReturnType<typeof countByChapter>,
  layout: Layout,
  camera: Camera,
  /** The testament names, left out while the title is over them. */
  labels = true,
) {
  const { base, left, scale } = layout;
  const toX = (chapter: number) =>
    (left + chapter * scale) * camera.k + camera.x;
  const top = base * camera.k + camera.y;
  const chapterWidth = scale * camera.k;

  const middle = toX(NEW_TESTAMENT_START - GAP / 2);

  drawDivider(context, middle, top);
  context.textAlign = 'center';

  if (labels) {
    context.fillStyle = '#a3a3a3';
    context.font = '11px system-ui, sans-serif';
    context.fillText(`≈ ${SILENT_YEARS} years (estimated)`, middle, top + 138);
  }

  for (const { end, name, start } of TESTAMENTS) {
    const from = toX(start);
    const width = (end - start) * chapterWidth;

    // A soft glow under the whole shelf.
    context.save();
    context.shadowColor = 'rgb(255 255 255 / 60%)';
    context.shadowBlur = 18;
    context.fillStyle = '#ccc';
    context.beginPath();
    context.roundRect(from, top, width, STRIP, 5);
    context.fill();
    // Books are clipped to the rounded ends.
    context.shadowBlur = 0;
    context.clip();

    context.font = '600 10px system-ui, sans-serif';
    BOOKS.filter((book) => book.start >= start && book.start < end).forEach(
      (book, index) => {
        const x = toX(book.start);
        const size = book.chapters * book.unit * chapterWidth;

        context.fillStyle = index % 2 ? '#c4c4c4' : '#fff';
        context.fillRect(x, top, size, STRIP);

        if (context.measureText(book.name).width + 6 < size) {
          context.fillStyle = '#000';
          context.fillText(book.name, x + size / 2, top + 11.5);
        }
      },
    );
    context.restore();

    // Bars fade as they hang further down.
    const fade = context.createLinearGradient(
      0,
      top + STRIP,
      0,
      top + STRIP + TALLEST,
    );
    fade.addColorStop(0, '#fff');
    fade.addColorStop(1, 'rgb(255 255 255 / 25%)');
    context.fillStyle = fade;

    for (const { at, count, width: unit } of counts) {
      if (at < start || at >= end) continue;

      const thickness = Math.max(unit * chapterWidth * 0.7, 0.8);

      context.beginPath();
      context.roundRect(
        toX(at),
        top + STRIP + 2,
        thickness,
        Math.min(count * 2.5, TALLEST),
        [0, 0, thickness / 2, thickness / 2],
      );
      context.fill();
    }

    if (labels) {
      context.fillStyle = '#fff';
      context.font = '600 12px system-ui, sans-serif';
      context.letterSpacing = '4px';
      context.fillText(name, from + width / 2, top + 116);
      context.letterSpacing = '0px';
    }
  }
}

/** The box around as much of a line as has been drawn. */
export function frameDrawn(arc: Arc, layout: Layout, progress: number) {
  const { radius, x, y } = circle(arc, layout);
  const start = x - radius;
  const end = x - radius * Math.cos(Math.PI * progress);
  const top = radius * Math.sin(Math.PI * Math.min(progress, 0.5));
  // Never closer than a few chapters, so the books stay recognisable.
  const width = Math.max(end - start, layout.scale * 24);
  const height = Math.max(top, layout.scale * 12);

  return { height, width, x: start + width / 2, y: y - height / 2 };
}

export function measure(width: number, height: number) {
  // The tallest arc is half the chart's width, so fit to whichever is tighter.
  const chart = Math.max(Math.min(width * 0.94, (height - 260) * 2), 0);

  return {
    base: height / 2 + chart / 4 - 60,
    height,
    left: (width - chart) / 2,
    scale: chart / TOTAL_CHAPTERS,
    width,
  };
}

export function strokeArc(
  context: CanvasRenderingContext2D,
  arc: Arc,
  layout: Layout,
  camera: Camera,
  progress: number,
) {
  const { radius, x, y } = circle(arc, layout);
  const centre = x * camera.k + camera.x;
  const size = radius * camera.k;

  if (centre + size < 0 || centre - size > layout.width) return;

  context.beginPath();
  context.arc(
    centre,
    y * camera.k + camera.y,
    size,
    Math.PI,
    Math.PI * (1 + progress),
  );
  context.stroke();
}

/** Zooms so that the screen point (px, py) stays where it is. */
export function zoomAt(
  camera: Camera,
  factor: number,
  px: number,
  py: number,
  layout: Layout,
) {
  const k = Math.min(Math.max(camera.k * factor, 1), MAX_ZOOM);
  const ratio = k / camera.k;

  return clamp(
    { k, x: px - (px - camera.x) * ratio, y: py - (py - camera.y) * ratio },
    layout,
  );
}

/** A thin beam of light between the testaments. */
function drawDivider(
  context: CanvasRenderingContext2D,
  x: number,
  top: number,
) {
  const beam = context.createLinearGradient(0, top - 90, 0, top + 120);

  beam.addColorStop(0, 'rgb(255 255 255 / 0%)');
  beam.addColorStop(0.45, 'rgb(255 255 255 / 90%)');
  beam.addColorStop(1, 'rgb(255 255 255 / 0%)');
  context.fillStyle = beam;
  context.fillRect(x - 0.75, top - 90, 1.5, 210);
}

let glow: HTMLCanvasElement | null = null;

/** A shooting star at the tip of a line that is still being drawn. */
export function drawStar(
  context: CanvasRenderingContext2D,
  arc: Arc,
  layout: Layout,
  camera: Camera,
  progress: number,
) {
  const { radius, x, y } = circle(arc, layout);
  const centreX = x * camera.k + camera.x;
  const centreY = y * camera.k + camera.y;
  const size = radius * camera.k;
  const head = Math.PI * (1 + progress);
  // The light dies down as the star lands.
  const strength = Math.min((1 - progress) * 6, 1);
  // A tail of fixed length on screen, in three fading steps.
  const tail = Math.min(120 / Math.max(size, 1), Math.PI * progress);

  context.save();
  context.strokeStyle = '#fff';
  context.lineCap = 'round';

  [1, 0.6, 0.3].forEach((part) => {
    context.globalAlpha = 0.3 * strength;
    context.lineWidth = 3.5 - part * 2;
    context.beginPath();
    context.arc(centreX, centreY, size, head - tail * part, head);
    context.stroke();
  });

  context.globalAlpha = strength;
  context.drawImage(
    glowSprite(),
    centreX + size * Math.cos(head) - 14,
    centreY + size * Math.sin(head) - 14,
    28,
    28,
  );
  context.restore();
}

/** The light at a star's head, painted once and reused. */
function glowSprite() {
  if (glow) return glow;

  glow = document.createElement('canvas');
  glow.width = glow.height = 64;

  const context = glow.getContext('2d');
  const light = context?.createRadialGradient(32, 32, 0, 32, 32, 32);

  if (context && light) {
    light.addColorStop(0, 'rgb(255 255 255 / 100%)');
    light.addColorStop(0.15, 'rgb(220 235 255 / 80%)');
    light.addColorStop(0.45, 'rgb(150 160 255 / 25%)');
    light.addColorStop(1, 'rgb(150 160 255 / 0%)');
    context.fillStyle = light;
    context.fillRect(0, 0, 64, 64);
  }

  return glow;
}
