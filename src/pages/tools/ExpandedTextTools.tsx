import { useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { CopyButton } from '@/components/ui/CopyButton';
import { Textarea, Select } from '@/components/ui/FormControls';
import { ToolNotice, ResultCard } from '@/components/ui/ToolOutput';
import { cleanLines, jsonToCsv, subtitleTranscript, validateJsonl, type LineOptions } from '@/lib/expandedTools';
import { downloadText } from '@/lib/download';

function Output({label,text,name,type='text/plain;charset=utf-8'}:{label:string;text:string;name:string;type?:string}){
 return <section className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4" aria-label={label}>
  <h2 className="font-bold">{label}</h2><pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-white p-4 text-sm">{text||'(Empty result)'}</pre>
  <div className="flex flex-wrap gap-2"><CopyButton text={text}/><Button disabled={!text} onClick={()=>downloadText(text,name,type)}>Download {name.split('.').pop()?.toUpperCase()}</Button></div>
 </section>;
}
function Check({children,checked,onChange,disabled=false}:{children:ReactNode;checked:boolean;onChange:(value:boolean)=>void;disabled?:boolean}){
 return <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={checked} disabled={disabled} onChange={e=>onChange(e.target.checked)}/>{children}</label>;
}
function FileInput({label,accept,onRead,onError}:{label:string;accept:string;onRead:(text:string)=>void;onError:(message:string)=>void}){
 async function load(file:File|undefined){
  if(!file)return;
  if(file.size>1_000_000){onError('Select a text file no larger than 1 MB.');return;}
  try{onRead(await file.text())}catch{onError('Could not read this text file.')}
 }
 return <label className="block text-sm font-semibold">{label}<input className="mt-2 block w-full" type="file" accept={accept} onChange={e=>void load(e.target.files?.[0])}/></label>;
}
export function TextCleaner(){
 const [source,setSource]=useState('  Coffee  \nTea\n\nCoffee\n  Water'),[options,setOptions]=useState<LineOptions>({trim:true,blanks:true,duplicates:true,ignoreCase:false,sort:false});
 const result=cleanLines(source,options);
 const update=(key:keyof LineOptions,value:boolean)=>setOptions(old=>({...old,[key]:value}));
 return <div className="space-y-5"><Textarea id="clean-text" label="Text to clean" rows={8} value={source} maxLength={1000000} onChange={e=>setSource(e.target.value)}/><fieldset className="grid gap-3 sm:grid-cols-2"><legend className="mb-3 font-semibold">Cleanup options</legend><Check checked={options.trim} onChange={v=>update('trim',v)}>Trim leading and trailing spaces</Check><Check checked={options.blanks} onChange={v=>update('blanks',v)}>Remove blank lines</Check><Check checked={options.duplicates} onChange={v=>update('duplicates',v)}>Remove duplicate lines</Check><Check checked={options.ignoreCase} disabled={!options.duplicates} onChange={v=>update('ignoreCase',v)}>Ignore case when comparing duplicates</Check><Check checked={options.sort} onChange={v=>update('sort',v)}>Sort by character order</Check></fieldset><div className="grid gap-3 sm:grid-cols-2"><ResultCard label="Input lines" value={result.before}/><ResultCard label="Output lines" value={result.after}/></div><Output label="Cleaned text" text={result.text} name="habari-cleaned.txt"/><ToolNotice>Changes are applied in the order shown: trim, remove blanks, remove duplicates, sort. The first occurrence of a duplicate is retained. Review line-sensitive lists, code or poetry before replacing the original.</ToolNotice></div>;
}
export function JsonToCsvConverter(){
 const [source,setSource]=useState('[{"sku":"001","name":"Coffee, ground","quantity":3},{"sku":"002","name":"Tea","quantity":5}]'),[delimiter,setDelimiter]=useState(','),[result,setResult]=useState<ReturnType<typeof jsonToCsv>|null>(null),[error,setError]=useState('');
 const reset=()=>{setResult(null);setError('')};
 const onRead=(v:string)=>{reset();setSource(v)};
 function convert(){reset();try{setResult(jsonToCsv(source,delimiter))}catch(e){setError(e instanceof Error?e.message:'Conversion failed.')}}
 return <div className="space-y-5"><FileInput label="Open a JSON file (optional)" accept=".json,application/json" onRead={onRead} onError={m=>{reset();setError(m)}}/><Textarea id="json-csv-source" label="JSON array of objects" value={source} rows={9} maxLength={1000000} onChange={e=>onRead(e.target.value)}/><Select id="json-csv-delimiter" label="Delimiter" value={delimiter} onChange={e=>{reset();setDelimiter(e.target.value)}}><option value=",">Comma</option><option value=";">Semicolon</option><option value={'\t'}>Tab</option></Select><Button disabled={!source.trim()} onClick={convert}>Convert to table</Button>{error&&<ToolNotice error>{error}</ToolNotice>}{result&&<Output label={result.rows+' records · '+result.columns+' columns'} text={result.output} name={delimiter==='\t'?'habari-table.tsv':'habari-table.csv'} type={delimiter==='\t'?'text/tab-separated-values;charset=utf-8':'text/csv;charset=utf-8'}/>}<ToolNotice>All object keys become columns. Missing values and null become empty cells; nested values become compact JSON. Formula-like strings are prefixed with an apostrophe to reduce spreadsheet formula interpretation. Import identifiers as text to keep leading zeros.</ToolNotice></div>;
}
export function JsonlValidator(){
 const [source,setSource]=useState('{"messages":[{"role":"user","content":"What is 2 + 2?"},{"role":"assistant","content":"4"}]}\n{"messages":[{"role":"user","content":"Name a primary color."},{"role":"assistant","content":"Red"}]}'),[chat,setChat]=useState(true),[result,setResult]=useState<ReturnType<typeof validateJsonl>|null>(null),[error,setError]=useState('');
 const reset=()=>{setResult(null);setError('')};
 const onRead=(v:string)=>{reset();setSource(v)};
 function check(){reset();try{setResult(validateJsonl(source,chat))}catch(e){setError(e instanceof Error?e.message:'Validation failed.')}}
 return <div className="space-y-5"><FileInput label="Open a JSONL file (optional)" accept=".jsonl,.ndjson,.txt,application/x-ndjson,text/plain" onRead={onRead} onError={m=>{reset();setError(m)}}/><Textarea id="jsonl-source" label="JSON Lines dataset" rows={10} value={source} maxLength={1000000} onChange={e=>onRead(e.target.value)}/><Check checked={chat} onChange={v=>{reset();setChat(v)}}>Also validate basic text chat message structure</Check><Button disabled={!source.trim()} onClick={check}>Validate dataset</Button>{error&&<ToolNotice error>{error}</ToolNotice>}{result&&<><div className="grid gap-3 sm:grid-cols-3"><ResultCard label="Records" value={result.total}/><ResultCard label="Valid" value={result.valid}/><ResultCard label="Invalid" value={result.issues.length}/></div>{result.issues.length?<section className="rounded-xl border border-red-200 bg-red-50 p-4"><h2 className="font-bold text-red-800">Issues to correct</h2><ul className="mt-3 max-h-64 list-disc space-y-1 overflow-auto pl-5 text-sm">{result.issues.slice(0,100).map(issue=><li key={issue.line}>Line {issue.line}: {issue.message}</li>)}</ul>{result.issues.length>100&&<p className="mt-2 text-sm">First 100 issues shown. Fix and validate again.</p>}</section>:<Output label="Valid JSONL" text={result.normalized} name="habari-dataset.jsonl" type="application/x-ndjson;charset=utf-8"/>}</>}<ToolNotice>This is a syntax checker and optional basic text-chat schema check, not a provider-specific fine-tuning validator. It does not assess correctness, data rights, privacy, token limits, model quality or newer message types. Never put private or unauthorized data into a training dataset.</ToolNotice></div>;
}
export function SubtitleToTranscript(){
 const [source,setSource]=useState('1\n00:00:00,000 --> 00:00:02,000\nWelcome to our lesson.\n\n2\n00:00:02,000 --> 00:00:05,000\nToday we will learn something new.'),[drop,setDrop]=useState(true),[result,setResult]=useState<ReturnType<typeof subtitleTranscript>|null>(null),[error,setError]=useState('');
 const reset=()=>{setResult(null);setError('')};
 const onRead=(v:string)=>{reset();setSource(v)};
 function run(){reset();try{setResult(subtitleTranscript(source,drop))}catch(e){setError(e instanceof Error?e.message:'Could not read subtitles.')}}
 return <div className="space-y-5"><FileInput label="Open an SRT or VTT file (optional)" accept=".srt,.vtt,.txt,text/vtt,text/plain" onRead={onRead} onError={m=>{reset();setError(m)}}/><Textarea id="subtitle-source" label="Subtitle file contents" rows={12} value={source} maxLength={1000000} onChange={e=>onRead(e.target.value)}/><Check checked={drop} onChange={v=>{reset();setDrop(v)}}>Remove consecutive identical captions</Check><Button disabled={!source.trim()} onClick={run}>Extract transcript</Button>{error&&<ToolNotice error>{error}</ToolNotice>}{result&&<><div className="grid gap-3 sm:grid-cols-2"><ResultCard label="Subtitle cues" value={result.cues}/><ResultCard label="Transcript lines" value={result.lines}/></div><Output label="Plain-text transcript" text={result.text} name="habari-transcript.txt"/></>}<ToolNotice>Use standard SRT or WebVTT timing. This removes timing lines and common caption formatting; it does not transcribe audio, translate text, identify speakers or correct subtitle mistakes. Keep the original timestamps for editing videos.</ToolNotice></div>;
}
