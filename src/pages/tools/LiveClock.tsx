import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { CopyButton } from '@/components/ui/CopyButton';
import { Input, Select } from '@/components/ui/FormControls';
import { Stat } from '@/components/ui/Stat';
import { Link } from '@/lib/router';
import { clockCityName, getClockSnapshot, getClockZones, getLocalTimeZone, searchClockZones, type ClockHourFormat } from '@/lib/timezone';

type Snapshot = ReturnType<typeof getClockSnapshot>;
const MAX_COMPARISONS = 4;

function ClockFace({ snapshot }: { snapshot: Snapshot }) {
  return (
    <svg viewBox="0 0 200 200" className="mx-auto block w-full max-w-[240px]" aria-hidden="true" data-testid="clock-face">
      <circle cx="100" cy="100" r="97" fill="#111827" stroke="#94a3b8" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="94" fill="none" stroke="#334155" />
      {Array.from({ length: 60 }, (_, index) => {
        const major = index % 5 === 0;
        const radians = index * Math.PI / 30;
        const inner = major ? 80 : 85;
        return <line key={index} x1={100 + Math.sin(radians) * inner} y1={100 - Math.cos(radians) * inner} x2={100 + Math.sin(radians) * 89} y2={100 - Math.cos(radians) * 89} stroke={major ? '#e2e8f0' : '#64748b'} strokeWidth={major ? 2.3 : 1} strokeLinecap="round" />;
      })}
      {Array.from({ length: 12 }, (_, index) => {
        const numeral = index + 1;
        const radians = numeral * Math.PI / 6;
        return <text key={numeral} x={100 + Math.sin(radians) * 65} y={100 - Math.cos(radians) * 65} fill="#f1f5f9" fontSize="14" fontWeight="600" textAnchor="middle" dominantBaseline="central">{numeral}</text>;
      })}
      <line data-hand="hour" x1="100" y1="104" x2="100" y2="56" stroke="#f8fafc" strokeWidth="6" strokeLinecap="round" transform={'rotate(' + snapshot.hourAngle + ' 100 100)'} />
      <line data-hand="minute" x1="100" y1="107" x2="100" y2="33" stroke="#a5b4fc" strokeWidth="4" strokeLinecap="round" transform={'rotate(' + snapshot.minuteAngle + ' 100 100)'} />
      <line data-hand="second" x1="100" y1="113" x2="100" y2="18" stroke="#fb7185" strokeWidth="2" strokeLinecap="round" transform={'rotate(' + snapshot.secondAngle + ' 100 100)'} />
      <circle cx="100" cy="100" r="4.5" fill="#fb7185" stroke="#f8fafc" strokeWidth="1.5" />
    </svg>
  );
}

