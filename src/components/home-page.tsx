import { useCallback, useMemo, useState } from 'react';

import { ArcDiagram } from '@/components/arc-diagram';
import { FilterBar } from '@/components/filter-bar';
import { Sources } from '@/components/sources';
import { useProphecies } from '@/hooks/use-prophecies';
import { EMPTY_FILTERS, filterProphecies } from '@/lib/filters';

export function HomePage() {
  const { data, error, isPending } = useProphecies();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [playing, setPlaying] = useState(wantsMotion);

  const prophecies = useMemo(
    () => filterProphecies(data ?? [], filters),
    [data, filters],
  );
  const endIntro = useCallback(() => setPlaying(false), []);
  const replay = useCallback(() => setPlaying(true), []);

  if (isPending || error) {
    return (
      <p
        className="flex h-svh items-center justify-center text-neutral-500"
        role={error ? 'alert' : 'status'}
      >
        {error ? error.message : 'Loading prophecies…'}
      </p>
    );
  }

  return (
    <div className="relative flex h-svh flex-col">
      <FilterBar
        filters={filters}
        onChange={(next) => {
          endIntro();
          setFilters(next);
        }}
        prophecies={data}
        shown={prophecies.length}
      />
      <ArcDiagram
        onIntroEnd={endIntro}
        onReplay={replay}
        playing={playing}
        prophecies={prophecies}
      />
      <Sources />
    </div>
  );
}

function wantsMotion() {
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}
