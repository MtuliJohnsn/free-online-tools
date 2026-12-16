import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/FormControls';
import { ResultCard,ToolNotice } from '@/components/ui/ToolOutput';
import { CURRENCIES,currencyText,escapeCsvCell,summarizeExpenses,type Currency } from '@/lib/practicalTools';
import { downloadText } from '@/lib/download';
const CATEGORIES=['Supplies','Shipping','Software','Marketing','Travel','Rent & utilities','Other'];
type Row={description:string;category:string;amount:string};
const initial:Row[]=[{description:'Packaging',category:'Supplies',amount:'45'},{description:'Website subscription',category:'Software',amount:'25'},{description:'Sample ad campaign',category:'Marketing',amount:'80'}];
const num=(s:string)=>s.trim()?Number(s):NaN;
export function BusinessExpenseCalculator(){
 const [rows,setRows]=useState(initial),[budget,setBudget]=useState('200'),[period,setPeriod]=useState('Month'),[currency,setCurrency]=useState<Currency>('USD');
 const result=summarizeExpenses(rows.map(x=>({...x,amount:num(x.amount)})),num(budget));
 const money=(value:number)=>currencyText(value,currency);
 const update=(i:number,k:keyof Row,v:string)=>setRows(old=>old.map((r,j)=>i===j?{...r,[k]:v}:r));
 function download(){if(!result)return;const data=[['Period','Currency','Description','Category','Amount'],...rows.map(x=>[period,currency,x.description,x.category,num(x.amount)])];downloadText(data.map(row=>row.map(escapeCsvCell).join(',')).join('\r\n'),'habari-expenses.csv','text/csv;charset=utf-8');}
 return <div className="space-y-6">
 <div className="grid gap-4 sm:grid-cols-3"><Select id="expense-period" label="Reporting period" value={period} onChange={e=>setPeriod(e.target.value)}>{['Week','Month','Quarter','Year','Custom period'].map(x=><option key={x}>{x}</option>)}</Select><Select id="expense-currency" label="Currency" value={currency} onChange={e=>setCurrency(e.target.value as Currency)}>{CURRENCIES.map(c=><option key={c}>{c}</option>)}</Select><Input id="expense-budget" label="Budget for this period" type="number" min="0" step="0.01" value={budget} onChange={e=>setBudget(e.target.value)}/></div>
 <div className="space-y-3">{rows.map((r,i)=><div key={i} className="grid items-end gap-3 rounded-xl border border-slate-200 p-3 sm:grid-cols-[2fr_1.3fr_1fr_auto]"><Input id={'expense-desc-'+i} label={'Expense '+(i+1)} maxLength={150} value={r.description} onChange={e=>update(i,'description',e.target.value)}/><Select id={'expense-category-'+i} label="Category" value={r.category} onChange={e=>update(i,'category',e.target.value)}>{CATEGORIES.map(x=><option key={x}>{x}</option>)}</Select><Input id={'expense-amount-'+i} label="Amount" type="number" min="0" step="0.01" value={r.amount} onChange={e=>update(i,'amount',e.target.value)}/><Button variant="secondary" aria-label={'Remove expense '+(i+1)} onClick={()=>setRows(x=>x.filter((_,j)=>i!==j))}>Remove</Button></div>)}</div>
 <div className="flex flex-wrap gap-2"><Button variant="secondary" disabled={rows.length>=100} onClick={()=>setRows(x=>[...x,{description:'',category:'Other',amount:'0'}])}>Add expense</Button><Button variant="secondary" onClick={()=>{setRows([]);setBudget('0')}}>Clear</Button><Button disabled={!result||!rows.length} onClick={download}>Download CSV</Button></div>
 {!result?<ToolNotice error>Enter valid, non-negative amounts and budget.</ToolNotice>:<>
 <div className="grid gap-3 sm:grid-cols-3" aria-live="polite"><ResultCard label="Total expenses" value={money(result.total)}/><ResultCard label={result.remaining<0?'Over budget':'Budget remaining'} value={money(Math.abs(result.remaining))}/><ResultCard label="Expense categories" value={Object.keys(result.groups).length}/></div>
 <section className="rounded-xl border border-slate-200 p-5"><h2 className="mb-4 text-lg font-bold">Spending by category</h2>{Object.entries(result.groups).sort((a,b)=>b[1]-a[1]).map(([name,amount])=><div key={name} className="mb-4 last:mb-0"><div className="flex justify-between gap-3 text-sm"><span>{name}</span><strong>{money(amount)}</strong></div><div className="mt-1 h-2 rounded bg-slate-100"><div className="h-2 rounded bg-primary-600" style={{width:(result.total?amount/result.total*100:0)+'%'}}/></div></div>)}</section></>}
 <ToolNotice>Use costs from the same reporting period and currency. Changing the period changes the label, not the amounts. This is a planning worksheet, not tax or bookkeeping advice.</ToolNotice></div>;
}
