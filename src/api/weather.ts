import { describeWeather } from '../lib/describeWeather';

export interface City {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export interface CurrentWeather {
  temperature: number;
  humidity: number;
  weatherCode: number;
  condition: string;
}

export async function searchCity(name: string): Promise<City> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    name.trim()
  )}&count=1`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to search city');
  }

  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error('City not found');
  }

  const first = data.results[0];
  return {
    name: first.name,
    latitude: first.latitude,
    longitude: first.longitude,
    country: first.country,
  };
}

export async function getCurrentWeather(
  latitude: number,
  longitude: number
): Promise<CurrentWeather> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch weather');
  }

  const data = await response.json();
  const current = data.current;

  return {
    temperature: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    weatherCode: current.weather_code,
    condition: describeWeather(current.weather_code),
  };
}