import type { Prophecy } from '@/types/prophecy';

export type Filters = {
  category: string;
  confidence: string;
  search: string;
  type: string;
};

export const EMPTY_FILTERS: Filters = {
  category: '',
  confidence: '',
  search: '',
  type: '',
};

export function filterProphecies(prophecies: Prophecy[], filters: Filters) {
  const search = filters.search.trim().toLowerCase();

  return prophecies.filter(
    (prophecy) =>
      (!filters.type || prophecy.prophecy_type === filters.type) &&
      (!filters.category || prophecy.category === filters.category) &&
      (!filters.confidence ||
        prophecy.classification_confidence === filters.confidence) &&
      (!search ||
        [
          prophecy.prophecy_title,
          prophecy.old_testament_summary,
          prophecy.fulfillment_explanation,
          ...prophecy.old_testament_references,
          ...prophecy.new_testament_references,
        ]
          .join(' ')
          .toLowerCase()
          .includes(search)),
  );
}
