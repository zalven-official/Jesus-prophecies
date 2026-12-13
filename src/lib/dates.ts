import type { Prophecy } from '@/types/prophecy';

/**
 * Rough traditional dates, in years BC, for when each book was written. Many
 * scholars date several of them (the Torah, parts of Isaiah, Daniel) later.
 */
const WRITTEN_BC: Record<string, number> = {
  '1 Chronicles': 430,
  '1 Kings': 560,
  '1 Samuel': 930,
  '2 Kings': 560,
  '2 Samuel': 930,
  Amos: 760,
  Daniel: 535,
  Deuteronomy: 1400,
  Exodus: 1400,
  Ezekiel: 580,
  Genesis: 1400,
  Habakkuk: 605,
  Haggai: 520,
  Hosea: 750,
  Isaiah: 700,
  Jeremiah: 600,
  Job: 1000,
  Joel: 800,
  Jonah: 760,
  Joshua: 1370,
  Judges: 1050,
  Lamentations: 586,
  Leviticus: 1400,
  Malachi: 430,
  Micah: 720,
  Numbers: 1400,
  Proverbs: 950,
  Psalm: 1000,
  Zechariah: 520,
};

/** About when Jesus' ministry and death took place, in years AD. */
const JESUS_AD = 30;

/** The Old Testament closes with Malachi. */
export const SILENT_YEARS = 400;

/** When the earliest reference was written and how long before Jesus that was. */
export function estimateGap(prophecy: Prophecy) {
  const book = prophecy.old_testament_references[0]?.replace(/\s+\d.*$/, '');
  const written = WRITTEN_BC[book === 'Psalms' ? 'Psalm' : (book ?? '')];

  if (!written) return null;

  // There is no year 0 between 1 BC and AD 1.
  const years = Math.round((written + JESUS_AD - 1) / 10) * 10;

  return { written, years };
}
