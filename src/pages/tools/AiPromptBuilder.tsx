import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { CopyButton } from '@/components/ui/CopyButton';
import { Input,Select,Textarea } from '@/components/ui/FormControls';
import { ToolNotice } from '@/components/ui/ToolOutput';
import { makePrompt } from '@/lib/practicalTools';
const presets={
  writing:{role:'A careful editor',task:'Rewrite a short announcement to make it clear and concise.',context:'Audience: local customers. Keep all original facts.',format:'A short paragraph followed by three bullet points.',constraints:'Use plain language. Do not invent dates, prices, or promises.',checks:'Flag any ambiguous details and state what needs verification.'},
  research:{role:'A research assistant',task:'Prepare a research brief about a topic.',context:'State the exact topic and time period here.',format:'Evidence table with claim, source, date and uncertainty.',constraints:'Prioritize primary sources. Do not invent citations.',checks:'Separate verified information from assumptions.'},
  coding:{role:'A software development assistant',task:'Implement a small feature in an existing application.',context:'Describe the stack, available files and intended behavior.',format:'Implementation plan, code changes, and test cases.',constraints:'Preserve the existing API and accessibility. Do not include secrets.',checks:'List edge cases, dependencies and limitations.'},
  business:{role:'A business planning assistant',task:'Compare two supplier offers for one product.',context:'Enter verified product, shipping and fee estimates.',format:'Side-by-side cost table and contribution calculation.',constraints:'Show assumptions; exclude unknown taxes or clearly identify them.',checks:'Check arithmetic and flag missing information.'},
  creative:{role:'A creative planning assistant',task:'Write a storyboard for a short educational video.',context:'Specify the audience and topic.',format:'Scene-by-scene visual directions, narration and captions.',constraints:'Use original visuals or rights-cleared material. Avoid misleading claims.',checks:'Confirm timing, clarity and accessibility.'}
};
export function AiPromptBuilder(){
 const [preset,setPreset]=useState<keyof typeof presets>('writing'),[values,setValues]=useState(presets.writing);
 const result=makePrompt(values);
 const update=(k:keyof typeof values,v:string)=>setValues(old=>({...old,[k]:v}));
 return <div className="space-y-6"><div className="flex flex-wrap items-end gap-3"><div className="min-w-48 flex-1"><Select id="prompt-preset" label="Starting template" value={preset} onChange={e=>setPreset(e.target.value as typeof preset)}>{Object.keys(presets).map(v=><option value={v} key={v}>{v.charAt(0).toUpperCase()+v.slice(1)}</option>)}</Select></div><Button variant="secondary" onClick={()=>setValues({...presets[preset]})}>Load template</Button><Button variant="ghost" onClick={()=>setValues({role:'',task:'',context:'',format:'',constraints:'',checks:''})}>Clear all</Button></div>
 <Input id="prompt-role" label="Role (optional)" value={values.role} maxLength={120} onChange={e=>update('role',e.target.value)}/>
 <div className="grid gap-4 sm:grid-cols-2">{([['task','Task or goal'],['context','Context and source information'],['format','Desired output format'],['constraints','Constraints and instructions'],['checks','Review and verification checks']] as const).map(([k,label])=><Textarea key={k} id={'prompt-'+k} label={label} maxLength={4000} rows={4} value={values[k]} onChange={e=>update(k,e.target.value)}/>)}</div>
 <div className="rounded-xl border border-slate-200 bg-slate-50 p-5"><h2 className="mb-3 font-bold">Your structured prompt</h2><pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-white p-4 text-sm leading-6">{result||'Enter a task to build your prompt.'}</pre><div className="mt-3"><CopyButton text={result} label="Copy prompt"/></div></div>
 <ToolNotice>This helper assembles instructions from your inputs. It does not call an AI model or produce an AI answer. Review and remove private data before pasting the result into an external service.</ToolNotice></div>;
}
