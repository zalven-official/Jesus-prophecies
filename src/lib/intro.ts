import type { Arc } from '@/lib/arcs';

export type Step = {
  duration: number;
  start: number;
};

type Featured = {
  id: number;
  reference: string;
  /** King James Version, which is in the public domain. */
  verse: string;
};

/** The opening lines, in the order they are drawn. */
export const FEATURED: Featured[] = [
  {
    id: 1,
    reference: 'Genesis 3:15',
    verse:
      'And I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel.',
  },
  {
    id: 233,
    reference: 'Isaiah 9:6',
    verse:
      'For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.',
  },
  {
    id: 3,
    reference: 'Genesis 12:3',
    verse:
      'And I will bless them that bless thee, and curse him that curseth thee: and in thee shall all families of the earth be blessed.',
  },
  {
    id: 174,
    reference: 'Isaiah 53:5',
    verse:
      'But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.',
  },
  {
    id: 15,
    reference: 'Micah 5:2',
    verse:
      'But thou, Bethlehem Ephratah, though thou be little among the thousands of Judah, yet out of thee shall he come forth unto me that is to be ruler in Israel; whose goings forth have been from of old, from everlasting.',
  },
];

export const SOLO_LINES = FEATURED.length;

/** Drawing time of each opening line: slow, then faster. */
const DRAW = [7, 6, 5, 4.5, 4];
const REST = 18;
/** Long enough to see each of the later lines cross the sky. */
const STREAK = 1.4;

/** Time to zoom out from one opening line and in to the next. */
export const TRAVEL = 3;

/** Starts and stops gently, with no sudden change of speed. */
export function ease(value: number) {
  return value ** 3 * (value * (value * 6 - 15) + 10);
}

/**
 * The featured lines first, then the rest scattered in no particular order. When a filter hides a
 * featured prophecy, the next one in order takes its place.
 */
export function orderForIntro(arcs: Arc[]) {
  const rest = [...arcs].sort((a, b) => a.from - b.from);
  const solo: Arc[] = [];
  const take = (arc: Arc) => {
    solo.push(arc);
    rest.splice(rest.indexOf(arc), 1);
  };

  for (const { id } of FEATURED) {
    const arc = rest.find((other) => other.prophecy.id === id);

    if (arc) take(arc);
  }

  while (solo.length < SOLO_LINES) {
    const arc = rest.find((other) =>
      solo.every((chosen) => chosen.prophecy !== other.prophecy),
    );

    if (!arc) break;

    take(arc);
  }

  return [...solo, ...shuffle(rest)];
}

export function progressOf({ duration, start }: Step, time: number) {
  return Math.min(Math.max((time - start) / duration, 0), 1);
}

/** When each line starts drawing. */
export function schedule(count: number): Step[] {
  // The first line only needs to zoom in.
  let elapsed = TRAVEL / 2;

  return Array.from({ length: count }, (_, index) => {
    if (index < SOLO_LINES) {
      const step = { duration: DRAW[index], start: elapsed };
      elapsed += DRAW[index] + TRAVEL;
      return step;
    }

    // Square-root start times: the lines keep arriving faster.
    const share = Math.sqrt(
      (index - SOLO_LINES) / Math.max(count - SOLO_LINES, 1),
    );

    return { duration: STREAK, start: elapsed - TRAVEL + share * REST };
  });
}

/** A repeatable shuffle, so a replay or a filter does not reorder at random. */
function shuffle<T>(items: T[]) {
  const result = [...items];
  let seed = 7;

  for (let index = result.length - 1; index > 0; index -= 1) {
    seed = (seed * 48271) % 2147483647;
    const other = seed % (index + 1);
    [result[index], result[other]] = [result[other], result[index]];
  }

  return result;
}
