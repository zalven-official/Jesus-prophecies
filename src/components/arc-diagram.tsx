import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import type { Camera, Layout } from '@/lib/chart';
import type { Prophecy } from '@/types/prophecy';

import { AmbientStars } from '@/components/ambient-stars';
import { Finale } from '@/components/finale';
import { ProphecyCard } from '@/components/prophecy-card';
import { buildArcs, countByChapter } from '@/lib/arcs';
import { cameraAt, introLength } from '@/lib/camera-path';
import {
  circle,
  clamp,
  drawArcs,
  drawAxis,
  HOME,
  measure,
  strokeArc,
  zoomAt,
} from '@/lib/chart';
import { drawRipples, drawSky } from '@/lib/effects';
import {
  ease,
  FEATURED,
  orderForIntro,
  progressOf,
  schedule,
  SOLO_LINES,
  TRAVEL,
} from '@/lib/intro';

type ArcDiagramProps = {
  onIntroEnd: () => void;
  onReplay: () => void;
  playing: boolean;
  prophecies: Prophecy[];
};

type Hover = {
  prophecy: Prophecy;
  x: number;
  y: number;
};

const BUTTON =
  'min-w-10 rounded-full border border-white/20 bg-neutral-950 px-3 py-2 text-sm transition hover:-translate-y-0.5 hover:border-white';

