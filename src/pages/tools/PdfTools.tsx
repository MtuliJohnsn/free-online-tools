import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input,Select } from '@/components/ui/FormControls';
import { ToolNotice,ResultCard } from '@/components/ui/ToolOutput';
import { downloadBlob } from '@/lib/download';
import { processPdfs,type PdfMode } from '@/lib/pdfTools';
export function PdfTools(){
 const [mode,setMode]=useState<PdfMode>('merge'),[files,setFiles]=useState<File[]>([]),[selection,setSelection]=useState('all'),[angle,setAngle]=useState('90'),[busy,setBusy]=useState(false),[error,setError]=useState(''),[result,setResult]=useState<{blob:Blob,pages:number}|null>(null);
 function resetOutput(){setResult(null);setError('')}
 function move(i:number,delta:number){resetOutput();setFiles(old=>{const copy=[...old];[copy[i],copy[i+delta]]=[copy[i+delta],copy[i]];return copy})}
 async function run(){resetOutput();setBusy(true);try{
  if(!files.length||files.length>10||files.reduce((n,f)=>n+f.size,0)>50*1024*1024)throw Error('Choose up to 10 PDF files totaling 50 MB or less.');
  const bytes=await Promise.all(files.map(async f=>new Uint8Array(await f.arrayBuffer())));
  const output=await processPdfs(bytes,mode,selection,Number(angle));
  setResult({blob:new Blob([new Uint8Array(output.bytes)],{type:'application/pdf'}),pages:output.pages});
 }catch(e){setError(e instanceof Error&&/Choose|page|range|operation|rotation|password|encrypted/i.test(e.message)?e.message:'Could not process this PDF. It may be damaged, encrypted or unsupported. Try a different unencrypted file.')}finally{setBusy(false)}}
 return <div className="space-y-6"><Select id="pdf-mode" label="PDF operation" value={mode} disabled={busy} onChange={e=>{resetOutput();setMode(e.target.value as PdfMode);setFiles([]);setSelection('all')}}><option value="merge">Merge PDFs</option><option value="extract">Extract selected pages (split)</option><option value="rotate">Rotate selected pages</option></Select>
 <label className="block rounded-xl border-2 border-dashed border-primary-200 bg-primary-50 p-5"><span className="font-semibold">{mode==='merge'?'Select PDF files in merge order':'Select one PDF file'}</span><input key={mode} type="file" className="mt-3 block w-full text-sm" accept="application/pdf,.pdf" multiple={mode==='merge'} disabled={busy} onChange={e=>{resetOutput();setFiles(Array.from(e.target.files||[]))}}/></label>
 {files.length>0&&<ol className="space-y-2">{files.map((file,i)=><li key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 p-3"><span className="min-w-0 break-all text-sm"><strong>{i+1}.</strong> {file.name} · {(file.size/1024/1024).toFixed(2)} MB</span>{mode==='merge'&&<div className="flex gap-1"><Button variant="secondary" aria-label={'Move file '+(i+1)+' up'} disabled={busy||i===0} onClick={()=>move(i,-1)}>↑</Button><Button variant="secondary" aria-label={'Move file '+(i+1)+' down'} disabled={busy||i===files.length-1} onClick={()=>move(i,1)}>↓</Button></div>}</li>)}</ol>}
 {mode!=='merge'&&<Input id="pdf-pages" label="Page numbers" hint="Use all, or enter pages such as 1, 3-5. Page numbering starts at 1." value={selection} disabled={busy} onChange={e=>{resetOutput();setSelection(e.target.value)}}/>}
 {mode==='rotate'&&<Select id="pdf-angle" label="Clockwise rotation" value={angle} disabled={busy} onChange={e=>{resetOutput();setAngle(e.target.value)}}>{[90,180,270].map(v=><option key={v}>{v}</option>)}</Select>}
 <Button disabled={busy||!files.length||mode==='merge'&&files.length<2} onClick={run}>{busy?'Processing PDF…':mode==='merge'?'Merge PDFs':mode==='extract'?'Extract pages':'Rotate pages'}</Button>{error&&<ToolNotice error>{error}</ToolNotice>}
 {result&&<div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5"><ResultCard label="Output pages" value={result.pages}/><Button onClick={()=>downloadBlob(result.blob,'habari-'+mode+'.pdf')}>Download PDF</Button></div>}
 <ToolNotice>Files stay in your browser. Use standard unencrypted PDFs, up to 10 files, 50 MB and 500 total pages. This is not OCR or secure redaction. Copying or rotating pages may change bookmarks, interactive forms or invalidate digital signatures; inspect the output before use.</ToolNotice></div>;
}
