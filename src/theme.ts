import { Platform, useColorScheme } from 'react-native';

const fontFamily = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif',
  default: 'Trebuchet MS, sans-serif',
});

export const lightTheme = {
  isDark: false,
  colors: {
    background: '#F2F6F9',
    surface: '#FFFFFF',
    surfacePressed: '#E3EDF5',
    border: '#D0DEE8',
    text: '#102A43',
    textMuted: '#486581',
    primary: '#0E7490',
    primaryPressed: '#0A5A70',
    primaryText: '#FFFFFF',
    error: '#C53030',
    errorBackground: '#FFF5F5',
  },
  sizes: {
    caption: 14,
    body: 16,
    subtitle: 18,
    title: 24,
    heading: 30,
    temperature: 56,
  },
  font: fontFamily,
};

export type Theme = typeof lightTheme;

export const darkTheme: Theme = {
  isDark: true,
  colors: {
    background: '#0B1926',
    surface: '#14293D',
    surfacePressed: '#1C3852',
    border: '#274663',
    text: '#F0F6FC',
    textMuted: '#9FB3C8',
    primary: '#22D3EE',
    primaryPressed: '#06B6D4',
    primaryText: '#082032',
    error: '#FC8181',
    errorBackground: '#2D161A',
  },
  sizes: {
    caption: 14,
    body: 16,
    subtitle: 18,
    title: 24,
    heading: 30,
    temperature: 56,
  },
  font: fontFamily,
};

export function useTheme(): Theme {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}
