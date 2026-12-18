import { buildLoanSchedule, calculateDiscount } from './calculators';
import { getTextStats } from './text';
import { formatJson } from './devtools';
import { csvToJson, estimateAiCost, fittedImageSize, redactText } from './practicalTools';
import { workMinutes } from './extraFreeTools';
import { initialQrFields, makeQrPayload } from './qrTools';

type PracticeCase = {
  label: string;
  input: string;
  expected: string;
  calculate: () => string;
  qr?: string;
};
type PracticeLab = {
  title: string;
  method: string;
  check: string;
  tool: string;
  cases: [PracticeCase, PracticeCase];
};
const usd=(n:number)=>'$'+n.toFixed(2);
const discountResult=(p:number,d:number,d2:number,tax:number,ship:number)=>usd(calculateDiscount(p,d,d2,tax).totalWithTax+ship);
const loanResult=(p:number,rate:number,n:number)=>{const r=buildLoanSchedule(p,rate,n);return usd(r.monthlyPayment)+' per month; '+usd(r.totalInterest)+' interest';};
const imageResult=(w:number,h:number,limit:number)=>{const r=fittedImageSize(w,h,limit);return r?r.width+' × '+r.height+' pixels':'Invalid dimensions';};
const jsonResult=(text:string)=>{const r=formatJson(text,true);return r.ok?'Valid: '+r.output:'Invalid JSON';};
const csvResult=(text:string)=>{try{return JSON.stringify(csvToJson(text));}catch{return 'Invalid CSV';}};
const statsResult=(text:string)=>{const r=getTextStats(text);return r.words+' words; '+r.characters+' characters';};
const shiftResult=(start:string,end:string,breaks:number)=>{const result=workMinutes(start,end,breaks);return result===null?'Invalid shift':String(result)+' minutes';};
const redactionResult=(text:string,custom:string)=>redactText(text,{email:true,phone:true,url:true,ipv4:true,custom}).output;
const costResult=(a:number,b:number,pa:number,pb:number,n:number)=>{const r=estimateAiCost(a,b,pa,pb,n);return r?usd(r.total):'Invalid inputs';};
const qrResult=(url:string)=>{const r=makeQrPayload('website',{...initialQrFields,website:url});return r.value??'Invalid URL';};

