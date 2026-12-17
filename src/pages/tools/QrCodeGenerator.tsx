import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import jsQR from 'jsqr';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/FormControls';
import { ToolNotice } from '@/components/ui/ToolOutput';
import { initialQrFields, makeQrPayload, qrColorsReadable, qrGeometry, normalizeQrCaption, qrCenterPatch, qrCenterLabelLayout, type QrFields, type QrMode, type WifiSecurity } from '@/lib/qrTools';

type Correction = 'L' | 'M' | 'Q' | 'H';
const modes: { value: QrMode; label: string }[] = [
  { value: 'website', label: 'Website URL' }, { value: 'text', label: 'Plain text' },
  { value: 'wifi', label: 'Wi-Fi network' }, { value: 'whatsapp', label: 'WhatsApp chat' },
  { value: 'contact', label: 'Contact card (vCard)' },
];

function renderQr(value: string, size: number, correction: Correction, dark: string, light: string, caption: string) {
  const initial = QRCode.create(value, { errorCorrectionLevel: correction });
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: Boolean(caption) });
  if (!ctx) throw new Error('Your browser cannot create a QR image.');
  // Small named symbols use at least version 4 to leave room for a legible centered name.
  // Increase the version if a functional pattern occupies the center.
  const first = caption ? Math.max(initial.version,4) : initial.version;
  const last = caption ? 40 : first;
  let attempts = 0;
  for(let version=first;version<=last;version++) {
    const modules=17+4*version;
    const { cell, offset } = qrGeometry(modules, size);
    if(cell<2) break;
    const matrix = (version===initial.version ? initial : QRCode.create(value,{errorCorrectionLevel:correction,version})).modules;
    const reserved = (matrix as unknown as { reservedBit?: ArrayLike<number> }).reservedBit;
    const patch = caption && reserved ? qrCenterPatch(matrix.size,reserved) : null;
    const layout = patch ? qrCenterLabelLayout(caption,patch.wide*cell,patch.high*cell,(line,fontSize)=>{ctx.font='700 '+fontSize+'px system-ui, sans-serif';return ctx.measureText(line).width;}) : null;
    if(caption&&(!patch||!layout)) continue;
    ctx.fillStyle=light;
    ctx.fillRect(0,0,size,size);
    ctx.fillStyle=dark;
    for(let row=0;row<matrix.size;row++)for(let col=0;col<matrix.size;col++) {
      if(matrix.get(row,col))ctx.fillRect(offset+col*cell,offset+row*cell,cell,cell);
    }
    if(patch&&layout) {
      const x=offset+patch.col*cell,y=offset+patch.row*cell,w=patch.wide*cell,h=patch.high*cell;
      ctx.fillStyle=light;ctx.fillRect(x,y,w,h);
      ctx.fillStyle=dark;ctx.font='700 '+layout.fontSize+'px system-ui, sans-serif';
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.save();
      ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
      layout.lines.forEach((line,index)=>ctx.fillText(line,x+w/2,y+h/2+(index-(layout.lines.length-1)/2)*layout.lineHeight,w-2*layout.padding));
      ctx.restore();
      // A local software scan of the actual exported pixels is required for a named code.
      const decoded=jsQR(ctx.getImageData(0,0,size,size).data,size,size,{inversionAttempts:'dontInvert'});
      if(decoded?.data!==value) {if(++attempts>=5)break;continue;}
    }
    return {image:canvas.toDataURL('image/png'),height:size};
  }
  throw new Error(caption ? 'Choose a larger PNG size or shorten the name or content to create a readable centered QR code.' : 'Choose a larger PNG size or shorten the content for a clearer QR code.');
}

