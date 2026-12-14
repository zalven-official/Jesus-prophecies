import type { Filters } from '@/lib/filters';
import type { Prophecy } from '@/types/prophecy';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { EMPTY_FILTERS } from '@/lib/filters';

// Confidence runs from strongest to weakest; other choices are alphabetical.
const CONFIDENCE_ORDER = ['High', 'Moderate', 'Low'];

type FilterBarProps = {
  filters: Filters;
  onChange: (filters: Filters) => void;
  prophecies: Prophecy[];
  shown: number;
};

const SELECTS = [
  {
    field: null,
    key: 'identity',
    label: 'Who is Jesus?',
    width: 'w-[calc(50%-0.25rem)] sm:w-44',
  },
  {
    field: 'prophecy_type',
    key: 'type',
    label: 'All types',
    width: 'w-[calc(50%-0.25rem)] sm:w-32',
  },
  {
    field: 'category',
    key: 'category',
    label: 'All categories',
    width: 'w-[calc(50%-0.25rem)] sm:w-56',
  },
  {
    field: 'classification_confidence',
    key: 'confidence',
    label: 'All confidence',
    width: 'w-[calc(50%-0.25rem)] sm:w-40',
  },
] as const;

export function FilterBar({
  filters,
  onChange,
  prophecies,
  shown,
}: FilterBarProps) {
  return (
    // shrink-0 stops the page's column layout from squashing the row.
    <search className="flex shrink-0 flex-wrap items-center justify-center gap-2 px-4 py-3">
      <Input
        aria-label="Search prophecies"
        className="h-9 w-full sm:w-60"
        onChange={(event) =>
          onChange({ ...filters, search: event.target.value })
        }
        placeholder="Search a verse or word…"
        type="search"
        value={filters.search}
      />
      {SELECTS.map(({ field, key, label, width }) => {
        // An empty filter is the "All …" choice.
        const items = [
          { label, value: '' },
          // Who Jesus is comes from a picked list, not a column of the data.
          ...(field
            ? [...new Set(prophecies.map((prophecy) => prophecy[field]))]
                .sort((a, b) =>
                  field === 'classification_confidence'
                    ? CONFIDENCE_ORDER.indexOf(a) - CONFIDENCE_ORDER.indexOf(b)
                    : a.localeCompare(b),
                )
                .map((option) => ({ label: option as string, value: option }))
            : [{ label: 'Identified as God', value: 'god' }]),
        ];

        return (
          <Select
            items={items}
            key={key}
            onValueChange={(value) =>
              onChange({ ...filters, [key]: value ?? '' })
            }
            value={filters[key]}
          >
            <SelectTrigger
              aria-label={label}
              className={`data-[size=default]:h-9 ${width}`}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              alignItemWithTrigger={false}
              // As wide as the longest choice, not just the button.
              className="w-auto min-w-(--anchor-width)"
            >
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      })}
      <Button
        className="h-9"
        onClick={() => onChange(EMPTY_FILTERS)}
        variant="outline"
      >
        Reset
      </Button>
      <output className="text-muted-foreground text-sm tabular-nums">
        {shown} of {prophecies.length}
      </output>
      <a
        aria-label="Source code on GitHub (opens in a new tab)"
        className="text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex size-9 items-center justify-center rounded-lg outline-none focus-visible:ring-2"
        href="https://github.com/zalven-official/Jesus-prophecies"
        rel="noreferrer"
        target="_blank"
        title="Source code on GitHub"
      >
        {/* GitHub's mark, as drawn in Octicons. */}
        <svg
          aria-hidden="true"
          className="size-5"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
        </svg>
      </a>
    </search>
  );
}
