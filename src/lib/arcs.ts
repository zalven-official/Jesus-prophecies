import type { Prophecy } from '@/types/prophecy';

type Book = [name: string, chapters: number];

const OLD_TESTAMENT: Book[] = [
  ['Genesis', 50],
  ['Exodus', 40],
  ['Leviticus', 27],
  ['Numbers', 36],
  ['Deuteronomy', 34],
  ['Joshua', 24],
  ['Judges', 21],
  ['Ruth', 4],
  ['1 Samuel', 31],
  ['2 Samuel', 24],
  ['1 Kings', 22],
  ['2 Kings', 25],
  ['1 Chronicles', 29],
  ['2 Chronicles', 36],
  ['Ezra', 10],
  ['Nehemiah', 13],
  ['Esther', 10],
  ['Job', 42],
  ['Psalm', 150],
  ['Proverbs', 31],
  ['Ecclesiastes', 12],
  ['Song of Solomon', 8],
  ['Isaiah', 66],
  ['Jeremiah', 52],
  ['Lamentations', 5],
  ['Ezekiel', 48],
  ['Daniel', 12],
  ['Hosea', 14],
  ['Joel', 3],
  ['Amos', 9],
  ['Obadiah', 1],
  ['Jonah', 4],
  ['Micah', 7],
  ['Nahum', 3],
  ['Habakkuk', 3],
  ['Zephaniah', 3],
  ['Haggai', 2],
  ['Zechariah', 14],
  ['Malachi', 4],
];

const NEW_TESTAMENT: Book[] = [
  ['Matthew', 28],
  ['Mark', 16],
  ['Luke', 24],
  ['John', 21],
  ['Acts', 28],
  ['Romans', 16],
  ['1 Corinthians', 16],
  ['2 Corinthians', 13],
  ['Galatians', 6],
  ['Ephesians', 6],
  ['Philippians', 4],
  ['Colossians', 4],
  ['1 Thessalonians', 5],
  ['2 Thessalonians', 3],
  ['1 Timothy', 6],
  ['2 Timothy', 4],
  ['Titus', 3],
  ['Philemon', 1],
  ['Hebrews', 13],
  ['James', 5],
  ['1 Peter', 5],
  ['2 Peter', 3],
  ['1 John', 5],
  ['2 John', 1],
  ['3 John', 1],
  ['Jude', 1],
  ['Revelation', 22],
];

/** Empty space between the testaments, measured in chapters. */
export const GAP = 24;

const chaptersIn = (books: Book[]) =>
  books.reduce((sum, [, chapters]) => sum + chapters, 0);

const OLD_CHAPTERS = chaptersIn(OLD_TESTAMENT);

/**
 * The New Testament has far fewer chapters, so each one is drawn wider to give
 * both testaments the same length.
 */
export const NEW_UNIT = OLD_CHAPTERS / chaptersIn(NEW_TESTAMENT);

/** Position where the New Testament begins, after the gap. */
export const NEW_TESTAMENT_START = OLD_CHAPTERS + GAP;

let offset = 0;

export const BOOKS = [...OLD_TESTAMENT, ...NEW_TESTAMENT].map(
  ([name, chapters], index) => {
    if (index === OLD_TESTAMENT.length) offset = NEW_TESTAMENT_START;

    /** Width of one chapter. */
    const unit = index < OLD_TESTAMENT.length ? 1 : NEW_UNIT;
    const book = { chapters, name, start: offset, unit };
    offset += chapters * unit;
    return book;
  },
);

/** Width of the whole chart: two equal testaments and the gap. */
export const TOTAL_CHAPTERS = NEW_TESTAMENT_START + OLD_CHAPTERS;

export type Arc = {
  from: number;
  prophecy: Prophecy;
  to: number;
};

/** One arc for every Old and New Testament reference pair. */
export function buildArcs(prophecies: Prophecy[]) {
  const arcs: Arc[] = prophecies.flatMap((prophecy) =>
    prophecy.old_testament_references.flatMap((oldReference) =>
      prophecy.new_testament_references.flatMap((newReference) => {
        const from = locate(oldReference);
        const to = locate(newReference);

        return from === null || to === null ? [] : [{ from, prophecy, to }];
      }),
    ),
  );

  return arcs.sort((a, b) => a.from - b.from);
}

/** How many times each cited chapter is cited, and where it sits. */
export function countByChapter(prophecies: Prophecy[]) {
  const cited = new Map<number, { count: number; width: number }>();

  for (const prophecy of prophecies) {
    for (const reference of [
      ...prophecy.old_testament_references,
      ...prophecy.new_testament_references,
    ]) {
      const position = locate(reference);

      if (position === null) continue;

      const book = BOOKS.filter((entry) => entry.start <= position).at(-1)!;
      const at =
        book.start +
        Math.floor((position - book.start) / book.unit) * book.unit;
      const chapter = cited.get(at) ?? { count: 0, width: book.unit };

      chapter.count += 1;
      cited.set(at, chapter);
    }
  }

  return [...cited].map(([at, chapter]) => ({ at, ...chapter }));
}

/** Position of a reference along the whole Bible, in chapters. */
export function locate(reference: string) {
  const match = reference.match(/^(.*?)\s+(\d+)(?::(\d+))?/);

  if (!match) return null;

  const [, name, first, second] = match;
  const book = BOOKS.find(
    (entry) => entry.name === (name === 'Psalms' ? 'Psalm' : name),
  );

  if (!book) return null;

  // One-chapter books are cited by verse alone, as in "Jude 14".
  const chapter = book.chapters === 1 ? 1 : Number(first);
  const verse = Number(second ?? (book.chapters === 1 ? first : 0));

  return book.start + (chapter - 1 + Math.min(verse, 60) / 61) * book.unit;
}

// Short arcs are violet and long ones olive, with bands between.
const HUES = [290, 215, 345, 165, 30, 125, 62];

/** Colour of an arc, from its span as a share of the whole Bible. */
export function arcColor(span: number, alpha: number) {
  const scaled = Math.min(Math.max(span, 0), 1) * (HUES.length - 1);
  const index = Math.min(Math.floor(scaled), HUES.length - 2);
  const start = HUES[index];
  const turn = ((HUES[index + 1] - start + 540) % 360) - 180;
  const hue = (start + turn * (scaled - index) + 360) % 360;

  return `hsl(${hue} 65% 58% / ${alpha})`;
}
