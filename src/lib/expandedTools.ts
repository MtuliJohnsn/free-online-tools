import { escapeCsvCell } from './practicalTools';

const MAX_TEXT = 1_000_000;
const DAY = 86_400_000;
function civilDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return null;
  const ms = Date.parse(value + 'T00:00:00.000Z');
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === value ? ms : null;
}
export function dateDifference(start: string, end: string, inclusive: boolean) {
  const first = civilDate(start), last = civilDate(end);
  if (first === null || last === null || last < first) return null;
  const days = (last - first) / DAY + (inclusive ? 1 : 0);
  let weekdays = Math.floor(days / 7) * 5;
  for (let i = 0; i < days % 7; i++) {
    const weekday = (new Date(first).getUTCDay() + i) % 7;
    if (weekday !== 0 && weekday !== 6) weekdays++;
  }
  return { days, weekdays, weekendDays: days - weekdays, weeks: Math.floor(days / 7), remainingDays: days % 7 };
}

export type UtmFields = {source:string; medium:string; campaign:string; term:string; content:string};
export function buildUtmLink(base: string, fields: UtmFields) {
  if (!base.trim() || base.length > 4000) throw Error('Enter a full HTTP or HTTPS URL of 4,000 characters or fewer.');
  let url: URL;
  try { url = new URL(base.trim()); } catch { throw Error('Enter a full valid URL, including https://.'); }
  if (!['https:', 'http:'].includes(url.protocol) || !url.hostname || url.username || url.password)
    throw Error('Use an HTTP or HTTPS URL without embedded credentials.');
  if (!fields.source.trim() || !fields.medium.trim() || !fields.campaign.trim()) throw Error('Enter source, medium and campaign.');
  for (const [key, value] of Object.entries(fields)) {
    if (value.length > 250) throw Error('Use campaign values no longer than 250 characters.');
    if (value.trim()) url.searchParams.set('utm_' + key, value.trim());
    else url.searchParams.delete('utm_' + key);
  }
  return url.toString();
}

export type LineOptions = {trim:boolean; blanks:boolean; duplicates:boolean; ignoreCase:boolean; sort:boolean};
export function cleanLines(text: string, options: LineOptions) {
  if (text.length > MAX_TEXT) throw Error('Use up to one million characters.');
  let lines = text.replace(/\r\n?/g, '\n').split('\n');
  const before = lines.length;
  if (options.trim) lines = lines.map(line => line.trim());
  if (options.blanks) lines = lines.filter(line => line.trim() !== '');
  if (options.duplicates) {
    const seen = new Set<string>();
    lines = lines.filter(line => {
      const key = options.ignoreCase ? line.toLowerCase() : line;
      if (seen.has(key)) return false;
      seen.add(key); return true;
    });
  }
  if (options.sort) lines.sort((a,b) => a < b ? -1 : a > b ? 1 : 0);
  return {text:lines.join('\n'), before, after:lines.length};
}

const isRecord = (value: unknown): value is Record<string,unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
export function jsonToCsv(source: string, delimiter: string = ',') {
  if (source.length > MAX_TEXT) throw Error('Use up to one million characters.');
  if (![',',';','\t'].includes(delimiter)) throw Error('Unsupported delimiter.');
  let data: unknown;
  try { data = JSON.parse(source); } catch { throw Error('Invalid JSON. Check the syntax.'); }
  if (!Array.isArray(data) || data.length === 0 || !data.every(isRecord)) throw Error('Use a nonempty JSON array of objects.');
  const headers = [...new Set(data.flatMap(row => Object.keys(row)))];
  if (!headers.length || headers.length * data.length > 100_000) throw Error('The table must have columns and no more than 100,000 cells.');
  const quote = (value: unknown) => escapeCsvCell(value === null || value === undefined ? '' : typeof value === 'string' || typeof value === 'number' ? value : JSON.stringify(value));
  const output = [headers.map(quote).join(delimiter), ...data.map(row => headers.map(key => quote(Object.prototype.hasOwnProperty.call(row,key) ? row[key] : null)).join(delimiter))].join('\r\n');
  if (output.length > 5_000_000) throw Error('The converted table is too large; split your input.');
  return { output, rows:data.length, columns:headers.length };
}

