import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'recent-searches';

export async function loadRecent(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((c): c is string => typeof c === 'string') : [];
  } catch {
    return [];
  }
}

export async function saveRecent(list: string[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}