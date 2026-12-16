import { useState } from 'react';
import { Input } from '@/components/ui/FormControls';
import { Button } from '@/components/ui/Button';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolNotice,ResultCard } from '@/components/ui/ToolOutput';
import { dateDifference,buildUtmLink,type UtmFields } from '@/lib/expandedTools';

export function DateDifferenceCalculator(){
 const [start,setStart]=useState('2026-01-05'),[end,setEnd]=useState('2026-01-12'),[inclusive,setInclusive]=useState(false);
 const result=dateDifference(start,end,inclusive);
 return <div className="space-y-5"><div className="grid gap-4 sm:grid-cols-2"><Input id="date-start" label="Start date" type="date" value={start} onChange={e=>setStart(e.target.value)}/><Input id="date-end" label="End date" type="date" value={end} onChange={e=>setEnd(e.target.value)}/></div><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={inclusive} onChange={e=>setInclusive(e.target.checked)}/>Include the end date</label><Button variant="secondary" onClick={()=>{setStart(end);setEnd(start)}}>Swap dates</Button>{result?<><div className="grid gap-3 sm:grid-cols-2"><ResultCard label="Calendar days" value={result.days} detail={result.weeks+' weeks, '+result.remainingDays+' days'}/><ResultCard label="Weekdays (Monday–Friday)" value={result.weekdays}/><ResultCard label="Weekend days" value={result.weekendDays}/></div></>:<ToolNotice error>Choose valid dates and an end date on or after the start date.</ToolNotice>}<ToolNotice>The start date is included; the end date is excluded unless selected. Counts use calendar dates without time-zone or daylight-saving offsets. Weekdays do not exclude public holidays or local closures.</ToolNotice></div>;
}
export function UtmLinkBuilder(){
 const [base,setBase]=useState('https://habari.uk/'),[fields,setFields]=useState<UtmFields>({source:'newsletter',medium:'email',campaign:'winter-update',term:'',content:''}),[output,setOutput]=useState(''),[error,setError]=useState('');
 const clear=()=>{setOutput('');setError('')};
 const update=(key:keyof UtmFields,value:string)=>{clear();setFields(old=>({...old,[key]:value}))};
 function make(){clear();try{setOutput(buildUtmLink(base,fields))}catch(e){setError(e instanceof Error?e.message:'Could not create this link.')}}
 return <div className="space-y-5"><Input id="utm-base" label="Destination URL" type="url" value={base} maxLength={4000} onChange={e=>{clear();setBase(e.target.value)}}/><div className="grid gap-4 sm:grid-cols-2">{([['source','Campaign source'],['medium','Campaign medium'],['campaign','Campaign name'],['term','Campaign term (optional)'],['content','Campaign content (optional)']] as const).map(([key,label])=><Input key={key} id={'utm-'+key} label={label} value={fields[key]} maxLength={250} onChange={e=>update(key,e.target.value)}/>)}</div><Button onClick={make}>Build campaign link</Button>{error&&<ToolNotice error>{error}</ToolNotice>}{output&&<section className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"><h2 className="font-bold">Campaign URL</h2><p className="break-all rounded-lg bg-white p-4 text-sm">{output}</p><CopyButton label="Copy campaign link" text={output}/></section>}<ToolNotice>Existing non-UTM query parameters and URL fragments remain. Entering a value replaces that UTM parameter; blank optional fields remove the matching parameter. A UTM link does not collect analytics itself. Use consistent campaign names and never put personal data or secret tokens in URLs.</ToolNotice></div>;
}
