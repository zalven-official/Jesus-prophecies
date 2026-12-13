import { useEffect, useRef } from 'react';

import type { Arc } from '@/lib/arcs';
import type { Camera } from '@/lib/chart';

import { drawCaptions } from '@/lib/captions';
import { drawStar, measure } from '@/lib/chart';

type AmbientStarsProps = {
  arcs: Arc[];
  camera: React.RefObject<Camera>;
  /** Whether to write the names under the chart. */
  captions: boolean;
};

const STARS = 5;
const SECONDS = 3.2;

/**
 * What keeps moving over the finished chart: a few shooting stars, and the
 * names being written under it. It has its own canvas, so the thousands of
 * lines underneath are not redrawn.
 */
export function AmbientStars({ arcs, camera, captions }: AmbientStarsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Kept across filtering, so the names are only written once.
  const writtenSince = useRef<null | number>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    const still = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (!canvas || !context) return;

    if (!captions) writtenSince.current = null;

    const pick = () => arcs[Math.floor(Math.random() * arcs.length)];
    const stars = Array.from(
      { length: still || !arcs.length ? 0 : STARS },
      (_, index) => ({
        arc: pick(),
        // Spread out, so they do not all set off together.
        born: performance.now() + (index / STARS) * SECONDS * 1000,
      }),
    );
    let frame = 0;

    const step = (now: number) => {
      const layout = measure(canvas.clientWidth, canvas.clientHeight);
      const ratio = window.devicePixelRatio || 1;
      const width = Math.round(layout.width * ratio);
      const height = Math.round(layout.height * ratio);

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, layout.width, layout.height);

      if (captions) {
        writtenSince.current ??= now;

        const elapsed = still ? Infinity : (now - writtenSince.current) / 1000;

        drawCaptions(context, layout, camera.current, elapsed);
      }

      context.globalCompositeOperation = 'lighter';

      for (const star of stars) {
        const progress = (now - star.born) / (SECONDS * 1000);

        if (progress >= 1) {
          star.arc = pick();
          star.born = now;
        } else if (progress > 0) {
          drawStar(context, star.arc, layout, camera.current, progress);
        }
      }

      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, [arcs, camera, captions]);

  return (
    <canvas
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
      ref={canvasRef}
    />
  );
}
