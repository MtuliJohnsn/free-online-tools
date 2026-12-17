export type QrMode = 'website' | 'text' | 'wifi' | 'whatsapp' | 'contact';
export type WifiSecurity = 'WPA' | 'WEP' | 'nopass';
export type QrFields = {
  website: string; text: string; ssid: string; wifiPassword: string; security: WifiSecurity; hidden: boolean;
  whatsappPhone: string; whatsappMessage: string;
  given: string; family: string; company: string; phone: string; email: string; contactWebsite: string;
};
export const initialQrFields: QrFields = {
  website: 'https://habari.uk', text: '', ssid: '', wifiPassword: '', security: 'WPA', hidden: false,
  whatsappPhone: '', whatsappMessage: '', given: '', family: '', company: '', phone: '', email: '', contactWebsite: '',
};
type PayloadResult = { value: string; error?: never } | { value?: never; error: string };
const fail = (error: string): PayloadResult => ({ error });
function safeWebUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return /^https?:\/\//i.test(value) && !/\s/.test(value) && ['http:','https:'].includes(url.protocol) && Boolean(url.hostname) && !url.username && !url.password;
  } catch { return false; }
}
function wifiEscape(value: string) { return value.replace(/[\\;,":]/g, '\\$&'); }
function vcardEscape(value: string) { return value.replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/[;,]/g,'\\$&'); }
export function makeQrPayload(mode: QrMode, fields: QrFields): PayloadResult {
  let value: string;
  if (mode === 'website') {
    value = fields.website.trim();
    if (!safeWebUrl(value)) return fail('Enter a complete HTTP or HTTPS website link.');
  } else if (mode === 'text') {
    value = fields.text;
    if (!value.trim()) return fail('Enter some text to generate a code.');
  } else if (mode === 'wifi') {
    if (!fields.ssid.trim()) return fail('Enter the Wi-Fi network name (SSID).');
    if (fields.security !== 'nopass' && !fields.wifiPassword) return fail('Enter the Wi-Fi password or select Open network.');
    if ((/[\r\n]/.test(fields.ssid + fields.wifiPassword) || (fields.ssid + fields.wifiPassword).includes('\0'))) return fail('Network details cannot contain line breaks or null characters.');
    value = 'WIFI:T:'+fields.security+';S:'+wifiEscape(fields.ssid)+';'+(fields.security === 'nopass' ? '' : 'P:'+wifiEscape(fields.wifiPassword)+';')+(fields.hidden ? 'H:true;' : '')+';';
  } else if (mode === 'whatsapp') {
    if (!/^\+?[\d\s()-]+$/.test(fields.whatsappPhone.trim())) return fail('Enter a phone number with its country code.');
    const phone = fields.whatsappPhone.replace(/\D/g,'');
    if (!/^[1-9]\d{6,14}$/.test(phone)) return fail('Use a 7–15 digit international phone number, including country code, without a leading zero.');
    try { value = 'https://wa.me/'+phone+(fields.whatsappMessage ? '?text='+encodeURIComponent(fields.whatsappMessage) : ''); }
    catch { return fail('The message contains an invalid character.'); }
  } else {
    const given=fields.given.trim(), family=fields.family.trim(), company=fields.company.trim(), phone=fields.phone.trim(), email=fields.email.trim(), website=fields.contactWebsite.trim();
    if (!given && !family) return fail('Enter at least a first or last name.');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Enter a valid email address or leave it blank.');
    if (phone && !/^[+\d\s().-]+$/.test(phone)) return fail('Enter a phone number or leave it blank.');
    if (website && !safeWebUrl(website)) return fail('Enter a complete HTTP or HTTPS contact website, or leave it blank.');
    if ((/[\r\n]/.test(phone+email+website) || (phone+email+website).includes('\0'))) return fail('Phone, email and website cannot contain line breaks.');
    const lines=['BEGIN:VCARD','VERSION:3.0','N:'+vcardEscape(family)+';'+vcardEscape(given)+';;;','FN:'+vcardEscape([given,family].filter(Boolean).join(' '))];
    if(company) lines.push('ORG:'+vcardEscape(company));
    if(phone) lines.push('TEL;TYPE=CELL:'+phone);
    if(email) lines.push('EMAIL;TYPE=INTERNET:'+vcardEscape(email));
    if(website) lines.push('URL:'+website);
    lines.push('END:VCARD');
    value=lines.join('\r\n');
  }
  if(new TextEncoder().encode(value).length>1200) return fail('The encoded content is too long. Shorten it to fit a practical QR code.');
  return { value };
}
function luminance(color: string) {
  if(!/^#[0-9a-f]{6}$/i.test(color)) return NaN;
  const channels=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
  return channels[0]*0.2126+channels[1]*0.7152+channels[2]*0.0722;
}
export function qrColorsReadable(dark: string, light: string) {
  const d=luminance(dark), l=luminance(light);
  return l>d && (l+0.05)/(d+0.05)>=4.5;
}
export function qrGeometry(modules: number, size: number) {
  const cell=Math.floor(size/(modules+8)), span=modules*cell;
  return {cell,span,offset:Math.floor((size-span)/2)};
}
// Limit the complete logo patch, including padding, to about 14% of the symbol.
// Odd cell counts align the patch to module edges and its middle to the symbol.
export function qrLogoCells(modules: number) {
  let cells=Math.floor(modules*0.14);
  if(cells%2===0) cells--;
  return Math.max(3,cells);
}

// Search near the symbol center, leaving functional patterns untouched.
export function qrLogoPlacement(modules: number, reserved: ArrayLike<number>) {
  if(reserved.length !== modules*modules) return null;
  const cells=qrLogoCells(modules), mid=Math.floor((modules-cells)/2), reach=Math.floor(modules/5);
  let best: {row:number;col:number;cells:number;distance:number}|null=null;
  for(let row=Math.max(0,mid-reach);row<=Math.min(modules-cells,mid+reach);row++) {
    for(let col=Math.max(0,mid-reach);col<=Math.min(modules-cells,mid+reach);col++) {
      const distance=(row-mid)**2+(col-mid)**2;
      if(best && best.distance<=distance) continue;
      let fits=true;
      for(let r=row;r<row+cells && fits;r++) for(let c=col;c<col+cells;c++) if(reserved[r*modules+c]) {fits=false;break;}
      if(fits) best={row,col,cells,distance};
    }
  }
  return best;
}

// A visible caption is separate from the QR payload and starts after its quiet zone.
// Word wrap first, then split unusually long unbroken names by Unicode codepoint.
export function normalizeQrCaption(value: string) {
  return Array.from(value.replace(/\s+/gu,' ').trim()).slice(0,80).join('');
}
export function qrCaptionLayout(value: string, size: number, measure: (text:string,fontSize:number)=>number) {
  const caption=normalizeQrCaption(value);
  if (!caption) return {lines:[] as string[],fontSize:0,lineHeight:0,padding:0,height:0};
  const fontSize=Math.max(14,Math.round(size*0.055)),padding=Math.max(8,Math.round(size*0.045)),lineHeight=Math.ceil(fontSize*1.35),maxWidth=size-2*padding;
  const lines:string[]=[];
  let line='';
  const push=()=>{if(line) lines.push(line);line='';};
  for(const word of caption.split(' ')) {
    const combined=line?line+' '+word:word;
    if(measure(combined,fontSize)<=maxWidth) {line=combined;continue;}
    push();
    for(const character of word) {
      if(line && measure(line+character,fontSize)>maxWidth) push();
      line+=character;
    }
  }
  push();
  return {lines,fontSize,lineHeight,padding,height:2*padding+lines.length*lineHeight};
}
