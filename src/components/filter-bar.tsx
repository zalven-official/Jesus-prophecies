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
                .sort()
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
    </search>
  );
}
