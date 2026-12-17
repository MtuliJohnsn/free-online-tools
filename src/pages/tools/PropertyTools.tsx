import { useState } from 'react';
import { moneyCents, percentBasisPoints, wholesaleDeal, flipEstimate, rentalEstimate, renovationEstimate } from '@/lib/propertyTools';

const field = 'w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200';
const label = 'block text-sm font-semibold text-slate-800';
const primary = 'min-h-11 rounded-xl bg-indigo-700 px-5 py-2.5 font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700';
const secondary = 'min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700';
const money = (cents: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
const pct = (value: number) => value.toLocaleString('en-US', { maximumFractionDigits: 2 }) + '%';

type FieldDef = { key: string; label: string; initial: string; kind?: 'percent' | 'months'; detail?: string };
function parseValue(value: string, kind: FieldDef['kind']) {
  if (kind === 'percent') return percentBasisPoints(value);
  if (kind === 'months') return /^\d+$/.test(value.trim()) && Number(value) <= 120 ? Number(value) : null;
  return moneyCents(value);
}
function useFields(defs: FieldDef[]) {
  const [values, setValues] = useState<Record<string,string>>(() => Object.fromEntries(defs.map(def => [def.key, def.initial])));
  const parsed = Object.fromEntries(defs.map(def => [def.key, parseValue(values[def.key], def.kind)]));
  const valid = Object.values(parsed).every(value => value !== null);
  return { values, setValues, parsed: valid ? parsed as Record<string,number> : null, reset: () => setValues(Object.fromEntries(defs.map(def => [def.key,def.initial]))) };
}
function Inputs({ defs, values, onChange }: { defs: FieldDef[]; values: Record<string,string>; onChange: (key: string, value: string) => void }) {
  return <div className="grid gap-4 sm:grid-cols-2">{defs.map(def => {
    const valid = parseValue(values[def.key],def.kind) !== null;
    return <label key={def.key} className={label}>{def.label}<div className="relative mt-1">
      {!def.kind && <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 text-slate-500">$</span>}
      <input type="text" inputMode={def.kind === 'months' ? 'numeric' : 'decimal'} maxLength={14} aria-invalid={!valid} value={values[def.key]} onChange={event => onChange(def.key,event.target.value)} className={field + (!def.kind ? ' pl-8' : '')} />
      {def.kind === 'percent' && <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 text-slate-500">%</span>}
    </div>{def.detail && <span className="mt-1 block text-xs font-normal leading-relaxed text-slate-600">{def.detail}</span>}{!valid && <span className="mt-1 block text-xs font-normal text-rose-700">{def.kind === 'percent' ? 'Enter 0–100 with up to two decimals.' : def.kind === 'months' ? 'Enter 0–120 whole months.' : 'Enter a nonnegative dollar amount up to 100 million, with up to two decimals.'}</span>}</label>;
  })}</div>;
}
function Metrics({ rows }: { rows: { label: string; value: string }[] }) {
  return <dl className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200">{rows.map(row => <div key={row.label} className="flex items-center justify-between gap-4 p-3 sm:p-4"><dt className="min-w-0 text-sm leading-relaxed text-slate-700">{row.label}</dt><dd className="break-all text-right font-semibold tabular-nums text-slate-950">{row.value}</dd></div>)}</dl>;
}
function Result({ name, value, description }: { name: string; value: string; description: string }) {
  return <div className="rounded-2xl bg-gradient-to-br from-slate-950 to-indigo-950 p-6 text-white sm:p-8" aria-live="polite"><p className="text-sm font-semibold text-indigo-200">{name}</p><p className="mt-2 break-words text-4xl font-bold tabular-nums sm:text-5xl">{value}</p><p className="mt-3 text-sm leading-6 text-indigo-100">{description}</p></div>;
}
function Invalid() { return <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">Check the highlighted inputs. Enter a positive resale or after-repair value where required.</p>; }
const wholesaleFields: FieldDef[] = [
  { key:'arv', label:'After-repair value (ARV) — $', initial:'250000', detail:'Your own estimated resale value after all planned repairs.' },
  { key:'repairs', label:'Estimated repairs — $', initial:'40000' },
  { key:'fee', label:'Desired assignment fee — $', initial:'10000' },
  { key:'rule', label:'Investor purchase rule (%)', initial:'70', kind:'percent', detail:'Adjust to model the buyer’s assumption. 70% is a starting heuristic, not a market price.' },
  { key:'offer', label:'Your proposed offer — $', initial:'120000' },
  { key:'ownCosts', label:'Your estimated transaction costs — $', initial:'0', detail:'Optional allowance for your own costs; enter 0 only if intentionally excluded.' },
];
export function WholesaleDealCalculator() {
  const form = useFields(wholesaleFields);
  const p = form.parsed;
  const result = p ? wholesaleDeal({ arv:p.arv, repairs:p.repairs, fee:p.fee, rule:p.rule, offer:p.offer, ownCosts:p.ownCosts }) : null;
  return <div className="mx-auto max-w-4xl space-y-5">
    <div><h2 className="text-2xl font-bold text-slate-950">Calculate your potential profit</h2><p className="mt-2 leading-6 text-slate-600">Use this interactive calculator to evaluate a property before making an offer. Replace these example figures with your own estimates.</p></div>
    <Inputs defs={wholesaleFields} values={form.values} onChange={(key,value) => form.setValues(previous => ({...previous,[key]:value}))} />
    <button type="button" className={secondary} onClick={form.reset}>Reset example</button>
    {result && p ? <>
      <Result name="Estimated maximum seller offer" value={money(result.maxSellerOffer)} description={result.maxSellerOffer < 0 ? 'No nonnegative seller offer fits the selected purchase rule and target assignment fee.' : 'Investor purchase ceiling minus your desired assignment fee. This is a scenario limit, not a recommendation.'} />
      <div className={'rounded-xl border p-4 text-sm leading-6 ' + (result.targetCushion >= 0 ? 'border-emerald-200 bg-emerald-50 text-emerald-950' : 'border-amber-200 bg-amber-50 text-amber-950')} role="status">
        <strong>{result.targetCushion >= 0 ? 'Within the selected rule' : 'Above the selected rule'}</strong> — {result.targetCushion >= 0 ? 'Your proposed offer leaves ' + money(result.targetCushion) + ' more headroom than the target fee requires.' : 'Your proposed offer exceeds the target-fee limit by ' + money(-result.targetCushion) + '.'} This comparison does not confirm that a deal is viable.
      </div>
      <Metrics rows={[
        {label:'Estimated investor purchase ceiling',value:money(result.investorCeiling)},
        {label:'Investor price at your desired assignment fee',value:money(result.investorPriceAtTarget)},
        {label:result.grossHeadroom >= 0 ? 'Potential gross assignment spread at investor ceiling' : 'Shortfall at investor ceiling',value:money(Math.abs(result.grossHeadroom))},
        {label:'Conditional net at desired fee (before income taxes)',value:money(result.netAtTarget)},
        {label:'Conditional net at investor ceiling (before income taxes)',value:result.netAtInvestorCeiling === null ? 'Not available' : money(result.netAtInvestorCeiling)},
      ]}/>
      <div className="rounded-xl bg-slate-50 p-4 text-sm leading-7 text-slate-700"><p className="font-semibold">How it is calculated</p><p>Investor ceiling = {money(p.arv)} × {pct(p.rule/100)} − {money(p.repairs)} = {money(result.investorCeiling)}</p><p>Seller offer limit = {money(result.investorCeiling)} − {money(p.fee)} = {money(result.maxSellerOffer)}</p><p>Gross spread = investor purchase ceiling − proposed offer; conditional net = gross fee − your own transaction costs.</p></div>
    </> : <Invalid/>}
    <p className="text-sm leading-6 text-slate-600">Illustrative estimate only. No property comps, repair inspections, actual buyer bid or legal review are included. The <a href="https://www.rocketmortgage.com/learn/what-is-70-rule-in-house-flipping" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 underline">70% house-flipping guideline</a> is a rough screening rule, not an appraisal or guaranteed profit. Verify market value, expenses, actual buyer terms and contract assignment requirements independently before committing.</p>
  </div>;
}

const flipFields: FieldDef[] = [
  { key:'resale', label:'Estimated sale price / ARV — $', initial:'250000' },
  { key:'purchase', label:'Purchase price — $', initial:'120000' },
  { key:'repairs', label:'Renovation budget — $', initial:'40000' },
  { key:'purchaseClosing', label:'Purchase closing costs — $', initial:'5000' },
  { key:'monthlyHolding', label:'Monthly holding costs — $', initial:'1200', detail:'Include interest, taxes, insurance, utilities and other monthly holding expenses once.' },
  { key:'months', label:'Months held', initial:'6', kind:'months' },
  { key:'sellRate', label:'Percentage selling costs (%)', initial:'6', kind:'percent', detail:'Enter your assumed percentage; this is not a standard or quoted fee.' },
  { key:'otherCosts', label:'Other one-time costs — $', initial:'3000', detail:'Include fixed sale, financing or other deal costs not counted above.' },
];
export function FlipProfitCalculator() {
  const form = useFields(flipFields);
  const p = form.parsed;
  const result = p ? flipEstimate({ resale:p.resale,purchase:p.purchase,repairs:p.repairs,purchaseClosing:p.purchaseClosing,monthlyHolding:p.monthlyHolding,months:p.months,sellRate:p.sellRate,otherCosts:p.otherCosts }) : null;
  return <div className="mx-auto max-w-4xl space-y-5">
    <p className="leading-6 text-slate-600">Compare a potential resale with all your estimated project costs. The starting numbers are an example, not a price or fee quote.</p>
    <Inputs defs={flipFields} values={form.values} onChange={(key,value) => form.setValues(previous => ({...previous,[key]:value}))} />
    <button type="button" className={secondary} onClick={form.reset}>Reset example</button>
    {result ? <>
      <Result name="Projected profit before income taxes" value={money(result.profit)} description={result.profit < 0 ? 'The entered costs exceed the estimated sale price.' : 'Estimated sale price minus purchase, repair, holding, closing and selling costs.'} />
      <Metrics rows={[{label:'Total holding costs',value:money(result.holding)},{label:'Percentage selling costs',value:money(result.selling)},{label:'Total project costs',value:money(result.costs)},{label:'Projected margin on sale price',value:pct(result.margin)},{label:'Estimated break-even sale price',value:result.breakEven === null ? 'Not available for this scenario' : money(result.breakEven)}]}/>
      <p className="text-sm text-slate-600">Try a lower resale estimate or longer timeline to see how the scenario changes. Break-even assumes the same selling percentage and all other expense estimates stay fixed.</p>
    </> : <Invalid/>}
    <p className="text-sm leading-6 text-slate-600">This calculator does not estimate local property values, actual transaction fees, financing terms or tax liability. Avoid counting purchase principal or any fee twice. Obtain independent estimates for <a className="font-semibold text-indigo-700 underline" href="https://www.consumerfinance.gov/ask-cfpb/what-fees-or-charges-are-paid-when-closing-on-a-mortgage-en-1845/" target="_blank" rel="noopener noreferrer">closing costs</a> and other expenses before relying on the result.</p>
  </div>;
}

const rentalFields: FieldDef[] = [
  { key:'rent', label:'Expected monthly rent — $', initial:'1800' },
  { key:'vacancy', label:'Vacancy allowance (%)', initial:'5', kind:'percent' },
  { key:'mortgage', label:'Monthly loan payment — $', initial:'900', detail:'Principal and interest only, or exclude any escrowed costs from operating expenses to avoid duplication.' },
  { key:'operating', label:'Monthly operating expenses — $', initial:'400', detail:'Property tax, insurance, HOA, management, utilities and other regular costs not counted elsewhere.' },
  { key:'reserve', label:'Monthly repair / major expense reserve — $', initial:'150' },
  { key:'invested', label:'Total cash invested — $ (optional)', initial:'40000', detail:'Use 0 to omit the cash-on-cash calculation.' },
];
export function RentalCashFlowCalculator() {
  const form = useFields(rentalFields);
  const p = form.parsed;
  const result = p ? rentalEstimate({ rent:p.rent,vacancy:p.vacancy,operating:p.operating,reserve:p.reserve,mortgage:p.mortgage,invested:p.invested }) : null;
  return <div className="mx-auto max-w-4xl space-y-5">
    <p className="leading-6 text-slate-600">Estimate the cash remaining from a rental after vacancy, recurring costs, reserves and loan payments. Enter your own assumptions.</p>
    <Inputs defs={rentalFields} values={form.values} onChange={(key,value) => form.setValues(previous => ({...previous,[key]:value}))} />
    <button type="button" className={secondary} onClick={form.reset}>Reset example</button>
    {result ? <>
      <Result name="Estimated monthly cash flow" value={money(result.monthlyCashFlow)} description={result.monthlyCashFlow < 0 ? 'The modeled monthly expenses exceed effective rent.' : 'Estimated rent after vacancy, less operating expenses, reserves and loan payment.'} />
      <Metrics rows={[{label:'Monthly vacancy allowance',value:money(result.vacancyLoss)},{label:'Effective monthly rent',value:money(result.effectiveRent)},{label:'Operating expenses + reserves + loan',value:money(result.operating+result.reserve+result.mortgage)},{label:'Estimated annual cash flow (12 similar months)',value:money(result.annualCashFlow)},{label:'Illustrative annual cash-on-cash return',value:result.cashOnCash === null ? 'Not calculated (no cash invested entered)' : pct(result.cashOnCash)}]}/>
    </> : <Invalid/>}
    <p className="text-sm leading-6 text-slate-600">This is a steady-month cash-flow model, not total investment return, taxable income, actual rent, or a forecast. It does not automatically include irregular expenses, rent changes, appreciation or taxes on income. Confirm recurring costs and avoid double-counting escrow. The CFPB describes <a className="font-semibold text-indigo-700 underline" href="https://www.consumerfinance.gov/ask-cfpb/how-can-i-figure-out-if-i-can-afford-to-buy-a-home-and-take-out-a-mortgage-en-118/" target="_blank" rel="noopener noreferrer">housing expenses to account for</a>.</p>
  </div>;
}

type RepairRow = { id: number; title: string; low: string; high: string };
const starterRepairs: RepairRow[] = [{id:1,title:'Flooring',low:'2500',high:'4000'},{id:2,title:'Painting',low:'1500',high:'2500'},{id:3,title:'Kitchen work',low:'5000',high:'8000'}];
export function RenovationBudgetPlanner() {
  const [items,setItems] = useState<RepairRow[]>(starterRepairs);
  const [contingency,setContingency] = useState('10');
  const rates = percentBasisPoints(contingency);
  const numeric = items.map(item => ({low:moneyCents(item.low),high:moneyCents(item.high)}));
  const valid = numeric.every(item => item.low !== null && item.high !== null && item.high >= item.low);
  const result = valid && rates !== null ? renovationEstimate(numeric as {low:number;high:number}[],rates) : null;
  function update(id:number, key:'title'|'low'|'high',value:string) { setItems(previous => previous.map(item => item.id === id ? {...item,[key]:value} : item)); }
  return <div className="mx-auto max-w-4xl space-y-5">
    <p className="leading-6 text-slate-600">Create a low-to-high repair budget from your own quotes. The three starting rows are hypothetical examples and do not reflect local contractor pricing.</p>
    <div className="space-y-3">{items.map((item,index) => {
      const range = numeric[index];
      return <div key={item.id} className="rounded-2xl border border-slate-200 p-4">
        <div className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
          <label className={label}>Repair item {index+1}<input className={field+' mt-1'} value={item.title} maxLength={100} onChange={event => update(item.id,'title',event.target.value)} placeholder="Describe the repair" /></label>
          <label className={label}>Low estimate ($)<input className={field+' mt-1'} inputMode="decimal" value={item.low} maxLength={14} aria-invalid={range.low === null} onChange={event => update(item.id,'low',event.target.value)} /></label>
          <label className={label}>High estimate ($)<input className={field+' mt-1'} inputMode="decimal" value={item.high} maxLength={14} aria-invalid={range.high === null || (range.low !== null && range.high < range.low)} onChange={event => update(item.id,'high',event.target.value)} /></label>
          <button type="button" className={secondary} disabled={items.length === 1} aria-label={'Remove repair item ' + (index+1)} onClick={() => setItems(previous => previous.filter(row => row.id !== item.id))}>Remove</button>
        </div>
        {(range.low === null || range.high === null || range.high < range.low) && <p className="mt-2 text-sm text-rose-700">Enter valid nonnegative estimates with up to two decimals; the high estimate must be at least the low estimate.</p>}
      </div>;
    })}</div>
    <div className="flex flex-wrap gap-2"><button type="button" className={primary} disabled={items.length >= 30} onClick={() => setItems(previous => [...previous,{id:Math.max(0,...previous.map(item => item.id))+1,title:'',low:'0',high:'0'}])}>Add repair item</button><button type="button" className={secondary} onClick={() => {setItems(starterRepairs);setContingency('10');}}>Reset example</button></div>
    <div className="max-w-xs"><label className={label}>Contingency allowance (%)<input className={field+' mt-1'} inputMode="decimal" maxLength={6} value={contingency} aria-invalid={rates === null} onChange={event => setContingency(event.target.value)} /></label>{rates === null && <p className="mt-1 text-sm text-rose-700">Enter 0–100 with up to two decimals.</p>}</div>
    {result ? <>
      <Result name="Estimated repair budget including contingency" value={money(result.totalLow) + ' – ' + money(result.totalHigh)} description="Low and high quote totals with the selected contingency percentage added to each."/>
      <Metrics rows={[{label:'Subtotal range',value:money(result.subtotalLow)+' – '+money(result.subtotalHigh)},{label:'Contingency range',value:money(result.bufferLow)+' – '+money(result.bufferHigh)}]}/>
      <button className={secondary} type="button" onClick={() => {
        const lines = items.map((item,index) => (item.title.trim() || 'Repair item '+(index+1)) + ': ' + money(numeric[index].low!) + ' – ' + money(numeric[index].high!));
        const text = ['Renovation budget (estimates in USD)',...lines,'Contingency: '+contingency+'%','Estimated total: '+money(result.totalLow)+' – '+money(result.totalHigh)].join('\n');
        const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const anchor=document.createElement('a');anchor.href=url;anchor.download='habari-renovation-budget.txt';document.body.append(anchor);anchor.click();anchor.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
      }}>Download budget as text</button>
    </> : <Invalid/>}
    <p className="text-sm leading-6 text-slate-600">Up to 30 repair items. Include labor, materials, permit and applicable tax estimates in each quote where appropriate, without double counting. This tool does not inspect photos, identify hidden damage, estimate local contractor rates or save your draft. The contingency is your assumption, not a guarantee.</p>
  </div>;
}
