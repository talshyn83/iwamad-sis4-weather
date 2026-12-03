import { describe, expect, it } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('puts the newest city first', () => {
    expect(addRecent(['Oslo'], 'Almaty')).toEqual(['Almaty', 'Oslo']);
  });

  it('removes duplicates, ignoring case, and moves the city to the front', () => {
    expect(addRecent(['Oslo', 'Almaty', 'Kyoto'], 'almaty')).toEqual(['almaty', 'Oslo', 'Kyoto']);
  });

  it('keeps at most 5 cities', () => {
    const list = ['A', 'B', 'C', 'D', 'E'];
    const result = addRecent(list, 'F');
    expect(result).toEqual(['F', 'A', 'B', 'C', 'D']);
    expect(result).toHaveLength(5);
  });

  it('does not mutate the original list', () => {
    const list = ['Oslo'];
    addRecent(list, 'Kyoto');
    expect(list).toEqual(['Oslo']);
  });
});

describe('removeRecent', () => {
  it('removes a city, ignoring case', () => {
    expect(removeRecent(['Oslo', 'Almaty'], 'ALMATY')).toEqual(['Oslo']);
  });

  it('leaves the list unchanged when the city is not there', () => {
    expect(removeRecent(['Oslo'], 'Kyoto')).toEqual(['Oslo']);
  });
});