// Preferences contain only a palette identifier and recently opened tool slugs.
// They never include search queries, calculator inputs or document contents.
export const COLOR_KEY = 'habari.color.v1';
export const RECENT_TOOLS_KEY = 'habari.recent-tools.v1';
export const RECENT_LIMIT = 6;

export const SITE_COLORS = [
  { id: 'default', name: 'Default indigo', accent: '#4338ca', deep: '#312e81', wash: '#eef2ff', border: '#c7d2fe', ink: '#18203e', canvas: '#e0e7ff', surface: '#f4f5ff' },
  { id: 'blue', name: 'Blue', accent: '#1d4ed8', deep: '#1e40af', wash: '#eff6ff', border: '#bfdbfe', ink: '#132c4e', canvas: '#dbeafe', surface: '#f1f7ff' },
  { id: 'green', name: 'Green', accent: '#047857', deep: '#065f46', wash: '#ecfdf5', border: '#a7f3d0', ink: '#123b32', canvas: '#d1fae5', surface: '#f0fdf7' },
  { id: 'purple', name: 'Purple', accent: '#7e22ce', deep: '#6b21a8', wash: '#faf5ff', border: '#e9d5ff', ink: '#30204f', canvas: '#ede9fe', surface: '#faf5ff' },
  { id: 'orange', name: 'Orange', accent: '#c2410c', deep: '#9a3412', wash: '#fff7ed', border: '#fed7aa', ink: '#482819', canvas: '#ffedd5', surface: '#fff7ed' },
  { id: 'rose', name: 'Rose', accent: '#be123c', deep: '#9f1239', wash: '#fff1f2', border: '#fecdd3', ink: '#462335', canvas: '#ffe4e6', surface: '#fff1f2' },
] as const;
export type SiteColor = typeof SITE_COLORS[number];

export function readSiteColor(value: string | null): SiteColor {
  return SITE_COLORS.find(color => color.id === value) ?? SITE_COLORS[0];
}

export function nextSiteColor(value: string | null): SiteColor {
  return SITE_COLORS[(SITE_COLORS.indexOf(readSiteColor(value)) + 1) % SITE_COLORS.length];
}

export function parseRecentTools(value: string | null, isUtility: (slug: string) => boolean): string[] {
  try {
    const parsed: unknown = JSON.parse(value ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((slug): slug is string =>
      typeof slug === 'string' && /^[a-z0-9-]+$/.test(slug) && isUtility(slug)))].slice(0, RECENT_LIMIT);
  } catch { return []; }
}

export function recentAfterVisit(history: string[], slug: string, isUtility: (slug: string) => boolean): string[] {
  if (!isUtility(slug)) return history;
  return [slug, ...history.filter(item => item !== slug)].slice(0, RECENT_LIMIT);
}
