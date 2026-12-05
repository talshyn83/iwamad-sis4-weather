import { useQuery } from '@tanstack/react-query';
import { City, CurrentWeather, getCurrentWeather, searchCity } from './weather';

export interface CityWeatherData {
  city: City;
  weather: CurrentWeather;
}

export function useCityWeather(name: string) {
  const normalizedName = name.trim().toLowerCase();

  return useQuery<CityWeatherData, Error>({
    queryKey: ['weather', normalizedName],
    queryFn: async () => {
      const city = await searchCity(name);
      const weather = await getCurrentWeather(city.latitude, city.longitude);
      return { city, weather };
    },
    enabled: normalizedName.length > 0,
    staleTime: 5 * 60 * 1000,
    networkMode: 'always',
    retry: (count, error) => error.message !== 'City not found' && count < 2,
  });
}