function ClockCard({ zone, epoch, snapshot, hourFormat, primary = false, automatic = false, onRemove }: {
  zone: string; epoch: number; snapshot: Snapshot; hourFormat: ClockHourFormat; primary?: boolean; automatic?: boolean; onRemove?: () => void;
}) {
  return (
    <div data-testid={primary ? 'clock-primary' : 'clock-comparison'} data-clock-zone={zone} data-clock-epoch={epoch} data-clock-format={hourFormat}
      className={primary ? 'rounded-3xl border border-indigo-200/20 bg-gradient-to-br from-[#11172b] via-[#17233d] to-[#242d50] p-4 text-white sm:p-6' : 'min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-4'}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className={'text-sm font-semibold ' + (primary ? 'text-indigo-200' : 'text-indigo-700')}>{primary ? (automatic ? 'Your device time' : 'Selected time zone') : 'Comparison clock'}</p>
          <p className={'mt-1 break-words text-xl font-bold ' + (primary ? 'text-white' : 'text-navy-900')}>{clockCityName(zone)}</p>
          <p className={'mt-1 break-words text-sm ' + (primary ? 'text-slate-300' : 'text-slate-600')}>{zone} · {snapshot.abbreviation}</p>
        </div>
        {onRemove && <Button variant="ghost" onClick={onRemove} aria-label={'Remove ' + clockCityName(zone) + ' clock'}>Remove</Button>}
      </div>
      <div className={'mt-5 items-center gap-5 ' + (primary ? 'grid sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)]' : 'flex flex-col')}>
        <ClockFace snapshot={snapshot} />
        <div className="min-w-0 text-center">
          <p data-testid="clock-digital" role="timer" aria-live="off" aria-label={'Current time ' + snapshot.time + ' in ' + zone} className={'font-mono font-bold leading-tight tabular-nums ' + (primary ? 'text-[clamp(1.65rem,5.7vw,3.3rem)] text-white' : 'text-2xl text-indigo-800 sm:text-3xl')}>{snapshot.time}</p>
          <p data-testid="clock-date" className={'mt-3 text-sm leading-6 ' + (primary ? 'text-slate-200 sm:text-base' : 'text-slate-600')}>{snapshot.date}</p>
          <p data-testid="clock-offset" className={'mt-2 font-mono text-sm font-semibold tabular-nums ' + (primary ? 'text-amber-200' : 'text-indigo-700')}>{snapshot.offset}</p>
        </div>
      </div>
    </div>
  );
}

