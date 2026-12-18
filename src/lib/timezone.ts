export interface WallTime {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

export const WORLD_TIME_ZONES = [
  'UTC',
  'Pacific/Honolulu',
  'America/Anchorage',
  'America/Los_Angeles',
  'America/Denver',
  'America/Chicago',
  'America/New_York',
  'America/Sao_Paulo',
  'Atlantic/Azores',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Europe/Istanbul',
  'Africa/Cairo',
  'Africa/Johannesburg',
  'Africa/Lagos',
  'Africa/Nairobi',
  'Europe/Moscow',
  'Asia/Dubai',
  'Asia/Karachi',
  'Asia/Kolkata',
  'Asia/Dhaka',
  'Asia/Bangkok',
  'Asia/Shanghai',
  'Asia/Singapore',
  'Asia/Tokyo',
  'Asia/Seoul',
  'Australia/Perth',
  'Australia/Sydney',
  'Pacific/Auckland',
];

export function getLocalTimeZone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
}

export function getWallTime(epochMs: number, timeZone: string): WallTime {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).formatToParts(new Date(epochMs));

  const read = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((part) => part.type === type)?.value ?? 0);
  return {
    year: read('year'),
    month: read('month'),
    day: read('day'),
    hour: read('hour'),
    minute: read('minute'),
    second: read('second'),
  };
}

function getZoneOffsetMs(timeZone: string, epochMs: number): number {
  const wall = getWallTime(epochMs, timeZone);
  const wallAsUtc = Date.UTC(wall.year, wall.month - 1, wall.day, wall.hour, wall.minute, wall.second);
  return wallAsUtc - Math.floor(epochMs / 1000) * 1000;
}

export function wallTimeToEpochMs(timeZone: string, wall: Omit<WallTime, 'second'>): number | null {
  const guess = Date.UTC(wall.year, wall.month - 1, wall.day, wall.hour, wall.minute);
  const offsets = new Set<number>();

  // Sample either side of the requested wall time so both sides of a
  // daylight-saving transition are considered.
  for (const hours of [-36, -24, -12, 0, 12, 24, 36]) {
    offsets.add(getZoneOffsetMs(timeZone, guess + hours * 3_600_000));
  }

  const candidates = [...offsets]
    .map((offset) => guess - offset)
    .filter((candidate) => {
      const actual = getWallTime(candidate, timeZone);
      return actual.year === wall.year
        && actual.month === wall.month
        && actual.day === wall.day
        && actual.hour === wall.hour
        && actual.minute === wall.minute;
    })
    .sort((a, b) => a - b);

  // A spring-forward gap has no matching instant. During a fall-back overlap,
  // choose the earlier of the two valid instants consistently.
  return candidates[0] ?? null;
}

export function formatWallTimeInput(wall: WallTime): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${wall.year}-${pad(wall.month)}-${pad(wall.day)}T${pad(wall.hour)}:${pad(wall.minute)}`;
}

export function parseWallTimeInput(value: string): Omit<WallTime, 'second'> | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const [year, month, day, hour, minute] = match.slice(1).map(Number);
  if (year < 1900 || month < 1 || month > 12 || hour > 23 || minute > 59) return null;

  const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [
    31,
    isLeapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ][month - 1];

  if (day < 1 || day > daysInMonth) return null;
  return { year, month, day, hour, minute };
}

export function dayOrdinal(wall: Pick<WallTime, 'year' | 'month' | 'day'>): number {
  return Date.UTC(wall.year, wall.month - 1, wall.day) / 86_400_000;
}

export type ClockHourFormat = '12' | '24';

// The target browser supplies its time-zone database. Include common aliases and
// cities not always listed by supportedValuesOf (while verifying Intl support).
export function getClockZones(): string[] {
  const intl = Intl as typeof Intl & { supportedValuesOf?: (key: 'timeZone') => string[] };
  let supported: string[] = [];
  try { supported = intl.supportedValuesOf?.('timeZone') ?? []; } catch { /* Older browsers use the fallback list. */ }
  const candidates = [...new Set([
    'UTC', getLocalTimeZone(), ...WORLD_TIME_ZONES, ...supported,
    'Africa/Dar_es_Salaam', 'Africa/Addis_Ababa', 'Africa/Kampala',
    'Africa/Accra', 'Africa/Kigali', 'Africa/Harare', 'Africa/Lusaka',
    'Africa/Mogadishu', 'Africa/Bujumbura', 'Africa/Khartoum',
    'Asia/Kathmandu', 'Asia/Kolkata', 'Asia/Jerusalem', 'Asia/Manila',
    'Asia/Jakarta', 'Asia/Riyadh', 'Australia/Adelaide', 'Australia/Darwin',
    'Pacific/Chatham', 'Pacific/Kiritimati', 'America/Toronto', 'America/Mexico_City',
  ])];
  return candidates.filter(zone => {
    try { new Intl.DateTimeFormat('en-US', { timeZone: zone }); return true; } catch { return false; }
  }).sort((a, b) => a === 'UTC' ? -1 : b === 'UTC' ? 1 : a.localeCompare(b));
}

export function clockCityName(zone: string): string {
  return (zone.split('/').pop() ?? zone).replaceAll('_', ' ');
}

export function searchClockZones(zones: readonly string[], query: string): string[] {
  const normalize = (value: string) => value.toLowerCase().replace(/[_/]+/g, ' ').replace(/\s+/g, ' ').trim();
  const words = normalize(query).split(' ').filter(Boolean);
  return zones.filter(zone => {
    const name = normalize(zone + ' ' + clockCityName(zone));
    return words.every(word => name.includes(word));
  });
}

export function getClockSnapshot(epochMs: number, timeZone: string, format: ClockHourFormat) {
  const wall = getWallTime(epochMs, timeZone);
  const pad = (value: number) => String(value).padStart(2, '0');
  const clockHour = format === '12' ? wall.hour % 12 || 12 : wall.hour;
  const time = pad(clockHour) + ':' + pad(wall.minute) + ':' + pad(wall.second) + (format === '12' ? (wall.hour < 12 ? ' AM' : ' PM') : '');
  const date = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(epochMs);
  const abbreviation = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'short' }).formatToParts(epochMs).find(part => part.type === 'timeZoneName')?.value ?? timeZone;
  // Interpret the wall-clock components as UTC, then compare with the instant.
  // This naturally includes the target zone's effective DST and non-hour offsets.
  const minutes = Math.round((Date.UTC(wall.year, wall.month - 1, wall.day, wall.hour, wall.minute, wall.second) - Math.floor(epochMs / 1000) * 1000) / 60_000);
  const magnitude = Math.abs(minutes);
  const offset = 'UTC' + (minutes < 0 ? '-' : '+') + pad(Math.floor(magnitude / 60)) + ':' + pad(magnitude % 60);
  const dayOfYear = dayOrdinal(wall) - dayOrdinal({ year: wall.year, month: 1, day: 1 }) + 1;
  return {
    wall, time, date, abbreviation, offset, minutes, dayOfYear,
    hourAngle: (wall.hour % 12) * 30 + wall.minute / 2 + wall.second / 120,
    minuteAngle: wall.minute * 6 + wall.second / 10,
    secondAngle: wall.second * 6,
  };
}
