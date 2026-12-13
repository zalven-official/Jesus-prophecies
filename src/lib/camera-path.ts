import type { Arc } from '@/lib/arcs';
import type { Camera, Layout } from '@/lib/chart';
import type { Step } from '@/lib/intro';

import { circle, frameDrawn, HOME } from '@/lib/chart';
import { ease, progressOf, SOLO_LINES, TRAVEL } from '@/lib/intro';

/** Zoom while following a line, as a multiple of the zoom that shows all of it. */
const CLOSE_UP = 2;
const MIN_CLOSE_UP = 2;
const MAX_CLOSE_UP = 5;
const PULL_BACK = 8;

/**
 * Where the camera is at a moment of the opening. Between featured lines it
 * zooms out only far enough to see the whole of the next one, zooms in to its
 * verse, then follows it as it connects. `room` is the height left above the
 * title.
 */
export function cameraAt(
  time: number,
  arcs: Arc[],
  steps: Step[],
  layout: Layout,
  room: number,
): Camera {
  const count = Math.min(arcs.length, SOLO_LINES);

  for (let index = 0; index < count; index += 1) {
    const { duration, start } = steps[index];

    if (time < start) {
      const next = follow(arcs[index], layout, 0, room);
      const half = TRAVEL / 2;
      const into = time - (start - half);
      // The first line opens from the full chart.
      const whole = index ? overview(arcs[index], layout, room) : HOME;

      if (into >= 0) return blend(whole, next, ease(into / half), layout);
      if (!index) return HOME;

      const last = follow(arcs[index - 1], layout, 1, room);
      const out = Math.max((time - (start - TRAVEL)) / half, 0);

      return blend(last, whole, ease(out), layout);
    }

    if (time <= start + duration) {
      const progress = ease(progressOf(steps[index], time));

      return follow(arcs[index], layout, progress, room);
    }
  }

  const { duration, start } = steps[count - 1];
  const last = follow(arcs[count - 1], layout, 1, room);
  const amount = Math.min((time - start - duration) / PULL_BACK, 1);

  return blend(last, HOME, ease(amount), layout);
}

/** When the opening is over: every line drawn and the whole chart in view. */
export function introLength(steps: Step[]) {
  const solo = steps[Math.min(steps.length, SOLO_LINES) - 1];
  const last = steps[steps.length - 1];

  return Math.max(
    last.start + last.duration,
    solo.start + solo.duration + PULL_BACK,
  );
}

/**
 * Moves between two views by zooming about a fixed point, so nothing on screen
 * slides or jumps. `amount` runs from 0 to 1.
 */
function blend(
  from: Camera,
  to: Camera,
  amount: number,
  { height, width }: Layout,
): Camera {
  const k = from.k * (to.k / from.k) ** amount;
  const share =
    Math.abs(to.k - from.k) < 0.001
      ? amount
      : (1 / k - 1 / from.k) / (1 / to.k - 1 / from.k);
  const centre = (camera: Camera) => ({
    x: (width / 2 - camera.x) / camera.k,
    y: (height / 2 - camera.y) / camera.k,
  });
  const a = centre(from);
  const b = centre(to);

  return {
    k,
    x: width / 2 - (a.x + (b.x - a.x) * share) * k,
    y: height / 2 - (a.y + (b.y - a.y) * share) * k,
  };
}

/**
 * The view while one line is drawn: the zoom holds still and the camera stays
 * on the tip.
 */
function follow(
  arc: Arc,
  layout: Layout,
  progress: number,
  room: number,
): Camera {
  const whole = overview(arc, layout, room).k;
  const k = Math.min(Math.max(whole * CLOSE_UP, MIN_CLOSE_UP), MAX_CLOSE_UP);
  const { radius, x, y } = circle(arc, layout);
  const angle = Math.PI * (1 + progress);

  return {
    k,
    x: layout.width / 2 - (x + radius * Math.cos(angle)) * k,
    y: 16 + room / 2 - (y + radius * Math.sin(angle)) * k,
  };
}

/** The view that holds the whole of one line, used when switching lines. */
function overview(arc: Arc, layout: Layout, room: number): Camera {
  const box = frameDrawn(arc, layout, 1);
  const fit = Math.min((layout.width * 0.8) / box.width, room / box.height);
  const k = Math.min(Math.max(fit, 1), MAX_CLOSE_UP);

  return {
    k,
    x: layout.width / 2 - box.x * k,
    y: 16 + room / 2 - box.y * k,
  };
}