export function ArcDiagram({
  onIntroEnd,
  onReplay,
  playing,
  prophecies,
}: ArcDiagramProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cameraRef = useRef<Camera>(HOME);
  const timeRef = useRef(0);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const subtitleRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<Hover | null>(null);
  const selected = hover?.prophecy ?? null;
  // Remembers which set of prophecies the ending is for, so filtering closes it.
  const [finaleFor, setFinaleFor] = useState<null | Prophecy[]>(null);
  const finale = !playing && finaleFor === prophecies;
  const closeFinale = useCallback(() => setFinaleFor(null), []);
  const [narrated, setNarrated] = useState<null | Prophecy>(null);

  const arcs = useMemo(
    () => orderForIntro(buildArcs(prophecies)),
    [prophecies],
  );
  const counts = useMemo(() => countByChapter(prophecies), [prophecies]);
  const steps = useMemo(() => schedule(arcs.length), [arcs]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) return;

    const layout = layoutOf(canvas);
    const ratio = window.devicePixelRatio || 1;
    const camera = cameraRef.current;

    const width = Math.round(layout.width * ratio);
    const height = Math.round(layout.height * ratio);

    // Reallocating the canvas every frame would make the animation stutter.
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.shadowBlur = 0;
    context.clearRect(0, 0, layout.width, layout.height);

    drawSky(context, layout, camera);
    drawArcs(
      context,
      arcs,
      layout,
      camera,
      (index) =>
        playing ? ease(progressOf(steps[index], timeRef.current)) : 1,
      (index) =>
        index < SOLO_LINES &&
        FEATURED.some(({ id }) => id === arcs[index].prophecy.id),
    );
    drawAxis(context, counts, layout, camera);

    if (playing) {
      drawRipples(context, arcs, steps, timeRef.current, layout, camera);
    }

    if (!selected) return;

    context.strokeStyle = '#fff';
    context.shadowColor = '#fff';
    context.shadowBlur = 8;
    context.lineWidth = 2;
    arcs
      .filter((arc) => arc.prophecy === selected)
      .forEach((arc) => strokeArc(context, arc, layout, camera, 1));
  }, [arcs, counts, playing, selected, steps]);

  useEffect(() => {
    draw();
    window.addEventListener('resize', draw);

    return () => window.removeEventListener('resize', draw);
  }, [draw]);

  // The opening: the camera's path is worked out from the time alone, so it
  // never jumps, and nothing waits.
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!playing || !canvas || !arcs.length) return;

    // Room for the last ripples to fade.
    const end = introLength(steps) + 1;
    let frame = 0;
    let previous = performance.now();
    let narratedAt = -Infinity;
    let index = 0;

    const step = (now: number) => {
      timeRef.current += Math.min((now - previous) / 1000, 0.1);
      previous = now;

      const time = timeRef.current;
      const layout = layoutOf(canvas);
      const subtitle = subtitleRef.current?.offsetHeight ?? 0;
      // What is left above the subtitle, the buttons and the book strip.
      const room = Math.max(layout.height - subtitle - 150, 120);

      cameraRef.current = cameraAt(time, arcs, steps, layout, room);

      // A featured line is named as the camera closes in on its verse; later
      // names change no faster than they can be read.
      while (
        index < arcs.length - 1 &&
        steps[index + 1].start - TRAVEL / 2 <= time
      ) {
        index += 1;
      }

      if (index < SOLO_LINES || time - narratedAt > 3) {
        if (index >= SOLO_LINES) narratedAt = time;
        setNarrated(arcs[index].prophecy);
      }

      if (time < end) {
        draw();
        frame = requestAnimationFrame(step);
      } else {
        cameraRef.current = HOME;
        setFinaleFor(prophecies);
        onIntroEnd();
      }
    };

    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, [arcs, draw, onIntroEnd, playing, prophecies, steps]);

  const move = useCallback(
    (camera: Camera) => {
      cameraRef.current = camera;
      draw();
    },
    [draw],
  );

  const zoomCentre = (factor: number) => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const layout = layoutOf(canvas);

    closeFinale();
    onIntroEnd();
    move(
      zoomAt(cameraRef.current, factor, layout.width / 2, layout.base, layout),
    );
  };

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    // Attached by hand: React's wheel listener cannot stop the page zooming.
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      closeFinale();
      onIntroEnd();
      move(
        zoomAt(
          cameraRef.current,
          Math.exp(-event.deltaY * (event.ctrlKey ? 0.01 : 0.0015)),
          event.offsetX,
          event.offsetY,
          layoutOf(canvas),
        ),
      );
    };

    canvas.addEventListener('wheel', wheel, { passive: false });

    return () => canvas.removeEventListener('wheel', wheel);
  }, [closeFinale, move, onIntroEnd]);

  const select = (px: number, py: number, layout: Layout) => {
    const camera = cameraRef.current;
    const x = (px - camera.x) / camera.k;
    const y = (py - camera.y) / camera.k;
    let nearest: null | Prophecy = null;
    let best = 14 / camera.k;

    if (y <= layout.base) {
      arcs.forEach((arc, index) => {
        // Lines the opening has not reached yet cannot be pointed at.
        if (playing && steps[index].start > timeRef.current) return;

        const shape = circle(arc, layout);
        const gap = Math.abs(
          Math.hypot(x - shape.x, y - shape.y) - shape.radius,
        );

        if (gap < best) {
          best = gap;
          nearest = arc.prophecy;
        }
      });
    }

    setHover(nearest ? { prophecy: nearest, x: px, y: py } : null);
  };

  const point = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();

    return {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    };
  };

  const pointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const { x, y } = point(event);

    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x, y });
    closeFinale();
    select(x, y, layoutOf(event.currentTarget));
  };

  const pointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const layout = layoutOf(event.currentTarget);
    const next = point(event);
    const before = pointers.current.get(event.pointerId);

    if (!before) {
      // No pop-ups over the ending.
      if (finale) return;

      select(next.x, next.y, layout);
      return;
    }

    const other = [...pointers.current].find(
      ([id]) => id !== event.pointerId,
    )?.[1];
    pointers.current.set(event.pointerId, next);

    const camera = cameraRef.current;

    // A small wobble while tapping is not a drag.
    if (!other && Math.hypot(next.x - before.x, next.y - before.y) < 1) return;

    onIntroEnd();
    setHover(null);

    if (other) {
      const spread =
        Math.hypot(next.x - other.x, next.y - other.y) /
        (Math.hypot(before.x - other.x, before.y - other.y) || 1);

      move(
        zoomAt(
          camera,
          spread,
          (next.x + other.x) / 2,
          (next.y + other.y) / 2,
          layout,
        ),
      );
    } else {
      move(
        clamp(
          {
            k: camera.k,
            x: camera.x + next.x - before.x,
            y: camera.y + next.y - before.y,
          },
          layout,
        ),
      );
    }
  };

  const pointerEnd = (event: React.PointerEvent<HTMLCanvasElement>) => {
    pointers.current.delete(event.pointerId);
  };

  const card = hover && canvasRef.current;

  return (
    <figure className="relative m-0 min-h-0 flex-1 overflow-hidden">
      <canvas
        aria-label={`Arc diagram linking ${prophecies.length} prophecies from the Old Testament to the New Testament`}
        className="absolute inset-0 size-full cursor-grab touch-none active:cursor-grabbing"
        onPointerCancel={pointerEnd}
        onPointerDown={pointerDown}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') setHover(null);
        }}
        onPointerMove={pointerMove}
        onPointerUp={pointerEnd}
        ref={canvasRef}
        role="img"
      />
      {playing ? null : (
        <AmbientStars arcs={arcs} camera={cameraRef} captions={!finale} />
      )}
      {finale ? (
        <Finale onClose={closeFinale} total={prophecies.length} />
      ) : null}
      <figcaption className="pointer-events-none absolute inset-0 text-sm">
        {playing ? (
          <div
            className="absolute inset-x-0 bottom-16 mx-auto max-w-2xl px-4"
            ref={subtitleRef}
          >
            <h2
              className="title-in text-center text-lg font-bold [text-shadow:0_1px_6px_#000,0_0_12px_#000]"
              key={narrated?.id}
            >
              {narrated?.prophecy_title}
            </h2>
          </div>
        ) : finale ? null : (
          <p className="px-4 py-2 text-center text-neutral-500">
            {prophecies.length
              ? 'Hover or tap a line · scroll or pinch to zoom · drag to move'
              : 'No prophecies match these filters.'}
          </p>
        )}
      </figcaption>
      {hover && card ? (
        <div
          className="pointer-events-none absolute z-10 w-80 max-w-[calc(100%-1rem)]"
          role="tooltip"
          style={{
            left: Math.max(Math.min(hover.x + 16, card.clientWidth - 328), 8),
            // Above the pointer in the lower half, below it in the upper half.
            ...(hover.y > card.clientHeight / 2
              ? { bottom: card.clientHeight - hover.y + 16 }
              : { top: hover.y + 16 }),
          }}
        >
          <ProphecyCard prophecy={hover.prophecy} />
        </div>
      ) : null}
      <div className="absolute right-3 bottom-3 flex gap-2">
        {playing ? (
          <button
            className={BUTTON}
            onClick={() => {
              cameraRef.current = HOME;
              setFinaleFor(prophecies);
              onIntroEnd();
            }}
            type="button"
          >
            Skip intro
          </button>
        ) : (
          <button
            className={BUTTON}
            onClick={() => {
              timeRef.current = 0;
              closeFinale();
              setHover(null);
              onReplay();
            }}
            type="button"
          >
            ↻ Replay
          </button>
        )}
        <button
          aria-label="Zoom out"
          className={BUTTON}
          onClick={() => zoomCentre(0.5)}
          type="button"
        >
          −
        </button>
        <button
          aria-label="Zoom in"
          className={BUTTON}
          onClick={() => zoomCentre(2)}
          type="button"
        >
          +
        </button>
        <button
          className={BUTTON}
          onClick={() => {
            closeFinale();
            onIntroEnd();
            move(HOME);
          }}
          type="button"
        >
          Fit
        </button>
      </div>
    </figure>
  );
}

function layoutOf(canvas: HTMLCanvasElement) {
  return measure(canvas.clientWidth, canvas.clientHeight);
}
