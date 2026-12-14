import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { Prophecy } from '@/types/prophecy';

import { HomePage } from '@/components/home-page';
import {
  buildArcs,
  GAP,
  locate,
  NEW_TESTAMENT_START,
  TOTAL_CHAPTERS,
} from '@/lib/arcs';
import { cameraAt, introLength } from '@/lib/camera-path';
import { HOME, measure, zoomAt } from '@/lib/chart';
import { estimateGap } from '@/lib/dates';
import { EMPTY_FILTERS, filterProphecies } from '@/lib/filters';
import { IDENTIFIED_AS_GOD } from '@/lib/identity';
import { FEATURED, orderForIntro, schedule, SOLO_LINES } from '@/lib/intro';

import data from '../../public/messianic_prophecies_with_ml.json';

const prophecies = data.prophecies as Prophecy[];

describe('home page', () => {
  afterEach(() => vi.restoreAllMocks());

  it('places every reference in the data on the chart', () => {
    const references = prophecies.flatMap((prophecy) => [
      ...prophecy.old_testament_references,
      ...prophecy.new_testament_references,
    ]);

    // Both testaments are the same length.
    expect(TOTAL_CHAPTERS - NEW_TESTAMENT_START).toBe(929);
    expect(NEW_TESTAMENT_START).toBe(929 + GAP);
    expect(locate('Malachi 4:5')).toBeLessThan(929);
    expect(locate('Matthew 1:1')).toBeGreaterThan(929 + GAP);
    expect(
      references.filter((reference) => locate(reference) === null),
    ).toEqual([]);
    expect(buildArcs(prophecies).every((arc) => arc.from < arc.to)).toBe(true);
  });

  it('opens with the featured prophecies', () => {
    const all = buildArcs(prophecies);
    const arcs = orderForIntro(all);
    const solo = arcs.slice(0, SOLO_LINES);

    expect(solo.map((arc) => arc.prophecy.id)).toEqual(
      FEATURED.map(({ id }) => id),
    );
    expect(
      solo.every((arc, index) =>
        arc.prophecy.old_testament_references.includes(
          FEATURED[index].reference,
        ),
      ),
    ).toBe(true);
    expect(arcs).toHaveLength(all.length);
  });

  it('scatters the later lines across the Bible', () => {
    const arcs = orderForIntro(buildArcs(prophecies));
    const early = arcs.slice(SOLO_LINES, SOLO_LINES + 100);

    expect(early.filter((arc) => arc.from > 500).length).toBeGreaterThan(30);
    expect(orderForIntro(buildArcs(prophecies))).toEqual(arcs);
  });

  it('draws the lines faster and faster', () => {
    const durations = schedule(1000)
      .slice(0, SOLO_LINES)
      .map((step) => step.duration);

    expect(durations).toEqual([...durations].sort((a, b) => b - a));
  });

  it('never makes the opening camera jump', () => {
    const arcs = orderForIntro(buildArcs(prophecies));
    const steps = schedule(arcs.length);
    const layout = measure(1280, 740);
    const jumps: number[] = [];
    let last = cameraAt(0, arcs, steps, layout, 450);

    // Sampled at 60 frames a second.
    for (let time = 0; time < introLength(steps); time += 1 / 60) {
      const next = cameraAt(time, arcs, steps, layout, 450);

      if (Math.abs(Math.log(next.k / last.k)) > 0.1) jumps.push(time);
      last = next;
    }

    expect(jumps).toEqual([]);
    expect(
      cameraAt(introLength(steps), arcs, steps, layout, 450).k,
    ).toBeCloseTo(1);
  });

  it('holds the zoom still while an opening line is moving', () => {
    const arcs = orderForIntro(buildArcs(prophecies));
    const steps = schedule(arcs.length);
    const layout = measure(1280, 740);

    for (const { duration, start } of steps.slice(0, SOLO_LINES)) {
      const zoom = [0.01, 0.5, 0.99].map(
        (part) => cameraAt(start + duration * part, arcs, steps, layout, 450).k,
      );

      expect(new Set(zoom).size).toBe(1);
    }
  });

  it('estimates a gap for every prophecy', () => {
    expect(prophecies.filter((prophecy) => !estimateGap(prophecy))).toEqual([]);
    expect(
      estimateGap(prophecies.find((prophecy) => prophecy.id === 15)!),
    ).toEqual({ written: 720, years: 750 });
  });

  it('filters to the passages that identify Jesus as God', () => {
    const shown = filterProphecies(data.prophecies as Prophecy[], {
      ...EMPTY_FILTERS,
      identity: 'god',
    });

    // Every picked id has to exist in the data.
    expect(shown).toHaveLength(Object.keys(IDENTIFIED_AS_GOD).length);
    expect(shown.map(({ id }) => id)).toContain(233);
  });

  it('keeps the zoom within its limits', () => {
    const layout = measure(1000, 700);

    expect(zoomAt(HOME, 0.5, 500, 350, layout)).toEqual(HOME);
    expect(zoomAt(HOME, 1000, 500, 350, layout).k).toBe(60);
  });

  it('opens the sources from the bottom of the page', async () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ json: () => data, ok: true }),
    );
    render(
      <QueryClientProvider client={new QueryClient()}>
        <HomePage />
      </QueryClientProvider>,
    );

    const user = userEvent.setup();

    await user.click(await screen.findByRole('button', { name: 'Sources' }));

    expect(
      await screen.findByRole('heading', {
        name: /audit and expansion report/,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('img', { name: /ROC curves/ })).toHaveLength(1);
  });

  it('shows the arc diagram once loaded and filters it', async () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ json: () => data, ok: true }),
    );

    render(
      <QueryClientProvider client={new QueryClient()}>
        <HomePage />
      </QueryClientProvider>,
    );

    expect(
      await screen.findByRole('img', { name: /405 prophecies/ }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Skip intro' }));

    expect(
      screen.getByRole('heading', { name: 'Jesus fulfills the Old Testament' }),
    ).toBeInTheDocument();

    const user = userEvent.setup();

    await user.click(screen.getByRole('combobox', { name: 'All types' }));
    await user.click(await screen.findByRole('option', { name: 'Direct' }));

    const direct = prophecies.filter(
      ({ prophecy_type }) => prophecy_type === 'Direct',
    );

    expect(
      screen.getByRole('img', {
        name: new RegExp(`${direct.length} prophecies`),
      }),
    ).toBeInTheDocument();
  });
});
