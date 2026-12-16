import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/FormControls';
import { ToolNotice } from '@/components/ui/ToolOutput';
import { calculateInvoice, CURRENCIES, currencyText, type Currency } from '@/lib/practicalTools';

type Line={description:string;quantity:string;rate:string};
const blank=():Line=>({description:'',quantity:'1',rate:'0'});
const number=(value:string)=>value.trim()===''?NaN:Number(value);
export function InvoiceGenerator(){
  const [details,setDetails]=useState({number:'INV-001',date:new Date().toISOString().slice(0,10),due:'',from:'',to:'',notes:''});
  const [lines,setLines]=useState<Line[]>([{description:'Sample service',quantity:'2',rate:'50'}]);
  const [currency,setCurrency]=useState<Currency>('USD');
  const [discount,setDiscount]=useState('0'),[tax,setTax]=useState('0');
  const result=calculateInvoice(lines.map(l=>({quantity:number(l.quantity),rate:number(l.rate)})),number(discount),number(tax));
  const update=(key: keyof typeof details,value:string)=>setDetails(previous=>({...previous,[key]:value}));
  const lineUpdate=(index:number,key:keyof Line,value:string)=>setLines(old=>old.map((line,i)=>i===index?{...line,[key]:value}:line));
  const ready=Boolean(result&&details.number.trim()&&details.date&&(!details.due||details.due>=details.date)&&details.from.trim()&&details.to.trim()&&lines.every(l=>l.description.trim()));
  const money=(value:number)=>currencyText(value,currency);
  const invoice=result&&(
    <article className="space-y-5 bg-white text-slate-900" aria-label="Invoice preview">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-slate-800 pb-5"><div><p className="text-3xl font-bold">Invoice</p><p className="mt-2 text-slate-600">{details.number||'Invoice number'}</p></div><dl className="text-right text-sm"><dt className="font-semibold">Issued</dt><dd>{details.date||'—'}</dd>{details.due&&<><dt className="mt-2 font-semibold">Due</dt><dd>{details.due}</dd></>}</dl></header>
      <div className="grid grid-cols-2 gap-6 text-sm"><div><h3 className="font-bold">From</h3><p className="mt-2 whitespace-pre-wrap break-words">{details.from||'Your business details'}</p></div><div><h3 className="font-bold">Bill to</h3><p className="mt-2 whitespace-pre-wrap break-words">{details.to||'Customer details'}</p></div></div>
      <table className="w-full table-fixed text-left text-xs sm:text-sm"><thead className="border-b border-slate-300 bg-slate-100"><tr><th className="w-2/5 p-2">Description</th><th className="p-2 text-right">Qty</th><th className="p-2 text-right">Rate</th><th className="p-2 text-right">Amount</th></tr></thead><tbody>{lines.map((l,i)=><tr key={i} className="border-b border-slate-200"><td className="break-words p-2">{l.description||'Item'}</td><td className="p-2 text-right">{l.quantity}</td><td className="break-words p-2 text-right">{money(Number(l.rate))}</td><td className="break-words p-2 text-right">{money(result.amounts[i])}</td></tr>)}</tbody></table>
      <dl className="ml-auto max-w-xs space-y-2 text-sm">{[['Subtotal',result.subtotal],['Discount',-result.discountAmount],['Tax',result.taxAmount],['Total due',result.total]].map(([label,value])=><div key={String(label)} className="flex justify-between gap-3 border-b border-slate-200 py-2 last:text-lg last:font-bold"><dt>{label}</dt><dd>{money(Number(value))}</dd></div>)}</dl>
      {details.notes&&<div><h3 className="font-bold">Notes and payment instructions</h3><p className="mt-1 whitespace-pre-wrap break-words text-sm">{details.notes}</p></div>}
    </article>
  );
  return <div className="space-y-7">
    <div className="grid gap-4 sm:grid-cols-2">
      <Input id="inv-number" label="Invoice number" maxLength={50} value={details.number} onChange={e=>update('number',e.target.value)}/>
      <Select id="inv-currency" label="Currency" value={currency} onChange={e=>setCurrency(e.target.value as Currency)}>{CURRENCIES.map(c=><option key={c}>{c}</option>)}</Select>
      <Input id="inv-date" label="Invoice date" type="date" value={details.date} onChange={e=>update('date',e.target.value)}/>
      <Input id="inv-due" label="Due date (optional)" type="date" value={details.due} onChange={e=>update('due',e.target.value)}/>
      <Textarea id="inv-from" label="Your business name and contact details" rows={4} maxLength={500} value={details.from} onChange={e=>update('from',e.target.value)}/>
      <Textarea id="inv-to" label="Customer name and contact details" rows={4} maxLength={500} value={details.to} onChange={e=>update('to',e.target.value)}/>
    </div>
    <section className="space-y-3"><h2 className="text-lg font-bold text-navy-900">Invoice items</h2>{lines.map((line,i)=><div key={i} className="grid gap-3 rounded-xl border border-slate-200 p-3 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end">
      <Input id={'inv-desc-'+i} label={'Item '+(i+1)} value={line.description} maxLength={180} onChange={e=>lineUpdate(i,'description',e.target.value)}/>
      <Input id={'inv-qty-'+i} label="Quantity" type="number" min="0" max="1000000" step="0.01" value={line.quantity} onChange={e=>lineUpdate(i,'quantity',e.target.value)}/>
      <Input id={'inv-rate-'+i} label="Unit price" type="number" min="0" max="1000000" step="0.01" value={line.rate} onChange={e=>lineUpdate(i,'rate',e.target.value)}/>
      <Button variant="secondary" aria-label={'Remove item '+(i+1)} disabled={lines.length===1} onClick={()=>setLines(old=>old.filter((_,j)=>i!==j))}>Remove</Button>
    </div>)}
    <Button variant="secondary" disabled={lines.length>=50} onClick={()=>setLines(old=>[...old,blank()])}>Add item</Button></section>
    <div className="grid gap-4 sm:grid-cols-2"><Input id="inv-discount" label="Discount (%)" type="number" min="0" max="100" step="0.01" value={discount} onChange={e=>setDiscount(e.target.value)}/><Input id="inv-tax" label="Tax (%)" type="number" min="0" max="100" step="0.01" value={tax} onChange={e=>setTax(e.target.value)}/></div>
    <Textarea id="inv-notes" label="Notes or payment terms (optional)" rows={3} maxLength={600} value={details.notes} onChange={e=>update('notes',e.target.value)}/>
    {result?<div className="rounded-xl border border-slate-200 p-4 sm:p-7">{invoice}</div>:<ToolNotice error>Use non-negative quantities and prices and percentages from 0 to 100.</ToolNotice>}
    <div className="flex flex-wrap items-center gap-3"><Button disabled={!ready} onClick={()=>window.print()}>Print or save as PDF</Button><span className="text-sm text-slate-500">{ready?'Select Save as PDF in your print dialog.':'Fill in the business, customer and invoice details and check the due date before printing.'}</span></div>
    <ToolNotice>Invoice data is kept in the current browser session. Check the tax rate, required invoice details, and due date yourself before sending. HABARI does not collect payments.</ToolNotice>
    {ready&&createPortal(<div className="habari-invoice-print" aria-hidden="true">{invoice}</div>,document.body)}
  </div>;
}