export const GUIDE_PRACTICE: Record<string,PracticeLab> = {
  'qr-codes-that-scan': {
    title:'Create and inspect an actual QR code',
    method:'Generate an unmodified black-and-white QR code with a four-module quiet zone. Both samples link to existing HABARI pages; the payload is checked with the same validation helper as the QR Code Generator.',
    check:'The decoded URL must match the expected address exactly. A screen decode is not a physical print test: print at your intended size and check lighting, device and destination separately.',
    tool:'qr-code-generator',
    cases:[
      {label:'Guide library',input:'https://habari.uk/guides',expected:'https://habari.uk/guides',calculate:()=>qrResult('https://habari.uk/guides'),qr:'https://habari.uk/guides'},
      {label:'QR tool',input:'https://habari.uk/tools/qr-code-generator',expected:'https://habari.uk/tools/qr-code-generator',calculate:()=>qrResult('https://habari.uk/tools/qr-code-generator'),qr:'https://habari.uk/tools/qr-code-generator'},
    ],
  },
  'json-validation-with-real-examples': {
    title:'Check a structured record',
    method:'Run the same JSON formatting helper used by the JSON Formatter. Valid syntax does not prove a record is correct for your application.',
    check:'A quoted identifier stays a string. The invalid example has a trailing comma after the final property.',
    tool:'json-formatter',
    cases:[
      {label:'Preserve the identifier',input:'{ "sku": "007", "quantity": 2 }',expected:'Valid: {"sku":"007","quantity":2}',calculate:()=>jsonResult('{ "sku": "007", "quantity": 2 }')},
      {label:'Spot the extra comma',input:'{"sku":"007","quantity":2,}',expected:'Invalid JSON',calculate:()=>jsonResult('{"sku":"007","quantity":2,}')},
    ],
  },
  'convert-csv-to-json-without-changing-identifiers': {
    title:'Keep identifiers and quoted commas intact',
    method:'The CSV parser used by HABARI converts fields to strings and rejects rows with inconsistent column counts.',
    check:'Inspect the leading zeros and comma in the first example. The second record has three fields for two headers, so it must fail.',
    tool:'csv-to-json-converter',
    cases:[
      {label:'Quoted comma',input:'sku,name\n007,"Tea, mint"',expected:'[{"sku":"007","name":"Tea, mint"}]',calculate:()=>csvResult('sku,name\n007,"Tea, mint"')},
      {label:'Extra field',input:'sku,name\n007,Tea,mint',expected:'Invalid CSV',calculate:()=>csvResult('sku,name\n007,Tea,mint')},
    ],
  },
  'presentation-word-and-time-budget': {
    title:'Compare text length before a rehearsal',
    method:'The Word Counter helper separates words by nonempty whitespace groups and counts Unicode code points. Timing a real speaker still requires a rehearsal.',
    check:'Punctuation belongs to the character count. A short spoken sample cannot establish the pace of an entire presentation.',
    tool:'word-counter',
    cases:[
      {label:'First draft',input:'Pack five books.',expected:'3 words; 16 characters',calculate:()=>statsResult('Pack five books.')},
      {label:'Revised reminder',input:'Pack five blue books.',expected:'4 words; 21 characters',calculate:()=>statsResult('Pack five blue books.')},
    ],
  },
  'compare-sale-prices-with-shipping-and-fees': {
    title:'Compare final checkout totals',
    method:'Apply sequential discounts with the same Discount Calculator helper. This worksheet adds shipping after item discounts and tax; actual checkout tax treatment varies.',
    check:'Compare totals rather than discount percentages. A 25% sale with extra shipping need not be cheaper.',
    tool:'discount-calculator',
    cases:[
      {label:'Store A',input:'$80 item; 25% discount; no second discount or tax; $5 shipping',expected:'$65.00',calculate:()=>discountResult(80,25,0,0,5)},
      {label:'Store B',input:'$75 item; 15% discount; no second discount or tax; free shipping',expected:'$63.75',calculate:()=>discountResult(75,15,0,0,0)},
    ],
  },
  'compare-fixed-rate-loan-terms': {
    title:'Compare monthly payment and total interest',
    method:'Use the fixed-rate amortization helper used by HABARI’s Loan Calculator. These examples omit taxes, insurance, fees and lender-specific rules.',
    check:'Both cases use $12,000 principal and a 6% nominal annual interest rate. A longer term reduces the payment but increases interest. This is a calculation, not a lender offer.',
    tool:'loan-calculator',
    cases:[
      {label:'24 monthly payments',input:'$12,000; 6% annual interest; 24 months',expected:'$531.85 per month; $764.34 interest',calculate:()=>loanResult(12000,6,24)},
      {label:'36 monthly payments',input:'$12,000; 6% annual interest; 36 months',expected:'$365.06 per month; $1142.28 interest',calculate:()=>loanResult(12000,6,36)},
    ],
  },
  'calculate-net-shift-hours-across-midnight': {
    title:'Check an overnight shift and an impossible break',
    method:'The same Work Hours Calculator helper treats a crossing-midnight end time as the next day and subtracts break minutes.',
    check:'22:00 to 06:00 is eight hours before a break. If a break exceeds the shift duration, the input is invalid. This is a clock-duration exercise, not a payroll determination.',
    tool:'work-hours-calculator',
    cases:[
      {label:'Overnight shift',input:'22:00 to 06:00; 30-minute break',expected:'450 minutes',calculate:()=>shiftResult('22:00','06:00',30)},
      {label:'Inconsistent break',input:'09:00 to 10:00; 75-minute break',expected:'Invalid shift',calculate:()=>shiftResult('09:00','10:00',75)},
    ],
  },
  'remove-sensitive-details-before-ai-requests': {
    title:'Practice detection with invented details',
    method:'Use HABARI’s own redaction helper for common email, phone, URL and IP patterns and selected literal terms. No request is sent to an AI provider.',
    check:'Pattern masking is not guaranteed anonymization. The examples use reserved fictional addresses, and the second shows why names need a separate review.',
    tool:'ai-text-redactor',
    cases:[
      {label:'Email and IP',input:'Contact demo@example.com from 192.0.2.8.',expected:'Contact [EMAIL] from [IP].',calculate:()=>redactionResult('Contact demo@example.com from 192.0.2.8.','')},
      {label:'Custom reference',input:'Sample Project is awaiting review. Custom term: Sample Project',expected:'[CUSTOM] is awaiting review.',calculate:()=>redactionResult('Sample Project is awaiting review.','Sample Project')},
    ],
  },
  'estimate-ai-api-costs-with-your-own-rates': {
    title:'Estimate cost from fictional token rates',
    method:'Run the AI Token & Cost Estimator calculation with rates supplied by the reader, not advertised provider prices.',
    check:'The price is per million tokens, not per request. Doubling the count of identical requests doubles this simple model’s cost. Actual tokenization and fees vary.',
    tool:'ai-token-cost-estimator',
    cases:[
      {label:'100 requests',input:'2,000 input tokens; 500 output tokens; $2/$8 per million; 100 requests',expected:'$0.80',calculate:()=>costResult(2000,500,2,8,100)},
      {label:'200 requests',input:'Same tokens and rates; 200 requests',expected:'$1.60',calculate:()=>costResult(2000,500,2,8,200)},
    ],
  },
  'compress-image-without-losing-readability': {
    title:'Check image resizing without inventing file-size savings',
    method:'Run the image sizing helper used by HABARI to fit a source within a longest-edge limit while preserving its aspect ratio.',
    check:'The first sample should shrink both dimensions by half. The smaller image should not be enlarged; byte size and visual quality require checking the actual exported image.',
    tool:'image-compressor',
    cases:[
      {label:'Large portrait',input:'2400 × 3600 source; 1800-pixel longest edge',expected:'1200 × 1800 pixels',calculate:()=>imageResult(2400,3600,1800)},
      {label:'Already small',input:'600 × 400 source; 1800-pixel longest edge',expected:'600 × 400 pixels',calculate:()=>imageResult(600,400,1800)},
    ],
  },
};
export function hasGuidePracticeLab(slug:string){return Object.prototype.hasOwnProperty.call(GUIDE_PRACTICE,slug);}
