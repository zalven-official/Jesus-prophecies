import { useQuery } from '@tanstack/react-query';

import type { ProphecyData } from '@/types/prophecy';

export function useProphecies() {
  return useQuery({
    queryFn: fetchProphecies,
    queryKey: ['prophecies'],
    staleTime: Infinity,
  });
}

async function fetchProphecies() {
  const response = await fetch(
    `${import.meta.env.BASE_URL}messianic_prophecies_with_ml.json`,
  );

  if (!response.ok) {
    throw new Error(`Could not load the prophecies (${response.status}).`);
  }

  const data = (await response.json()) as ProphecyData;

  return data.prophecies;
}