export function validateJsonl(source: string, chat: boolean) {
  if (source.length > MAX_TEXT) throw Error('Use up to one million characters.');
  const normalized = source.replace(/^\uFEFF/, '').replace(/\r\n?/g,'\n').replace(/\n$/, '');
  const lines = normalized.split('\n');
  if (lines.length > 10_000) throw Error('Use no more than 10,000 lines.');
  const issues: {line:number;message:string}[] = [], valid: string[] = [];
  for (const [index,line] of lines.entries()) {
    const fail = (message: string) => issues.push({line:index+1,message});
    if (!line.trim()) { fail('Empty line: expected one JSON object.'); continue; }
    let record:unknown;
    try { record=JSON.parse(line); } catch { fail('Invalid JSON syntax.'); continue; }
    if (!isRecord(record)) {fail('Expected a JSON object.'); continue;}
    if (chat) {
      const messages=record.messages;
      if (!Array.isArray(messages) || messages.length === 0 || messages.some(m => !isRecord(m) || (typeof m.role !== 'string' || !['system','user','assistant'].includes(m.role)) || typeof m.content !== 'string' || !m.content.trim())) {
        fail('Expected nonempty messages with system, user or assistant roles and text content.'); continue;
      }
      if (!messages.some(m=>m.role==='user') || !messages.some(m=>m.role==='assistant')) { fail('Include at least one user and one assistant message.'); continue;}
    }
    valid.push(JSON.stringify(record));
  }
  return { total:lines.length, valid:valid.length, issues, normalized:issues.length ? '' : valid.join('\n')+'\n' };
}

const timestamp = /^(?:(?:\d{2,}):)?\d{2}:\d{2}[,.]\d{3}\s+-->\s+(?:(?:\d{2,}):)?\d{2}:\d{2}[,.]\d{3}(?:\s+.*)?$/;
export function subtitleTranscript(source: string, dropRepeats: boolean) {
  if (source.length > MAX_TEXT) throw Error('Use up to one million characters.');
  const lines = source.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trim().split('\n');
  const vtt = /^WEBVTT(?:\s|$)/.test(lines[0] || '');
  if (vtt) { while(lines.length && lines[0].trim()) lines.shift(); }
  const blocks=lines.join('\n').trim().split(/\n[ \t]*\n+/);
  const cues: string[]=[];
  let count=0;
  for(const block of blocks) {
    const rows=block.split('\n').map(v=>v.trim());
    if (vtt && /^(?:NOTE(?:\s|$)|STYLE$|REGION$)/.test(rows[0] || '')) continue;
    const timeIndex=rows.findIndex(row=>timestamp.test(row));
    if (timeIndex<0 || timeIndex>1) throw Error('A subtitle cue is missing its expected timing line. Use standard SRT or WebVTT.');
    const text=rows.slice(timeIndex+1).join(' ')
      .replace(/<\/?(?:b|i|u|c(?:\.[^> ]+)?|v|lang|ruby|rt)(?:\s+[^>]*)?>/gi,'')
      .replace(/&(amp|lt|gt|nbsp|quot|apos);/g,(_,entity:string)=>({amp:'&',lt:'<',gt:'>',nbsp:' ',quot:'"',apos:"'"}[entity]||''))
      .replace(/\s+/g,' ').trim();
    count++;
    if(text && (!dropRepeats || text!==cues[cues.length-1]))cues.push(text);
  }
  if(!cues.length) throw Error('No caption text was found.');
  return {text:cues.join('\n'), cues:count, lines:cues.length};
}
