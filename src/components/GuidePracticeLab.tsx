import { useState } from 'react';
import { Download, Play, RotateCcw } from 'lucide-react';
import { GUIDE_PRACTICE } from '@/lib/guidePractice';
import { Link } from '@/lib/router';

export function GuidePracticeLab({slug}:{slug:string}) {
  const lab=GUIDE_PRACTICE[slug];
  const [selected,setSelected]=useState(0);
  const [result,setResult]=useState<string|null>(null);
  const [qrImage,setQrImage]=useState<string|null>(null);
  const [running,setRunning]=useState(false);
  const [error,setError]=useState('');
  if(!lab)return null;
  const sample=lab.cases[selected];
  function choose(index:number){
    setSelected(index);setResult(null);setQrImage(null);setError('');
  }
  async function run(){
    setRunning(true);setError('');setResult(null);setQrImage(null);
    try{
      const value=sample.calculate();
      if(sample.qr){
        // Load the same QR encoder dependency on demand, not in the guide bootstrap bundle.
        const QRCode=(await import('qrcode')).default;
        const encoded=await QRCode.toDataURL(value,{width:320,margin:4,errorCorrectionLevel:'H',color:{dark:'#000000',light:'#ffffff'}});
        setQrImage(encoded);
      }
      setResult(value);
    }catch{
      setError('The example could not run. Try again or open the full tool.');
    }finally{setRunning(false);}
  }
  function download(){
    const lines=['HABARI practice worksheet',lab.title,'','Method: '+lab.method,''];
    lab.cases.forEach((item,i)=>lines.push('Case '+(i+1)+': '+item.label,'Input: '+item.input,'Expected result: '+item.expected,'Your observed result: __________________________','What did you check? ___________________________',''));
    lines.push('Interpretation: '+lab.check,'','Article: https://habari.uk/guides/'+slug,'Tool: https://habari.uk/tools/'+lab.tool);
    const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));
    const anchor=document.createElement('a');anchor.href=url;anchor.download='habari-'+slug+'-worksheet.txt';document.body.appendChild(anchor);anchor.click();anchor.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <section id="guide-practice-lab" data-guide-practice={slug} className="mt-8 scroll-mt-24 rounded-2xl border border-[var(--habari-line)] bg-[var(--habari-wash)] p-4 sm:p-6" aria-labelledby="guide-practice-heading">
    <h2 id="guide-practice-heading" className="text-xl font-bold leading-tight text-navy-900 sm:text-2xl">{lab.title}</h2>
    <p className="mt-3 text-sm leading-6 text-slate-700">{lab.method}</p>
    <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a practice example">
      {lab.cases.map((item,i)=><button key={item.label} type="button" aria-pressed={selected===i} disabled={running} onClick={()=>choose(i)} className={'min-h-11 rounded-xl border px-3 py-2 text-sm font-semibold '+(selected===i?'border-[var(--habari-accent)] bg-[var(--habari-accent)] text-white':'border-slate-300 bg-white text-slate-800 hover:border-[var(--habari-accent)]')}>{item.label}</button>)}
    </div>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4"><h3 className="text-sm font-bold text-slate-900">Sample input</h3><p data-testid="practice-input" className="mt-2 break-words whitespace-pre-wrap text-sm leading-6 text-slate-700">{sample.input}</p></div>
      <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4"><h3 className="text-sm font-bold text-slate-900">Expected result</h3><p data-testid="practice-expected" className="mt-2 break-words whitespace-pre-wrap text-sm leading-6 text-slate-700">{sample.expected}</p></div>
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
      <button type="button" disabled={running} onClick={run} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--habari-accent)] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-70"><Play size={16} aria-hidden="true"/>{running?'Running…':'Run example'}</button>
      <button type="button" disabled={running} onClick={()=>choose(selected)} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800"><RotateCcw size={16} aria-hidden="true"/>Reset</button>
      <button type="button" onClick={download} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800"><Download size={17} aria-hidden="true"/>Download worksheet</button>
    </div>
    <div aria-live="polite" className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-sm font-bold text-slate-900">Actual tool result</h3>
      {error?<p role="alert" className="mt-2 text-sm text-red-800">{error}</p>:result!==null?<><p data-testid="practice-actual" className="mt-2 break-words whitespace-pre-wrap text-sm leading-6 text-slate-900">{result}</p><p data-testid="practice-match" className={'mt-2 text-sm font-semibold '+(sample.expected===result?'text-emerald-800':'text-amber-900')}>{sample.expected===result?'Matches the expected result':'Review the difference before relying on this result'}</p></>:<p className="mt-2 text-sm text-slate-600">Run this example to compare the actual output with the expected result.</p>}
      {qrImage&&<div className="mt-4"><img src={qrImage} alt="Black-and-white QR code generated from the selected HABARI sample URL" width={320} height={320} className="h-auto max-w-full rounded-lg border border-slate-200"/><p className="mt-1 text-xs text-slate-600">Scan the code with a compatible device to verify the destination.</p></div>}
    </div>
    <p className="mt-4 text-sm leading-6 text-slate-700"><strong>How to check:</strong> {lab.check}</p>
    <Link to={'/tools/'+lab.tool} className="mt-3 inline-flex min-h-11 items-center font-semibold text-indigo-700 underline">Open the full tool</Link>
  </section>;
}
