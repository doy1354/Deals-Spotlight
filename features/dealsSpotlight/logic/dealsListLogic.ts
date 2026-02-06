import type { Deal } from '../model/deal';

export type DealsSortKey = 'price' | 'refurbedScore';
export type DealsSortDirection = 'asc' | 'desc';

export type DealsListQuery = {
  sortKey: DealsSortKey;
  direction: DealsSortDirection;
  minScore?: number | null;
};

export function filterDeals(deals: readonly Deal[], minScore?: number | null) {
  if (minScore == null) return deals.slice();
  return deals.filter((d) => d.refurbedScore >= minScore);
}

export function sortDeals(
  deals: readonly Deal[],
  sortKey: DealsSortKey,
  direction: DealsSortDirection
) {
  const multiplier = direction === 'asc' ? 1 : -1;
  const copy = deals.slice();

  copy.sort((a, b) => {
    const aValue = a[sortKey];
    const bValue = b[sortKey];
    if (aValue === bValue) return 0;
    return aValue < bValue ? -1 * multiplier : 1 * multiplier;
  });

  return copy;
}

export function selectDeals(deals: readonly Deal[], query: DealsListQuery) {
  const filtered = filterDeals(deals, query.minScore);
  return sortDeals(filtered, query.sortKey, query.direction);
}


