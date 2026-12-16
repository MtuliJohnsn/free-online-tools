import { useState } from 'react';
import { Input,Select } from '@/components/ui/FormControls';
import { Button } from '@/components/ui/Button';
import { CopyButton } from '@/components/ui/CopyButton';
import { ResultCard,ToolNotice } from '@/components/ui/ToolOutput';
import { UNITS,convertUnit,type UnitCategory } from '@/lib/practicalTools';
export function UnitConverter(){
 const [category,setCategory]=useState<UnitCategory>('length'),[from,setFrom]=useState('km'),[to,setTo]=useState('mi'),[value,setValue]=useState('5');
 const units=Object.keys(UNITS[category]),result=convertUnit(value.trim()?Number(value):NaN,category,from,to);
 const resultText=result===null?'':Number(result.toPrecision(10)).toString();
 return <div className="space-y-6"><Select id="unit-category" label="Measurement" value={category} onChange={e=>{const c=e.target.value as UnitCategory;const options=Object.keys(UNITS[c]);setCategory(c);setFrom(options[0]);setTo(options[1])}}>{Object.keys(UNITS).map(k=><option value={k} key={k}>{k[0].toUpperCase()+k.slice(1)}</option>)}</Select><Input id="unit-value" label="Value to convert" value={value} type="number" step="any" onChange={e=>setValue(e.target.value)}/><div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end"><Select id="unit-from" label="From" value={from} onChange={e=>setFrom(e.target.value)}>{units.map(u=><option key={u}>{u}</option>)}</Select><Button variant="secondary" onClick={()=>{setFrom(to);setTo(from);if(resultText)setValue(resultText)}}>Swap</Button><Select id="unit-to" label="To" value={to} onChange={e=>setTo(e.target.value)}>{units.map(u=><option key={u}>{u}</option>)}</Select></div>{resultText?<div className="space-y-3"><ResultCard label="Converted value" value={resultText+' '+to} detail={value+' '+from+' → '+to}/><CopyButton text={resultText+' '+to}/></div>:<ToolNotice error>Enter a finite value. Temperatures below absolute zero cannot be converted.</ToolNotice>}<ToolNotice>Volume uses US liquid measures, not UK Imperial or dry measures. Results are rounded to ten significant digits for display. Confirm units and required precision for professional or safety-critical work.</ToolNotice></div>;
}
