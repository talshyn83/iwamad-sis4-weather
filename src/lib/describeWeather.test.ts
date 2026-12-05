import { describe, expect, it } from 'vitest';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it('maps codes from the table to words', () => {
    expect(describeWeather(0)).toBe('Clear');
    expect(describeWeather(2)).toBe('Partly cloudy');
    expect(describeWeather(3)).toBe('Cloudy');
    expect(describeWeather(48)).toBe('Fog');
    expect(describeWeather(55)).toBe('Drizzle');
    expect(describeWeather(81)).toBe('Rain');
    expect(describeWeather(86)).toBe('Snow');
    expect(describeWeather(99)).toBe('Thunderstorm');
  });

  it('returns Unknown for anything else', () => {
    expect(describeWeather(4)).toBe('Unknown');
    expect(describeWeather(-1)).toBe('Unknown');
  });
});