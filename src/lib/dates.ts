/**
 * Cached data (`unstable_cache`) is serialized to JSON, so `Date` values come
 * back as ISO strings at runtime. This helper normalizes either shape safely.
 */
export function asDate(value: Date | string | number): Date {
  return value instanceof Date ? value : new Date(value);
}