export function LiveClock() {
  const [epoch, setEpoch] = useState(() => Date.now());
  const [hourFormat, setHourFormat] = useState<ClockHourFormat>('24');
  const [mainZone, setMainZone] = useState<string | null>(null);
  const [comparisonZones, setComparisonZones] = useState<string[]>([]);
  const [zones] = useState(getClockZones);
  const [query, setQuery] = useState('');
  const [picker, setPicker] = useState('UTC');

  useEffect(() => {
    let timeout: number;
    const tick = () => {
      window.clearTimeout(timeout);
      const now = Date.now();
      setEpoch(now);
      timeout = window.setTimeout(tick, 1000 - (now % 1000));
    };
    timeout = window.setTimeout(tick, 1000 - (Date.now() % 1000));
    document.addEventListener('visibilitychange', tick);
    window.addEventListener('focus', tick);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener('visibilitychange', tick);
      window.removeEventListener('focus', tick);
    };
  }, []);

  const localZone = getLocalTimeZone();
  const primaryZone = mainZone ?? localZone;
  const available = useMemo(() => zones.includes(localZone) ? zones : [localZone, ...zones], [zones, localZone]);
  const matches = useMemo(() => searchClockZones(available, query), [available, query]);
  const selectedZone = matches.includes(picker) ? picker : matches[0] ?? '';
  const snapshot = getClockSnapshot(epoch, primaryZone, hourFormat);
  const comparisons = comparisonZones.filter(zone => zone !== primaryZone);
  const canAdd = Boolean(selectedZone) && selectedZone !== primaryZone && !comparisonZones.includes(selectedZone) && comparisons.length < MAX_COMPARISONS;

  function selectPrimary() {
    if (!selectedZone) return;
    setMainZone(selectedZone);
    setComparisonZones(current => current.filter(zone => zone !== selectedZone));
  }

  function selectLocal() {
    setMainZone(null);
    setComparisonZones(current => current.filter(zone => zone !== localZone));
  }

  function addComparison() {
    if (!canAdd) return;
    setComparisonZones(current => [...current.filter(zone => zone !== primaryZone), selectedZone]);
  }

  function reset() {
    setMainZone(null);
    setComparisonZones([]);
    setHourFormat('24');
    setQuery('');
    setPicker('UTC');
  }

  return (
    <div className="space-y-6">
      <ClockCard zone={primaryZone} epoch={epoch} snapshot={snapshot} hourFormat={hourFormat} primary automatic={mainZone === null} />

      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6" aria-labelledby="clock-controls-title">
        <h2 id="clock-controls-title" className="text-lg font-bold text-navy-900">Choose a time zone</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">The clock starts in your device’s time zone. Search by city or time-zone name, set the main clock, or add up to four comparison clocks.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Input id="clock-zone-search" label="Search time zones" type="search" value={query} placeholder="London, Dar es Salaam, Tokyo…" onChange={event => setQuery(event.target.value)} autoComplete="off" />
          <Select id="clock-zone-select" label="Time zone" value={selectedZone} onChange={event => setPicker(event.target.value)} disabled={matches.length === 0}>
            {matches.length === 0 ? <option value="">No matching time zones</option> : matches.map(zone => <option key={zone} value={zone}>{clockCityName(zone)} ({zone})</option>)}
          </Select>
        </div>
        <p className="mt-2 text-sm text-slate-600" aria-live="polite">{matches.length} matching time {matches.length === 1 ? 'zone' : 'zones'}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={selectPrimary} disabled={!selectedZone || mainZone === selectedZone}>Set main clock</Button>
          <Button variant="secondary" onClick={addComparison} disabled={!canAdd}>Add comparison clock</Button>
          <Button variant="secondary" onClick={selectLocal} disabled={mainZone === null}>Use my local time</Button>
        </div>
        {comparisons.length === MAX_COMPARISONS && <p className="mt-3 text-sm text-slate-600">Four comparison clocks added. Remove one to add another.</p>}
        <fieldset className="mt-5 border-t border-slate-200 pt-4">
          <legend className="sr-only">Hour format</legend>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-semibold text-navy-900" aria-hidden="true">Time format</p>
            <div className="inline-flex rounded-xl border border-slate-300 bg-white p-1">
              {(['24', '12'] as const).map(format => (
                <label key={format} className={'inline-flex min-h-10 cursor-pointer items-center rounded-lg px-3 py-2 text-sm font-semibold focus-within:ring-2 focus-within:ring-indigo-500 ' + (hourFormat === format ? 'bg-indigo-700 text-white' : 'text-navy-900 hover:bg-slate-100')}>
                  <input className="sr-only" type="radio" name="clock-hour-format" value={format} checked={hourFormat === format} onChange={() => setHourFormat(format)} />
                  {format === '24' ? '24-hour' : '12-hour'}
                </label>
              ))}
            </div>
          </div>
        </fieldset>
        <div className="mt-4 flex flex-wrap gap-3">
          <CopyButton text={snapshot.date + ' ' + snapshot.time + ' (' + primaryZone + ', ' + snapshot.offset + ')'} label="Copy date and time" />
          <Button variant="secondary" onClick={reset}>Reset clocks</Button>
        </div>
      </section>

      {comparisons.length > 0 && (
        <section aria-labelledby="comparison-clocks-title">
          <h2 id="comparison-clocks-title" className="text-xl font-bold text-navy-900">Comparison clocks</h2>
          <p className="mt-2 text-sm text-slate-600">All clocks show the same instant, with each time zone’s own date, local time and offset.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {comparisons.map(zone => <ClockCard key={zone} zone={zone} epoch={epoch} snapshot={getClockSnapshot(epoch, zone, hourFormat)} hourFormat={hourFormat} onRemove={() => setComparisonZones(current => current.filter(item => item !== zone))} />)}
          </div>
        </section>
      )}

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Time zone" value={primaryZone} />
        <Stat label="UTC offset" value={snapshot.offset} />
        <Stat label="Unix timestamp" value={String(Math.floor(epoch / 1000))} />
        <Stat label="Day of the year" value={snapshot.dayOfYear} />
      </dl>
      <p className="text-sm leading-6 text-slate-600">Time is calculated from your device’s clock and the browser’s time-zone data, including daylight saving where applicable. No location permission or external time service is used. Keep your system clock and browser updated; for future or past appointment times, use the <Link to="/tools/world-time-converter" className="font-semibold text-indigo-700 underline">World Time Converter</Link>.</p>
    </div>
  );
}
