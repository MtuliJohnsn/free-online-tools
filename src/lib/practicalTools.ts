export const CURRENCIES = ['USD', 'EUR', 'GBP', 'CAD', 'AUD'] as const;
export type Currency = typeof CURRENCIES[number];
export const currencyText = (value: number, currency: Currency) => new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);
const finite = (value: number, max = 1e9) => Number.isFinite(value) && value >= 0 && value <= max;
const cents = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
export function calculateInvoice(lines: { quantity: number; rate: number }[], discount: number, tax: number) {
  if (!lines.length || lines.length > 50 || !finite(discount, 100) || !finite(tax, 100) ||
    lines.some(line => !finite(line.quantity, 1e6) || !finite(line.rate, 1e6))) return null;
  const amounts = lines.map(line => cents(line.quantity * line.rate));
  const subtotal = cents(amounts.reduce((a,b) => a+b, 0));
  const discountAmount = cents(subtotal * discount / 100);
  const taxable = cents(subtotal - discountAmount);
  const taxAmount = cents(taxable * tax / 100);
  return { amounts, subtotal, discountAmount, taxable, taxAmount, total:cents(taxable + taxAmount) };
}

export function summarizeExpenses(rows: {category: string; amount: number}[], budget: number) {
  if (!finite(budget) || rows.some(row => !finite(row.amount))) return null;
  const groups: Record<string,number> = Object.create(null);
  for (const {category,amount} of rows) groups[category] = cents((groups[category] || 0) + amount);
  const total = cents(Object.values(groups).reduce((a,b)=>a+b,0));
  return { groups, total, remaining: cents(budget-total) };
}
export function calculateWeeklyPay(rate: number, hours: number, threshold: number, multiplier: number, weeks: number) {
  if (!finite(rate,1e6) || !finite(hours,168) || !finite(threshold,168) || !finite(multiplier,10) || multiplier < 1 ||
    !finite(weeks,52) || weeks < 1) return null;
  const regularHours = Math.min(hours,threshold), overtimeHours = Math.max(0,hours-threshold);
  const regular = rate*regularHours, overtime = rate*overtimeHours*multiplier, weekly = regular+overtime;
  return { regularHours, overtimeHours, regular, overtime, weekly, annual: weekly*weeks, monthly: weekly*weeks/12 };
}
export function salaryEquivalent(salary: number, hours: number, weeks: number) {
  if (!finite(salary) || !finite(hours,168) || hours <= 0 || !finite(weeks,52) || weeks < 1) return null;
  return { weekly:salary/weeks, monthly:salary/12, hourly:salary/(weeks*hours) };
}
export function makePrompt(input:{role:string;task:string;context:string;format:string;constraints:string;checks:string}) {
  if (!input.task.trim()) return '';
  return [['Role',input.role],['Task',input.task],['Context',input.context],['Desired output',input.format],['Constraints',input.constraints],['Review before answering',input.checks]]
    .filter(([,v])=>v.trim()).map(([label,v])=>label+':\n'+v.trim()).join('\n\n');
}
export function estimateAiCost(inputTokens:number, outputTokens:number, inputPrice:number, outputPrice:number, calls:number) {
  if (![inputTokens,outputTokens,inputPrice,outputPrice,calls].every(val=>finite(val)) || !Number.isInteger(inputTokens) ||
    !Number.isInteger(outputTokens) || !Number.isInteger(calls) || calls < 1) return null;
  const inputCost=inputTokens*inputPrice/1e6, outputCost=outputTokens*outputPrice/1e6;
  return {inputCost, outputCost, perCall:inputCost+outputCost, total:(inputCost+outputCost)*calls};
}
export function approximateTokens(text:string, charactersPerToken:number) {
  if (!Number.isFinite(charactersPerToken) || charactersPerToken <= 0) return 0;
  return Math.ceil(Array.from(text).length/charactersPerToken);
}
export type RedactionSettings = {email:boolean; phone:boolean; url:boolean; ipv4:boolean; custom:string};
export function redactText(text:string, options:RedactionSettings) {
  const counts: Record<string,number> = Object.create(null);
  let output=text;
  function replace(label:string, pattern:RegExp) {
    output=output.replace(pattern,()=>{counts[label]=(counts[label]||0)+1;return '['+label+']'});
  }
  if(options.url) replace('URL', /\b(?:https?:\/\/|www\.)[^\s<>"']+/gi);
  if(options.email) replace('EMAIL', /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi);
  if(options.ipv4) replace('IP', /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g);
  // Allow sentence-ending punctuation without truncating the final group.
  // Also include a leading parenthesized area code and avoid partial matches
  // before another digit group, word character, or dotted number.
  if(options.phone) replace('PHONE', /(?<![\w.])(?:\+?\d|\(\d{2,4}\))[\d ()-]{6,}\d(?!\w|\.\d|[ ()-]+\d)/g);
  for(const term of options.custom.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,50)){
    // Literal matching only. Never execute user-supplied regex patterns.
    const escaped=term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    replace('CUSTOM',new RegExp(escaped,'gi'));
  }
  return {output,counts};
}
export const UNITS = {
  length: { m:1, km:1000, cm:0.01, mm:0.001, in:0.0254, ft:0.3048, yd:0.9144, mi:1609.344 },
  mass: { kg:1, g:0.001, mg:0.000001, lb:0.45359237, oz:0.028349523125 },
  volume: { L:1, mL:0.001, 'US gal':3.785411784, 'US cup':0.2365882365, 'US fl oz':0.0295735295625 },
  speed: { 'm/s':1, 'km/h':1/3.6, mph:0.44704, knot:1852/3600 },
  temperature: { C:1,F:1,K:1 },
} as const;
export type UnitCategory=keyof typeof UNITS;
export function convertUnit(value:number, category:UnitCategory, from:string, to:string) {
  const factors=UNITS[category] as Record<string,number>;
  if(!Number.isFinite(value)||!Object.prototype.hasOwnProperty.call(factors,from)||!Object.prototype.hasOwnProperty.call(factors,to))return null;
  if(category==='temperature') {
    const kelvin=from==='K'?value:from==='F'?(value-32)*5/9+273.15:value+273.15;
    if(kelvin < -1e-9)return null;
    return to==='K'?Math.max(0,kelvin):to==='F'?(kelvin-273.15)*9/5+32:kelvin-273.15;
  }
  const result=value*factors[from]/factors[to];return Number.isFinite(result)?result:null;
}
// CSV with RFC-style quoted fields, escaped double quotes, and quoted newlines.
// String values stay strings, preserving identifiers such as "001".
export function csvToJson(source:string,delimiter= ',') {
  if(![',',';','\t'].includes(delimiter)) throw Error('Unsupported delimiter');
  const text=source.replace(/^\uFEFF/,'');
  if(text.length>1_000_000)throw Error('CSV is too large; use up to 1 million characters.');
  const rows:string[][]=[];let row:string[]=[],field='',state:'start'|'plain'|'quoted'|'after'='start';
  const pushField=()=>{row.push(field);field='';state='start'};
  const pushRow=()=>{pushField();rows.push(row);row=[]};
  for(let i=0;i<text.length;i++){
    const ch=text[i];
    if(state==='quoted'){
      if(ch==='"'){if(text[i+1]==='"'){field+='"';i++}else state='after'}
      else field+=ch;
      continue;
    }
    if(ch===delimiter){pushField();continue}
    if(ch==='\r'||ch==='\n'){if(ch==='\r'&&text[i+1]==='\n')i++;pushRow();continue}
    if(state==='after')throw Error('Unexpected character after a closing quote; check the delimiter and quotes.');
    if(ch==='"'){if(state!=='start')throw Error('Quote inside an unquoted field.');state='quoted';continue}
    field+=ch;state='plain';
  }
  if(state==='quoted')throw Error('An opening quote is missing its closing quote.');
  if(row.length||field.length||state==='after'||state==='plain')pushRow();
  while(rows.length&&rows[rows.length-1].length===1&&rows[rows.length-1][0]==='')rows.pop();
  const headers=rows.shift()?.map(x=>x.trim())??[];
  if(headers.length===0||headers.some(x=>!x)||new Set(headers).size!==headers.length)throw Error('The first row must contain unique, non-empty column names.');
  return rows.map((items,i)=>{
    if(items.length!==headers.length)throw Error('Row '+(i+2)+' has '+items.length+' fields; expected '+headers.length+'.');
    return Object.fromEntries(headers.map((head,j)=>[head,items[j]]));
  });
}
export function parsePdfPages(spec:string,pageCount:number) {
  if(!Number.isInteger(pageCount)||pageCount<1||pageCount>500)throw Error('Unsupported page count.');
  if(spec.trim().toLowerCase()==='all')return Array.from({length:pageCount},(_,i)=>i);
  const result:number[]=[];
  for(const part of spec.split(',')){
    const match=/^\s*(\d+)\s*(?:-\s*(\d+)\s*)?$/.exec(part);
    if(!match)throw Error('Use page numbers or ranges like 1, 3-5, or all.');
    const start=Number(match[1]),end=Number(match[2]??match[1]);
    if(start<1||end<start||end>pageCount)throw Error('A page range is outside the document or reversed.');
    for(let i=start;i<=end;i++)if(!result.includes(i-1))result.push(i-1);
  }
  return result;
}
export function escapeCsvCell(value:string|number) {
  let s=String(value);
  // Prevent spreadsheet formula interpretation of untrusted text on export.
  if(typeof value==='string'&&/^\s*[=+@-]/.test(s))s="'"+s;
  return '"'+s.replace(/"/g,'""')+'"';
}

export function fittedImageSize(sourceWidth:number,sourceHeight:number,limit:number) {
  if(!Number.isInteger(sourceWidth)||!Number.isInteger(sourceHeight)||sourceWidth<1||sourceHeight<1||sourceWidth*sourceHeight>40_000_000||
     !Number.isInteger(limit)||limit<32||limit>4096) return null;
  const ratio=Math.min(1,limit/Math.max(sourceWidth,sourceHeight));
  return {width:Math.max(1,Math.round(sourceWidth*ratio)),height:Math.max(1,Math.round(sourceHeight*ratio))};
}
