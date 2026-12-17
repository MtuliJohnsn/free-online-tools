export function formatJson(input: string, minify: boolean): { ok: true; output: string } | { ok: false; error: string } {
  if (!input.trim()) return { ok: false, error: 'Enter some JSON to format.' };
  try {
    const parsed: unknown = JSON.parse(input, (_key,value:unknown)=>{
      if(typeof value==='number'&&(!Number.isFinite(value)||(Number.isInteger(value)&&!Number.isSafeInteger(value))))throw new Error('A JSON number exceeds the safe JavaScript integer or numeric range. Keep the original text or quote identifiers to avoid changing their value.');
      return value;
    });
    const output = minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2);
    return { ok: true, output };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, error: message };
  }
}

export function encodeBase64(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export function decodeBase64(input: string): { ok: true; output: string } | { ok: false; error: string } {
  try {
    const binary = atob(input.trim());
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    try { return { ok: true, output: new TextDecoder('utf-8', { fatal: true }).decode(bytes) }; } catch { return { ok: false, error: 'This Base64 decodes to binary data, not valid UTF-8 text.' }; }
  } catch {
    return { ok: false, error: 'Invalid Base64 input. Check for non-Base64 characters or incorrect padding.' };
  }
}

export function generateUuid(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const buffer = new Uint8Array(16);
  crypto.getRandomValues(buffer);
  buffer[6] = (buffer[6] & 0x0f) | 0x40;
  buffer[8] = (buffer[8] & 0x3f) | 0x80;
  const hex = [...buffer].map((b) => b.toString(16).padStart(2, '0'));
  return `${hex.slice(0, 4).join('')}-${hex.slice(4, 6).join('')}-${hex.slice(6, 8).join('')}-${hex.slice(8, 10).join('')}-${hex.slice(10, 16).join('')}`;
}

export function generateUuids(count: number): string[] {
  const result: string[] = [];
  for (let i = 0; i < count; i++) result.push(generateUuid());
  return result;
}

export function urlEncode(input: string): string {
  return encodeURIComponent(input);
}
export function safeUrlEncode(input:string):{ok:true;output:string}|{ok:false;error:string}{
 try{return {ok:true,output:urlEncode(input)}}catch{return {ok:false,error:'Input contains an incomplete Unicode character. Remove it and try again.'};}
}

export function urlDecode(input: string): { ok: true; output: string } | { ok: false; error: string } {
  try {
    return { ok: true, output: decodeURIComponent(input) };
  } catch {
    return { ok: false, error: 'Invalid URL-encoded input. Check for malformed % sequences.' };
  }
}

export const MAX_REGEX_PATTERN=1000;
export const MAX_REGEX_TEXT=30000;
export const MAX_REGEX_MATCHES=500;
export interface RegexMatch {
  match: string;
  index: number;
  groups: (string|undefined)[];
}

export function testRegex(pattern: string, flags: string, text: string): { ok: true; matches: RegexMatch[]; truncated: boolean } | { ok: false; error: string } {
  if (!pattern) return { ok: false, error: 'Enter a regular expression pattern.' };
  if(pattern.length>MAX_REGEX_PATTERN||text.length>MAX_REGEX_TEXT)return {ok:false,error:'Use at most 1,000 pattern characters and 30,000 text characters.'};
  try {
    const re = new RegExp(pattern, flags);
    const matches: RegexMatch[] = [];
    if (flags.includes('g')) {
      let m: RegExpExecArray | null;
      while ((m = re.exec(text)) !== null) {
        if(matches.length===MAX_REGEX_MATCHES)return {ok:true,matches,truncated:true};
        matches.push({ match: m[0], index: m.index, groups: m.slice(1) });
        // Advance by a full Unicode code point after an empty match when using u/v.
        // Otherwise an astral character can cause the engine to revisit the same index indefinitely.
        if (m[0]==='') { const cp=text.codePointAt(re.lastIndex);re.lastIndex+=((flags.includes('u')||flags.includes('v'))&&cp!==undefined&&cp>0xffff)?2:1; }
      }
    } else {
      const m = re.exec(text);
      if (m) matches.push({ match: m[0], index: m.index, groups: m.slice(1) });
    }
    return { ok: true, matches, truncated:false };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, error: message };
  }
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function unescapeHtml(input: string): string {
  const textarea = document.createElement('textarea');
  textarea.innerHTML = input;
  return textarea.value;
}

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

export function hexToRgb(hex: string): RgbColor | null {
  const clean = hex.replace(/^#/, '');
  if (!/^[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(clean)) return null;
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

export function rgbToHex(rgb: RgbColor): string {
  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
}

export function rgbToHsl(rgb: RgbColor): HslColor {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (d !== 0) {
    switch (max) {
      case r:
        h = ((g - b) / d) % 6;
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToRgb(hsl: HslColor): RgbColor {
  const h = hsl.h / 360;
  const s = hsl.s / 100;
  const l = hsl.l / 100;
  let r: number;
  let g: number;
  let b: number;
  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
}

export function timestampToDate(ts: number, unit: 's' | 'ms'): { local: string; utc: string; iso: string } | null {
  const ms = unit === 's' ? ts * 1000 : ts;
  if (!Number.isFinite(ms)) return null;
  const date = new Date(ms);
  if (date.toString() === 'Invalid Date') return null;
  return {
    local: date.toLocaleString(undefined, { dateStyle: 'full', timeStyle: 'long' }),
    utc: date.toUTCString(),
    iso: date.toISOString(),
  };
}

export function dateToTimestamp(input: string, unit: 's' | 'ms'): number | null {
  const date = new Date(input);
  if (date.toString() === 'Invalid Date') return null;
  const ms = date.getTime();
  return unit === 's' ? Math.floor(ms / 1000) : ms;
}

export interface DiffLine {
  type: 'equal' | 'added' | 'removed';
  text: string;
  oldNum?: number;
  newNum?: number;
}

export const MAX_DIFF_LINES=1200;
export const MAX_DIFF_CHARS=120000;
export function splitDiffLines(text:string):string[]{return text===''?[]:text.replace(/\r\n/g,'\n').split('\n');}
export function validateDiff(textA:string,textB:string):string|null {
 if(textA.length>MAX_DIFF_CHARS||textB.length>MAX_DIFF_CHARS)return 'Use up to 120,000 characters per text.';
 if(splitDiffLines(textA).length>MAX_DIFF_LINES||splitDiffLines(textB).length>MAX_DIFF_LINES)return 'Use up to 1,200 lines per text to keep comparison responsive.';
 return null;
}
export function computeDiff(textA:string,textB:string):DiffLine[]{
 const error=validateDiff(textA,textB);if(error)throw new Error(error);
 const a=splitDiffLines(textA),b=splitDiffLines(textB),n=a.length,m=b.length;
 // Bounded longest-common-subsequence table: retains matching lines after insertions
 // and deletions, unlike comparing lines solely by position.
 const width=m+1,table=new Uint16Array((n+1)*width);
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--){
  table[i*width+j]=a[i]===b[j]?1+table[(i+1)*width+j+1]:Math.max(table[(i+1)*width+j],table[i*width+j+1]);
 }
 const result:DiffLine[]=[];let i=0,j=0;
 while(i<n||j<m){
  if(i<n&&j<m&&a[i]===b[j]){result.push({type:'equal',text:a[i],oldNum:i+1,newNum:j+1});i++;j++;}
  else if(i<n&&(j===m||table[(i+1)*width+j]>=table[i*width+j+1])){result.push({type:'removed',text:a[i],oldNum:i+1});i++;}
  else{result.push({type:'added',text:b[j],newNum:j+1});j++;}
 }
 return result;
}
