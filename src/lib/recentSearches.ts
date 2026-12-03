export const MAX_RECENT = 5;

/** Newest first, no duplicates (ignoring case), at most 5. Pure. */
export function addRecent(list: string[], city: string): string[] {
  const name = city.trim();
  if (!name) return list;
  const rest = list.filter((c) => c.toLowerCase() !== name.toLowerCase());
  return [name, ...rest].slice(0, MAX_RECENT);
}

/** Removes a city (ignoring case). Pure. */
export function removeRecent(list: string[], city: string): string[] {
  return list.filter((c) => c.toLowerCase() !== city.trim().toLowerCase());
}