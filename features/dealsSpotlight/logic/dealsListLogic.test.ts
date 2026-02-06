import type { Deal } from '../model/deal';
import { selectDeals } from './dealsListLogic';

const SAMPLE: Deal[] = [
  {
    id: 'a',
    title: 'A',
    description: '',
    category: 'Phones',
    price: 300,
    discountPercentage: 10,
    refurbedScore: 70,
    rating: 4.2,
  },
  {
    id: 'b',
    title: 'B',
    description: '',
    category: 'Phones',
    price: 200,
    discountPercentage: 15,
    refurbedScore: 95,
    rating: 4.8,
  },
  {
    id: 'c',
    title: 'C',
    description: '',
    category: 'Phones',
    price: 250,
    discountPercentage: 20,
    refurbedScore: 85,
    rating: 4.5,
  },
];

it('selectDeals filters by minScore then sorts by price asc', () => {
  const result = selectDeals(SAMPLE, { sortKey: 'price', direction: 'asc', minScore: 80 });
  expect(result.map((d) => d.id)).toEqual(['b', 'c']);
});

it('selectDeals sorts by refurbedScore desc', () => {
  const result = selectDeals(SAMPLE, { sortKey: 'refurbedScore', direction: 'desc', minScore: null });
  expect(result.map((d) => d.id)).toEqual(['b', 'c', 'a']);
});


