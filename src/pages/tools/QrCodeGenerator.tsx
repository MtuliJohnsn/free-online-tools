import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/FormControls';
import { ToolNotice } from '@/components/ui/ToolOutput';
import { initialQrFields, makeQrPayload, qrColorsReadable, qrGeometry, qrLogoPlacement, normalizeQrCaption, qrCaptionLayout, type QrFields, type QrMode, type WifiSecurity } from '@/lib/qrTools';

type Correction = 'L' | 'M' | 'Q' | 'H';
const modes: { value: QrMode; label: string }[] = [
  { value: 'website', label: 'Website URL' }, { value: 'text', label: 'Plain text' },
  { value: 'wifi', label: 'Wi-Fi network' }, { value: 'whatsapp', label: 'WhatsApp chat' },
  { value: 'contact', label: 'Contact card (vCard)' },
];
const MAX_LOGO_BYTES = 2 * 1024 * 1024;

function renderQr(value: string, size: number, correction: Correction, dark: string, light: string, logo: HTMLImageElement | null, caption: string) {
  const matrix = QRCode.create(value, { errorCorrectionLevel: correction }).modules;
  const { cell, offset } = qrGeometry(matrix.size, size);
  if (cell < 2) throw new Error('Choose a larger PNG size or shorten the content for a clearer QR code.');
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Your browser cannot create a QR image.');
  const captionLayout = qrCaptionLayout(caption, size, (line,fontSize) => { ctx.font = '600 '+fontSize+'px system-ui, sans-serif'; return ctx.measureText(line).width; });
  canvas.height = size + captionLayout.height;
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = dark;
  for (let row = 0; row < matrix.size; row++) {
    for (let col = 0; col < matrix.size; col++) {
      if (matrix.get(row, col)) ctx.fillRect(offset + col * cell, offset + row * cell, cell, cell);
    }
  }
  if (logo) {
    // qrcode's pinned BitMatrix records functional modules in reservedBit.
    const reserved = (matrix as unknown as { reservedBit?: ArrayLike<number> }).reservedBit;
    const placement = reserved && qrLogoPlacement(matrix.size, reserved);
    if (!placement) throw new Error('This QR code has no suitable area for a safe logo overlay. Shorten the content or remove the logo.');
    const x = offset + placement.col * cell, y = offset + placement.row * cell, patch = placement.cells * cell;
    const padding = Math.max(1, Math.round(cell / 2));
    const available = patch - 2 * padding;
    const factor = Math.min(available / logo.naturalWidth, available / logo.naturalHeight);
    const w = logo.naturalWidth * factor, h = logo.naturalHeight * factor;
    ctx.fillStyle = light;
    ctx.fillRect(x, y, patch, patch);
    ctx.drawImage(logo, x + (patch - w) / 2, y + (patch - h) / 2, w, h);
  }
  if (captionLayout.lines.length) {
    ctx.fillStyle = dark;
    ctx.font = '600 '+captionLayout.fontSize+'px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    captionLayout.lines.forEach((line,index) => ctx.fillText(line, size / 2, size + captionLayout.padding + (index + 0.5) * captionLayout.lineHeight, size - 2 * captionLayout.padding));
  }
  return { image: canvas.toDataURL('image/png'), height: canvas.height };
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
  const [logo, setLogo] = useState<HTMLImageElement | null>(null);
  const [logoName, setLogoName] = useState('');
  const [logoError, setLogoError] = useState('');
  const [logoLoading, setLogoLoading] = useState(false);
  const request = useRef(0);
  const [result, setResult] = useState<{ value: string; size: string; level: Correction; dark: string; light: string; logo: HTMLImageElement | null; caption: string; image: string; height: number; error: string } | null>(null);
  const update = <K extends keyof QrFields,>(key: K, value: QrFields[K]) => setFields(old => ({ ...old, [key]: value }));
  const payload = makeQrPayload(mode, fields);
  const value = payload.value || '';
  const level = logo ? 'H' : correction;
  const readable = qrColorsReadable(dark, light);
  const current = result && result.value === value && result.size === size && result.level === level && result.dark === dark && result.light === light && result.logo === logo && result.caption === caption ? result : null;
  useEffect(() => {
    if (!value || !readable || logoLoading) { setResult(null); return; }
    let image = '', error = '', height = Number(size);
    try { ({ image, height } = renderQr(value, Number(size), level, dark, light, logo, caption)); }
    catch (e) { error = e instanceof Error && ['Choose a larger', 'This QR code has no suitable', 'Your browser'].some(prefix => e.message.startsWith(prefix)) ? e.message : 'The content does not fit this error correction level. Shorten it or remove the logo.'; }
    setResult({ value, size, level, dark, light, logo, caption, image, height, error });
  }, [value, size, level, dark, light, logo, caption, readable, logoLoading]);
  useEffect(() => () => { request.current++; }, []);
  const removeLogo = () => { request.current++; setLogo(null); setLogoName(''); setLogoError(''); setLogoLoading(false); };
  const pickLogo = (file?: File) => {
    if (!file) return;
    removeLogo();
    if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > MAX_LOGO_BYTES || file.size === 0) {
      setLogoError('Choose a PNG, JPEG or WebP image under 2 MB.'); return;
    }
    const id = request.current, url = URL.createObjectURL(file), img = new Image();
    setLogoLoading(true);
    img.onload = () => {
      URL.revokeObjectURL(url);
      if (id !== request.current) return;
      setLogoLoading(false);
      if (!img.naturalWidth || !img.naturalHeight || img.naturalWidth > 4096 || img.naturalHeight > 4096) {
        setLogoError('Choose an image no larger than 4096 × 4096 pixels.'); return;
      }
      setLogo(img); setLogoName(file.name);
    };
    img.onerror = () => { URL.revokeObjectURL(url); if (id === request.current) { setLogoLoading(false); setLogoError('Your browser could not read that image.'); } };
    img.src = url;
  };
  const reset = () => { setMode('website'); setFields({ ...initialQrFields, website: '' }); setSize('384'); setCorrection('M'); setDark('#000000'); setLight('#ffffff'); setName(''); removeLogo(); };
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
          <Textarea id="qr-whatsapp-message" label="Prefilled message (optional)" value={fields.whatsappMessage} maxLength={300} onChange={e => update('whatsappMessage', e.target.value)} rows={3} />
          <p className="text-sm text-slate-600">The link opens a WhatsApp chat; it does not send a message automatically.</p>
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
          <Input id="qr-name" label="Company or personal name (optional)" value={name} maxLength={80} placeholder="e.g. HABARI" onChange={e => setName(e.target.value)} hint="Printed below the QR in the downloaded PNG. It does not change what the QR encodes." />
          <div className="grid gap-3 sm:grid-cols-2">
            <Input id="qr-dark" label="Foreground color" type="color" className="h-12 p-1 cursor-pointer" value={dark} onChange={e => setDark(e.target.value)} />
            <Input id="qr-light" label="Background color" type="color" className="h-12 p-1 cursor-pointer" value={light} onChange={e => setLight(e.target.value)} />
            <Select id="qr-size" label="PNG size" value={size} onChange={e => setSize(e.target.value)}>{[256,384,512,1024].map(s => <option key={s} value={s}>{s} × {s} px</option>)}</Select>
            <Select id="qr-correction" label="Error correction" value={level} disabled={!!logo} hint={logo ? 'High is required with a logo.' : undefined} onChange={e => setCorrection(e.target.value as Correction)}>
              <option value="L">Low</option><option value="M">Medium</option><option value="Q">Quartile</option><option value="H">High</option>
            </Select>
          </div>
          <Input id="qr-logo" label="Business logo (optional)" type="file" accept="image/png,image/jpeg,image/webp" hint="PNG, JPEG or WebP · up to 2 MB" onChange={e => { pickLogo(e.target.files?.[0]); e.target.value = ''; }} error={logoError || undefined} />
          {logoLoading && <p role="status" className="text-sm text-slate-600">Reading logo…</p>}
          {logoName && <div className="flex items-center justify-between gap-2"><p className="min-w-0 break-all text-sm text-slate-600">{logoName}</p><Button variant="secondary" onClick={removeLogo}>Remove logo</Button></div>}
          <p className="text-sm leading-5 text-slate-600">Logos are kept small and may be slightly offset to avoid covering QR patterns. Always test the final code.</p>
        </div>
        <Button variant="secondary" onClick={reset}>Reset</Button>
        <ToolNotice>Static codes are generated on your device without tracking links. Scan the result with another device before sharing or printing, especially with custom colors or logos. Anyone with the image can read its data.</ToolNotice>
      </div>
      <div className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:sticky md:top-24 md:self-start">
        <h3 className="text-lg font-bold text-navy-900">QR preview</h3>
        {current?.image && !logoLoading && !error ? <>
          <img src={current.image} alt={caption ? 'Generated QR code with name: ' + caption : 'Generated QR code'} className="h-auto w-full max-w-72 rounded-lg bg-white object-contain" />
          <p className="text-sm text-slate-600">{size} × {current.height} pixels · PNG</p>
          <a href={current.image} download="habari-qr-code.png" className="rounded-lg bg-primary-600 px-5 py-3 text-sm font-bold text-white">Download QR PNG</a>
        </> : <p role="status" className="text-center text-sm text-slate-600">{logoLoading ? 'Reading logo…' : error || 'Generating QR code…'}</p>}
      </div>
    </div>
  );
}
