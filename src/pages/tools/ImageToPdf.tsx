import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Select,Input } from '@/components/ui/FormControls';
import { ToolNotice,ResultCard } from '@/components/ui/ToolOutput';
import { imagesToPdf,type PdfPageSize,type PdfOrientation } from '@/lib/imagePdf';
import { downloadBlob } from '@/lib/download';

export function ImageToPdf(){
 const [files,setFiles]=useState<File[]>([]),[size,setSize]=useState<PdfPageSize>('a4'),[orientation,setOrientation]=useState<PdfOrientation>('auto'),[margin,setMargin]=useState('24'),[result,setResult]=useState<Blob|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const reset=()=>{setResult(null);setError('')};
 function move(index:number,shift:number){reset();setFiles(old=>{const next=[...old];[next[index],next[index+shift]]=[next[index+shift],next[index]];return next})}
 async function create(){
  reset();
  if(!files.length||files.length>15||files.reduce((n,f)=>n+f.size,0)>40*1024*1024){setError('Choose 1–15 images totaling no more than 40 MB.');return}
  if(files.some(f=>!['image/png','image/jpeg'].includes(f.type))){setError('Choose supported JPEG or PNG images only.');return}
  const m=Number(margin);
  if(!margin.trim()||!Number.isFinite(m)||m<0||m>72){setError('Choose a margin between 0 and 72 points.');return}
  setBusy(true);
  try{
    const images=await Promise.all(files.map(async f=>({bytes:new Uint8Array(await f.arrayBuffer()),type:f.type as 'image/png'|'image/jpeg'})));
    const bytes=await imagesToPdf(images,size,orientation,m);
    setResult(new Blob([new Uint8Array(bytes)],{type:'application/pdf'}));
  }catch(e){setError(e instanceof Error&&/dimension|margin|select/i.test(e.message)?e.message:'Could not convert these images. Check that each JPEG or PNG can be opened normally.')}
  finally{setBusy(false)}
 }
 return <div className="space-y-5"><label className="block rounded-xl border-2 border-dashed border-primary-200 bg-primary-50 p-5"><span className="font-semibold">Select JPEG or PNG images (1–15)</span><input className="mt-3 block w-full text-sm" type="file" multiple accept="image/jpeg,image/png" disabled={busy} onChange={e=>{reset();setFiles(Array.from(e.target.files||[]))}}/></label>{files.length>0&&<ol className="space-y-2">{files.map((f,i)=><li key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 p-3"><span className="min-w-0 break-all text-sm"><strong>{i+1}.</strong> {f.name} · {(f.size/1024/1024).toFixed(2)} MB</span><div className="flex gap-1"><Button variant="secondary" aria-label={'Move image '+(i+1)+' up'} disabled={busy||i===0} onClick={()=>move(i,-1)}>↑</Button><Button variant="secondary" aria-label={'Move image '+(i+1)+' down'} disabled={busy||i===files.length-1} onClick={()=>move(i,1)}>↓</Button></div></li>)}</ol>}<div className="grid gap-4 sm:grid-cols-2"><Select id="image-pdf-size" label="Page size" value={size} disabled={busy} onChange={e=>{reset();setSize(e.target.value as PdfPageSize)}}><option value="a4">A4</option><option value="letter">US Letter</option><option value="image">Fit page to image</option></Select><Select id="image-pdf-orientation" label="Page orientation" value={orientation} disabled={busy||size==='image'} onChange={e=>{reset();setOrientation(e.target.value as PdfOrientation)}}><option value="auto">Match each image</option><option value="portrait">Portrait</option><option value="landscape">Landscape</option></Select><Input id="image-pdf-margin" label="Margins (points)" type="number" min="0" max="72" step="1" value={margin} disabled={busy} onChange={e=>{reset();setMargin(e.target.value)}}/></div><Button disabled={!files.length||busy} onClick={create}>{busy?'Creating PDF…':'Create PDF'}</Button>{error&&<ToolNotice error>{error}</ToolNotice>}{result&&<div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"><ResultCard label="PDF pages" value={files.length} detail={(result.size/1024/1024).toFixed(2)+' MB'}/><Button onClick={()=>downloadBlob(result,'habari-images.pdf')}>Download PDF</Button></div>}<ToolNotice>One image per page in your selected order. Images are embedded locally; this is not OCR, a scan enhancement tool or a guarantee that photo metadata is removed. JPEG rotation metadata may not be applied; inspect the PDF before sharing. Limits: 15 files, 40 MB total, 40 megapixels each.</ToolNotice></div>;
}
