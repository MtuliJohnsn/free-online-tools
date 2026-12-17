import { useState } from 'react';
import { moneyCents, percentBasisPoints } from '@/lib/propertyTools';
import { mortgageEstimate, carEstimate, savingsEstimate, debtPayoff, fuelEstimate, type DebtOutcome } from '@/lib/personalFinanceTools';

const field='w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200';
const label='block text-sm font-semibold text-slate-800';
const secondary='min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700';
const money=(cents:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
const number=(value:number)=>value.toLocaleString('en-US',{maximumFractionDigits:2});
const duration=(months:number)=>[Math.floor(months/12)?Math.floor(months/12)+' yr':'',months%12?months%12+' mo':''].filter(Boolean).join(' ')||'0 mo';
type FieldDef={key:string;label:string;initial:string;kind?:'rate'|'integer'|'decimal';min?:number;max?:number;detail?:string};
function parse(def:FieldDef,value:string):number|null {
  if(def.kind==='rate') {const parsed=percentBasisPoints(value);return parsed!==null&&parsed<=(def.max??100)*100?parsed:null;}
  if(def.kind==='integer') {const v=Number(value);return /^\d+$/.test(value.trim())&&Number.isInteger(v)&&v>=(def.min??1)&&v<=(def.max??600)?v:null;}
  if(def.kind==='decimal') {const v=Number(value);return /^\d+(?:\.\d{0,3})?$/.test(value.trim())&&Number.isFinite(v)&&v>=(def.min??0)&&v<=(def.max??100000)?v:null;}
  return moneyCents(value);
}
function useFields(defs:FieldDef[]) {
  const [values,setValues]=useState<Record<string,string>>(()=>Object.fromEntries(defs.map(def=>[def.key,def.initial])));
  const parsed=Object.fromEntries(defs.map(def=>[def.key,parse(def,values[def.key]??'')]));
  return {values,setValues,parsed:Object.values(parsed).every(v=>v!==null)?parsed as Record<string,number>:null,reset:()=>setValues(Object.fromEntries(defs.map(def=>[def.key,def.initial])))};
}
function Inputs({defs,values,onChange}:{defs:FieldDef[];values:Record<string,string>;onChange:(key:string,value:string)=>void}) {
  return <div className="grid gap-4 sm:grid-cols-2">{defs.map(def=>{
    const valid=parse(def,values[def.key]??'')!==null;
    return <div key={def.key}><label htmlFor={'finance-'+def.key} className={label}>{def.label}</label><div className="relative mt-1">
      {!def.kind&&<span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 text-slate-500">$</span>}
      <input id={'finance-'+def.key} type="text" inputMode={def.kind==='integer'?'numeric':'decimal'} maxLength={15} aria-invalid={!valid} aria-describedby={def.detail?'finance-detail-'+def.key:undefined} className={field+(!def.kind?' pl-8':'')} value={values[def.key]??''} onChange={event=>onChange(def.key,event.target.value)}/>
      {def.kind==='rate'&&<span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 text-slate-500">%</span>}
    </div>{def.detail&&<p id={'finance-detail-'+def.key} className="mt-1 text-xs leading-relaxed text-slate-600">{def.detail}</p>}
    {!valid&&<p className="mt-1 text-xs text-rose-700">{def.kind==='rate'?'Enter a percentage from 0 to '+(def.max??100)+'.':def.kind==='integer'?'Enter a whole number from '+(def.min??1)+' to '+(def.max??600)+'.':def.kind==='decimal'?'Enter a value from '+(def.min??0)+' to '+(def.max??100000)+' (up to three decimals).':'Enter a nonnegative amount up to $100 million with at most two decimals.'}</p>}</div>;
  })}</div>;
}
function Result({title,value,detail}:{title:string;value:string;detail:string}) {
  return <div className="rounded-2xl bg-gradient-to-br from-slate-950 to-indigo-950 p-6 text-white sm:p-8" aria-live="polite"><p className="text-sm font-semibold text-indigo-200">{title}</p><p className="mt-2 break-words text-4xl font-bold tabular-nums sm:text-5xl">{value}</p><p className="mt-3 text-sm leading-6 text-indigo-100">{detail}</p></div>;
}
function Metrics({rows}:{rows:{label:string;value:string}[]}) {return <dl className="divide-y divide-slate-200 rounded-2xl border border-slate-200">{rows.map(row=><div key={row.label} className="flex items-center justify-between gap-4 p-3 sm:p-4"><dt className="min-w-0 text-sm leading-relaxed text-slate-700">{row.label}</dt><dd className="break-words text-right font-semibold tabular-nums text-slate-950">{row.value}</dd></div>)}</dl>;}
function Invalid({text='Enter valid values in the highlighted fields.'}:{text?:string}){return <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">{text}</p>;}
const mortgageFields:FieldDef[]=[
  {key:'home',label:'Home purchase price',initial:'300000'},
  {key:'down',label:'Down payment',initial:'60000'},
  {key:'rate',label:'Annual fixed interest rate (%)',initial:'6',kind:'rate',detail:'Enter the note interest rate, not a fee-inclusive APR.'},
  {key:'years',label:'Loan term (years)',initial:'30',kind:'integer',max:50},
  {key:'annualTaxes',label:'Annual property taxes',initial:'3000'},
  {key:'annualInsurance',label:'Annual homeowners insurance',initial:'1200'},
  {key:'hoa',label:'Monthly HOA dues',initial:'50'},
  {key:'mortgageInsurance',label:'Monthly mortgage insurance',initial:'0',detail:'Enter your lender estimate, or zero if none.'}
];
export function MortgageCalculator(){
  const form=useFields(mortgageFields),p=form.parsed;
  const result=p?mortgageEstimate({home:p.home,down:p.down,rate:p.rate,years:p.years,annualTaxes:p.annualTaxes,annualInsurance:p.annualInsurance,hoa:p.hoa,mortgageInsurance:p.mortgageInsurance}):null;
  return <div className="mx-auto max-w-4xl space-y-5">
    <p className="text-slate-600">Estimate a fixed-rate mortgage payment and additional monthly housing expenses. Starting amounts are illustrative; enter your own.</p>
    <Inputs defs={mortgageFields} values={form.values} onChange={(key,value)=>form.setValues(previous=>({...previous,[key]:value}))}/>
    <button type="button" className={secondary} onClick={form.reset}>Reset example</button>
    {result?<><Result title="Estimated total monthly housing payment" value={money(result.monthlyTotal)} detail="Principal and interest plus the property taxes, insurance and HOA costs you entered."/>
      <Metrics rows={[{label:'Loan amount',value:money(result.financed)},{label:'Down payment percentage',value:number(result.downPercent)+'%'},{label:'Monthly principal and interest',value:money(result.principalInterest)},{label:'Monthly additional expenses',value:money(result.extras)},{label:'Total loan interest over term',value:money(result.loanInterest)},{label:'Total principal and interest over term',value:money(result.totalLoanPayments)}]}/>
      </>:<Invalid text="Enter valid figures, a positive home price and a down payment no larger than the purchase price."/>}
    <p className="text-sm leading-6 text-slate-600">Fixed-rate, monthly amortizing loan estimate. Taxes, insurance, HOA and mortgage insurance can change; closing costs, repairs, utilities and other expenses are not included. No lender rates or approval decision. Compare with an actual Loan Estimate. <a className="font-semibold text-indigo-700 underline" href="https://www.consumerfinance.gov/ask-cfpb/how-do-mortgage-lenders-calculate-monthly-payments-en-1965/" target="_blank" rel="noopener noreferrer">CFPB mortgage payment explanation</a>.</p>
  </div>;
}
const carFields:FieldDef[]=[
  {key:'price',label:'Vehicle purchase price',initial:'30000'},
  {key:'fees',label:'Sales tax and fees to finance',initial:'2500',detail:'Enter the actual total amount, not a tax percentage.'},
  {key:'down',label:'Cash down payment',initial:'5000'},
  {key:'trade',label:'Trade-in value',initial:'4000'},
  {key:'payoff',label:'Outstanding trade-in loan payoff',initial:'1000'},
  {key:'rate',label:'Annual fixed interest rate (%)',initial:'7',kind:'rate',detail:'Enter the loan interest rate, not fee-inclusive APR.'},
  {key:'months',label:'Loan term (months)',initial:'60',kind:'integer',max:120}
];
export function CarPaymentCalculator(){
  const form=useFields(carFields),p=form.parsed;
  const result=p?carEstimate({price:p.price,fees:p.fees,down:p.down,trade:p.trade,payoff:p.payoff,rate:p.rate,months:p.months}):null;
  return <div className="mx-auto max-w-4xl space-y-5">
    <p className="text-slate-600">Compare vehicle financing scenarios with taxes and fees, a down payment and net trade-in equity. Enter your own purchase and loan details.</p>
    <Inputs defs={carFields} values={form.values} onChange={(key,value)=>form.setValues(previous=>({...previous,[key]:value}))}/>
    <button type="button" className={secondary} onClick={form.reset}>Reset example</button>
    {result?<><Result title="Estimated monthly loan payment" value={money(result.monthly)} detail="Fixed monthly principal and interest. Insurance, registration not financed, fuel and maintenance are excluded."/>
    <Metrics rows={[{label:'Net trade-in equity',value:money(result.tradeEquity)},{label:'Amount financed',value:money(result.financed)},{label:'Estimated loan interest',value:money(result.interest)},{label:'Total loan payments',value:money(result.totalPayments)},{label:'Down payment plus loan payments (cash outflows only)',value:money(result.cashPayments)}]}/>
    </>:<Invalid text="Check the input amounts. The vehicle price must be positive and the resulting amount financed cannot be negative or exceed $100 million."/>}
    <p className="text-sm leading-6 text-slate-600">This estimates a fixed-rate loan amortized monthly. A real lender may use daily interest, different payment timing, rounding or fees. Enter tax and fees as quoted for your transaction and account for any negative trade-in equity. Compare interest rate, APR, term and total cost using <a className="font-semibold text-indigo-700 underline" href="https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/" target="_blank" rel="noopener noreferrer">CFPB guidance</a>.</p>
  </div>;
}
const savingsFields:FieldDef[]=[
  {key:'goal',label:'Savings goal',initial:'10000'},
  {key:'balance',label:'Already saved',initial:'1000'},
  {key:'monthly',label:'Planned monthly deposit',initial:'300'},
  {key:'months',label:'Time to goal (months)',initial:'24',kind:'integer',max:360},
  {key:'rate',label:'Assumed annual interest rate (%)',initial:'0',kind:'rate',max:20,detail:'Optional nominal annual rate, compounded monthly. Use 0 for a no-interest plan.'}
];
export function SavingsGoalCalculator(){
  const form=useFields(savingsFields),p=form.parsed;
  const result=p?savingsEstimate({goal:p.goal,balance:p.balance,monthly:p.monthly,rate:p.rate,months:p.months}):null;
  return <div className="mx-auto max-w-4xl space-y-5">
    <p className="text-slate-600">Plan for a target amount by choosing a timeline, current savings and monthly deposit. An interest assumption is optional.</p>
    <Inputs defs={savingsFields} values={form.values} onChange={(key,value)=>form.setValues(previous=>({...previous,[key]:value}))}/>
    <button type="button" className={secondary} onClick={form.reset}>Reset example</button>
    {result&&p?<><Result title="Monthly deposit needed to reach your goal" value={money(result.required)} detail={'Modeled for '+duration(p.months)+' using your current balance and interest assumption.'}/>
      <div className="rounded-2xl border border-slate-200 p-4"><div className="mb-2 flex justify-between gap-2"><p className="font-semibold text-slate-900">Projected balance</p><p className="font-semibold tabular-nums text-slate-900">{money(result.projected)}</p></div><progress aria-label="Projected progress toward savings goal" value={Math.min(result.projected,p.goal)} max={p.goal} className="h-3 w-full accent-indigo-700"/><p className="mt-2 text-sm text-slate-700">{result.meetsGoal?'The entered plan reaches or exceeds the modeled target.':'Estimated shortfall: '+money(result.gap)}</p></div>
      <Metrics rows={[{label:'Starting savings',value:money(p.balance)},{label:'Planned total deposits',value:money(result.contributions)},{label:'Estimated interest',value:money(result.estimatedInterest)},{label:'Target balance',value:money(p.goal)}]}/>
    </>:<Invalid text="Enter a positive savings goal and a valid timeline, rate and deposit."/>}
    <p className="text-sm leading-6 text-slate-600">Assumes end-of-month deposits, a constant nominal interest rate compounded monthly and no withdrawals, fees or taxes. Rates and balances can change; estimates do not predict investment returns or recommend any financial product.</p>
  </div>;
}
const debtFields:FieldDef[]=[
  {key:'balance',label:'Current debt balance',initial:'5000'},
  {key:'rate',label:'Annual interest rate (%)',initial:'18',kind:'rate',detail:'Approximate fixed nominal annual rate, divided by 12 for this model.'},
  {key:'payment',label:'Planned monthly payment',initial:'200',detail:'Use at least your required minimum; this tool does not know your contract.'},
  {key:'extra',label:'Extra monthly payment',initial:'50'}
];
function debtLabel(result:DebtOutcome){return result.status==='paid'?duration(result.months):result.status==='not-reducing'?'Payment does not reduce balance':'Not repaid within 100 years';}
export function DebtPayoffCalculator(){
  const form=useFields(debtFields),p=form.parsed;
  const primary=p?debtPayoff(p.balance,p.rate,p.payment):null;
  const increased=p?debtPayoff(p.balance,p.rate,p.payment+p.extra):null;
  return <div className="mx-auto max-w-4xl space-y-5">
    <p className="text-slate-600">Compare a fixed monthly debt payment with an optional extra payment. This is a single-balance model with no new charges.</p>
    <Inputs defs={debtFields} values={form.values} onChange={(key,value)=>form.setValues(previous=>({...previous,[key]:value}))}/>
    <button type="button" className={secondary} onClick={form.reset}>Reset example</button>
    {primary&&increased&&p?<><Result title="Estimated payoff time with extra payment" value={debtLabel(increased)} detail={increased.status==='paid'?'Modeled total monthly payment: '+money(p.payment+p.extra)+'. Final payment: '+money(increased.lastPayment)+'.':increased.status==='not-reducing'?'The entered payment does not exceed the first month’s estimated interest ('+money(increased.firstInterest)+').':'The model reached its 1,200-month calculation limit.'}/>
      <Metrics rows={[{label:'Base payment payoff time',value:debtLabel(primary)},{label:'Interest with base payment',value:primary.status==='paid'?money(primary.interest):'Not available'},{label:'Interest with extra payment',value:increased.status==='paid'?money(increased.interest):'Not available'},...(primary.status==='paid'&&increased.status==='paid'?[{label:'Estimated time saved',value:duration(primary.months-increased.months)},{label:'Estimated interest saved',value:money(primary.interest-increased.interest)}]:[])]}/>
    </>:<Invalid text="Enter a positive balance and planned payment, valid interest rate and nonnegative extra payment. Combined payment must be within the supported amount."/>}
    <p className="text-sm leading-6 text-slate-600">Assumes the same interest rate and fixed payment each month; interest is rounded to cents monthly before payment. Actual credit cards may compound daily and apply fees or variable rates. Continue meeting your contractual minimum obligations; contact your creditor if you cannot pay. <a className="font-semibold text-indigo-700 underline" href="https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-if-i-cant-pay-my-credit-card-bills-en-1697/" target="_blank" rel="noopener noreferrer">CFPB guidance for payment difficulties</a>.</p>
  </div>;
}
function fuelFields(metric:boolean):FieldDef[]{return [
  {key:'distance',label:metric?'One-way distance (km)':'One-way distance (miles)',initial:metric?'300':'300',kind:'decimal',max:100000},
  {key:'efficiency',label:metric?'Fuel consumption (L/100 km)':'Fuel economy (MPG, US gallons)',initial:metric?'8':'30',kind:'decimal',min:0.01,max:1000},
  {key:'unitPrice',label:metric?'Fuel price ($ per litre)':'Fuel price ($ per US gallon)',initial:metric?'1.2':'3.5',kind:'decimal',max:1000},
  {key:'trips',label:'Number of identical trips',initial:'1',kind:'integer',max:365},
  {key:'otherCosts',label:'Other trip costs (total for all trips)',initial:'0',detail:'Optional tolls and parking; not calculated automatically.'},
  {key:'people',label:'People sharing total costs',initial:'1',kind:'integer',max:100}
];}
function FuelFields({metric}:{metric:boolean}){
  const defs=fuelFields(metric),form=useFields(defs),p=form.parsed;
  const [roundTrip,setRoundTrip]=useState(false);
  const result=p?fuelEstimate({distance:p.distance,efficiency:p.efficiency,unitPrice:p.unitPrice,trips:p.trips,otherCosts:p.otherCosts,people:p.people,metric,roundTrip}):null;
  return <>
    <Inputs defs={defs} values={form.values} onChange={(key,value)=>form.setValues(previous=>({...previous,[key]:value}))}/>
    <label className="flex items-center gap-3 text-slate-800 font-semibold"><input type="checkbox" checked={roundTrip} onChange={event=>setRoundTrip(event.target.checked)} className="h-5 w-5 accent-indigo-700"/> Include return journey (double distance)</label>
    <button type="button" className={secondary} onClick={()=>{form.reset();setRoundTrip(false);}}>Reset example</button>
    {result?<><Result title="Estimated total trip cost" value={money(result.total)} detail="Estimated fuel expense plus other costs entered for all trips."/>
      <Metrics rows={[{label:'Total driving distance',value:number(result.totalDistance)+(metric?' km':' mi')},{label:'Estimated fuel needed',value:number(result.fuel)+(metric?' L':' US gal')},{label:'Fuel cost',value:money(result.fuelCost)},{label:'Cost per person (equal share; rounded)',value:money(result.perPerson)}]}/>
      </>:<Invalid/>}
  </>;
}
export function FuelCostCalculator(){
  const [metric,setMetric]=useState(false);
  return <div className="mx-auto max-w-4xl space-y-5">
    <p className="text-slate-600">Estimate fuel expenses using your planned driving distance, fuel economy and price. No GPS, route service or live fuel price lookup is used.</p>
    <div className="flex flex-wrap gap-2">{[false,true].map(value=><button key={String(value)} type="button" aria-pressed={metric===value} onClick={()=>setMetric(value)} className={secondary+(metric===value?' !border-indigo-700 !bg-indigo-700 !text-white':'')}>{value?'Kilometres / litres':'Miles / US gallons'}</button>)}</div>
    <p className="text-xs text-slate-600">Changing measurement units resets to example amounts for that system; it does not convert the current inputs.</p>
    <FuelFields key={String(metric)} metric={metric}/>
    <p className="text-sm leading-6 text-slate-600">Fuel consumption varies with driving conditions and load. This is a budget estimate, not a vehicle diagnostic or guarantee of fuel availability. Use one consistent currency for all prices; displayed amounts are USD.</p>
  </div>;
}
