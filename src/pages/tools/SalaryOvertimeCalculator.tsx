import { useState } from 'react';
import { Input,Select } from '@/components/ui/FormControls';
import { ResultCard,ToolNotice } from '@/components/ui/ToolOutput';
import { CURRENCIES,currencyText,calculateWeeklyPay,salaryEquivalent,type Currency } from '@/lib/practicalTools';
const num=(s:string)=>s.trim()?Number(s):NaN;
export function SalaryOvertimeCalculator(){
 const [mode,setMode]=useState<'hourly'|'salary'>('hourly'),[currency,setCurrency]=useState<Currency>('USD');
 const [rate,setRate]=useState('20'),[hours,setHours]=useState('45'),[threshold,setThreshold]=useState('40'),[multiplier,setMultiplier]=useState('1.5'),[weeks,setWeeks]=useState('52'),[salary,setSalary]=useState('52000');
 const w=calculateWeeklyPay(num(rate),num(hours),num(threshold),num(multiplier),num(weeks));
 const s=salaryEquivalent(num(salary),num(hours),num(weeks));
 const money=(v:number)=>currencyText(v,currency);
 return <div className="space-y-6"><div className="grid gap-4 sm:grid-cols-2"><Select id="salary-mode" label="Calculation" value={mode} onChange={e=>setMode(e.target.value as 'hourly'|'salary')}><option value="hourly">Hourly pay + overtime estimate</option><option value="salary">Annual salary equivalents</option></Select><Select id="salary-currency" label="Currency" value={currency} onChange={e=>setCurrency(e.target.value as Currency)}>{CURRENCIES.map(c=><option key={c}>{c}</option>)}</Select>
 {mode==='hourly'?<Input id="salary-rate" label="Hourly rate" type="number" min="0" step="0.01" value={rate} onChange={e=>setRate(e.target.value)}/>:<Input id="salary-annual" label="Annual gross salary" type="number" min="0" step="0.01" value={salary} onChange={e=>setSalary(e.target.value)}/>}
 <Input id="salary-hours" label="Hours per week" type="number" min="0" max="168" step="0.25" value={hours} onChange={e=>setHours(e.target.value)}/>
 {mode==='hourly'&&<><Input id="salary-threshold" label="Overtime threshold (hours per week)" type="number" min="0" max="168" step="0.25" value={threshold} onChange={e=>setThreshold(e.target.value)}/><Input id="salary-multiplier" label="Overtime multiplier" type="number" min="1" max="10" step="0.1" value={multiplier} onChange={e=>setMultiplier(e.target.value)}/></>}
 <Input id="salary-weeks" label="Paid weeks per year" type="number" min="1" max="52" value={weeks} onChange={e=>setWeeks(e.target.value)}/></div>
 {mode==='hourly'?(w?<div className="grid gap-3 sm:grid-cols-2" aria-live="polite"><ResultCard label="Regular weekly pay" value={money(w.regular)} detail={w.regularHours+' regular hours'}/><ResultCard label="Overtime weekly pay" value={money(w.overtime)} detail={w.overtimeHours+' overtime hours'}/><ResultCard label="Weekly gross pay" value={money(w.weekly)}/><ResultCard label="Estimated annual gross pay" value={money(w.annual)} detail={money(w.monthly)+' average per month'}/></div>:<ToolNotice error>Enter a valid rate, hours from 0 to 168, multiplier of at least 1 and paid weeks from 1 to 52.</ToolNotice>):(s?<div className="grid gap-3 sm:grid-cols-3"><ResultCard label="Effective hourly rate" value={money(s.hourly)}/><ResultCard label="Weekly gross equivalent" value={money(s.weekly)}/><ResultCard label="Average monthly gross" value={money(s.monthly)}/></div>:<ToolNotice error>Enter a non-negative annual salary and positive working hours and weeks.</ToolNotice>)}
 <ToolNotice>Illustrative gross-pay model. The threshold and multiplier are editable assumptions, not a determination of legal overtime eligibility. The calculator excludes deductions, taxes, holidays and special pay rules. Confirm your actual employment terms and applicable rules.</ToolNotice>
 </div>;
}