export function QrCodeGenerator() {
  const [mode, setMode] = useState<QrMode>('website');
  const [fields, setFields] = useState<QrFields>({ ...initialQrFields });
  const [size, setSize] = useState('384');
  const [correction, setCorrection] = useState<Correction>('M');
  const [dark, setDark] = useState('#000000');
  const [light, setLight] = useState('#ffffff');
  const [name, setName] = useState('');
  const caption = normalizeQrCaption(name);
  const [result, setResult] = useState<{ value: string; size: string; level: Correction; dark: string; light: string; caption: string; image: string; height: number; error: string } | null>(null);
  const update = <K extends keyof QrFields,>(key: K, value: QrFields[K]) => setFields(old => ({ ...old, [key]: value }));
  const payload = makeQrPayload(mode, fields);
  const value = payload.value || '';
  const level = caption ? 'H' : correction;
  const readable = qrColorsReadable(dark, light);
  const current = result && result.value === value && result.size === size && result.level === level && result.dark === dark && result.light === light && result.caption === caption ? result : null;
  useEffect(() => {
    if (!value || !readable) { setResult(null); return; }
    let image = '', error = '', height = Number(size);
    try { ({ image, height } = renderQr(value, Number(size), level, dark, light, caption)); }
    catch (e) { error = e instanceof Error && ['Choose a larger', 'Your browser'].some(prefix => e.message.startsWith(prefix)) ? e.message : 'The content does not fit this error correction level. Shorten the content or remove the optional name.'; }
    setResult({ value, size, level, dark, light, caption, image, height, error });
  }, [value, size, level, dark, light, caption, readable]);
  const reset = () => { setMode('website'); setFields({ ...initialQrFields, website: '' }); setSize('384'); setCorrection('M'); setDark('#000000'); setLight('#ffffff'); setName(''); };
  const error = payload.error || (!readable ? 'Choose a darker foreground and a lighter background with strong contrast.' : current?.error);
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_0.9fr]">
      <div className="space-y-5">
        <Select id="qr-mode" label="QR code type" value={mode} onChange={e => setMode(e.target.value as QrMode)}>
          {modes.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}
        </Select>
        {mode === 'website' && <Input id="qr-website" label="Website URL" type="url" value={fields.website} maxLength={600} onChange={e => update('website', e.target.value)} placeholder="https://example.com" />}
        {mode === 'text' && <Textarea id="qr-value" label="Text" value={fields.text} onChange={e => update('text', e.target.value)} rows={5} maxLength={600} hint={fields.text.length + ' / 600 characters'} />}
        {mode === 'wifi' && <div className="space-y-3">
          <Input id="qr-ssid" label="Network name (SSID)" value={fields.ssid} maxLength={128} onChange={e => update('ssid', e.target.value)} />
          <Select id="qr-security" label="Wi-Fi security" value={fields.security} onChange={e => update('security', e.target.value as WifiSecurity)}>
            <option value="WPA">WPA / WPA2</option><option value="WEP">WEP (legacy)</option><option value="nopass">Open network (no password)</option>
          </Select>
          {fields.security !== 'nopass' && <Input id="qr-wifi-password" label="Wi-Fi password" type="password" autoComplete="off" value={fields.wifiPassword} maxLength={128} onChange={e => update('wifiPassword', e.target.value)} />}
          <label className="flex items-center gap-2 text-sm text-navy-900"><input type="checkbox" checked={fields.hidden} onChange={e => update('hidden', e.target.checked)} /> Hidden network</label>
          <ToolNotice>Anyone who scans this code can read the encoded network details, including its password. Share only guest network credentials you are allowed to share. Scanner support varies.</ToolNotice>
        </div>}
        {mode === 'whatsapp' && <div className="space-y-3">
          <Input id="qr-whatsapp-phone" label="WhatsApp phone number with country code" type="tel" value={fields.whatsappPhone} maxLength={28} onChange={e => update('whatsappPhone', e.target.value)} placeholder="+1 555 123 4567" />
          <p className="text-sm text-slate-600">Enter an international phone number to create a direct WhatsApp chat link.</p>
        </div>}
        {mode === 'contact' && <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Input id="qr-first-name" label="First name" value={fields.given} maxLength={80} onChange={e => update('given', e.target.value)} />
            <Input id="qr-last-name" label="Last name" value={fields.family} maxLength={80} onChange={e => update('family', e.target.value)} />
          </div>
          <Input id="qr-company" label="Company (optional)" value={fields.company} maxLength={100} onChange={e => update('company', e.target.value)} />
          <Input id="qr-contact-phone" label="Phone (optional)" type="tel" value={fields.phone} maxLength={30} onChange={e => update('phone', e.target.value)} />
          <Input id="qr-email" label="Email (optional)" type="email" value={fields.email} maxLength={120} onChange={e => update('email', e.target.value)} />
          <Input id="qr-contact-site" label="Website (optional)" type="url" value={fields.contactWebsite} maxLength={250} onChange={e => update('contactWebsite', e.target.value)} />
        </div>}
        <div className="rounded-xl border border-slate-200 p-4 space-y-4">
          <h3 className="font-bold text-navy-900">Customize appearance</h3>
          <Input id="qr-name" label="Company or personal name (optional)" value={name} maxLength={80} placeholder="e.g. HABARI" onChange={e => setName(e.target.value)} hint="Printed in the center of the QR image. Use a short name for best readability." />
          <div className="grid gap-3 sm:grid-cols-2">
            <Input id="qr-dark" label="Foreground color" type="color" className="h-12 p-1 cursor-pointer" value={dark} onChange={e => setDark(e.target.value)} />
            <Input id="qr-light" label="Background color" type="color" className="h-12 p-1 cursor-pointer" value={light} onChange={e => setLight(e.target.value)} />
            <Select id="qr-size" label="PNG size" value={size} onChange={e => setSize(e.target.value)}>{[256,384,512,1024].map(s => <option key={s} value={s}>{s} × {s} px</option>)}</Select>
            <Select id="qr-correction" label="Error correction" value={level} disabled={Boolean(caption)} hint={caption ? "High correction is required for a centered name." : undefined} onChange={e => setCorrection(e.target.value as Correction)}>
              <option value="L">Low</option><option value="M">Medium</option><option value="Q">Quartile</option><option value="H">High</option>
            </Select>
          </div>
        </div>
        <Button variant="secondary" onClick={reset}>Reset</Button>
        <ToolNotice>Static codes are generated on your device without tracking links. Scan the result with another device before sharing or printing, especially with a centered name or custom colors. Anyone with the image can read its data.</ToolNotice>
      </div>
      <div className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:sticky md:top-24 md:self-start">
        <h3 className="text-lg font-bold text-navy-900">QR preview</h3>
        {current?.image && !error ? <>
          <img src={current.image} alt={caption ? 'Generated QR code with name: ' + caption : 'Generated QR code'} className="h-auto w-full max-w-72 rounded-lg bg-white object-contain" />
          <p className="text-sm text-slate-600">{size} × {current.height} pixels · PNG</p>
          <a href={current.image} download="habari-qr-code.png" className="rounded-lg bg-primary-600 px-5 py-3 text-sm font-bold text-white">Download QR PNG</a>
        </> : <p role="status" className="text-center text-sm text-slate-600">{error || 'Generating QR code…'}</p>}
      </div>
    </div>
  );
}
