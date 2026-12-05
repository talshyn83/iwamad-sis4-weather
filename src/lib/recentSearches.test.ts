import { describe, expect, it } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it('maps known Open-Meteo weather codes to descriptions', () => {
    expect(describeWeather(0)).toBe('Clear');
    expect(describeWeather(2)).toBe('Partly cloudy');
    expect(describeWeather(3)).toBe('Cloudy');
    expect(describeWeather(45)).toBe('Fog');
    expect(describeWeather(53)).toBe('Drizzle');
    expect(describeWeather(61)).toBe('Rain');
    expect(describeWeather(71)).toBe('Snow');
    expect(describeWeather(95)).toBe('Thunderstorm');
  });

  it('returns Unknown for unrecognized codes', () => {
    expect(describeWeather(999)).toBe('Unknown');
  });
});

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