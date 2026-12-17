import {useEffect,useRef,useState} from 'react';
import type {PDFDocumentLoadingTask,PDFDocumentProxy} from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {calendarDays,textStats,validateDocxArchive} from '@/lib/everydayPlus';
const primary='min-h-11 rounded-xl bg-indigo-700 px-5 py-2.5 font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700';
const secondary='min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700';
const field='w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200';
const label='block text-sm font-semibold text-slate-800';
function downloadBlob(filename:string,blob:Blob){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);}
function printWindow(title:string,write:(doc:Document,main:HTMLElement)=>void):boolean{
  const tab=window.open('','_blank');if(!tab)return false;
  tab.opener=null;const doc=tab.document;doc.title=title;doc.documentElement.lang='en';
  const style=doc.createElement('style');style.textContent='body{font:15px/1.5 system-ui,sans-serif;color:#172033;max-width:900px;margin:24px auto;padding:0 20px;overflow-wrap:anywhere}button{padding:10px 18px;cursor:pointer;margin-bottom:20px}pre{white-space:pre-wrap;font:inherit;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #808080;padding:6px;text-align:left;vertical-align:top}td{height:72px}h1{font-size:26px}@media print{body{margin:0;max-width:none;padding:0}button{display:none}td{height:68px}tr{break-inside:avoid}}@page{margin:12mm}';doc.head.append(style);
  const button=doc.createElement('button');button.textContent='Print / Save as PDF';button.addEventListener('click',()=>tab.print());doc.body.append(button);const main=doc.createElement('main');doc.body.append(main);write(doc,main);tab.focus();return true;
}
function canvasBlob(canvas:HTMLCanvasElement,type:string):Promise<Blob>{return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('The browser could not create the image.')),type,0.92));}
export function PdfToImageConverter(){
  const [name,setName]=useState(''),[pages,setPages]=useState(0),[page,setPage]=useState('1'),[format,setFormat]=useState<'image/png'|'image/jpeg'>('image/png'),[resolution,setResolution]=useState('2'),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[preview,setPreview]=useState('');
  const docRef=useRef<PDFDocumentProxy|null>(null),taskRef=useRef<PDFDocumentLoadingTask|null>(null),urlRef=useRef(''),blobRef=useRef<Blob|null>(null),exportName=useRef(''),mounted=useRef(true);
  useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;void taskRef.current?.destroy().catch(()=>undefined);if(urlRef.current)URL.revokeObjectURL(urlRef.current);};},[]);
  function clearPreview(){if(urlRef.current)URL.revokeObjectURL(urlRef.current);urlRef.current='';blobRef.current=null;setPreview('');}
  async function loadPdf(file:File){
    setBusy(true);setMessage('');clearPreview();setPages(0);setName('');setPage('1');
    try{
      if(taskRef.current)await taskRef.current.destroy();
      taskRef.current=null;docRef.current=null;
      if(file.size===0||file.size>25*1024*1024||(!file.name.toLowerCase().endsWith('.pdf')&&file.type!=='application/pdf'))throw new Error('Choose a PDF of up to 25 MB.');
      const pdfjs=await import('pdfjs-dist');
      if(!mounted.current)return;
      pdfjs.GlobalWorkerOptions.workerSrc=workerUrl;
      const data=new Uint8Array(await file.arrayBuffer());
      if(!mounted.current)return;
      const task=pdfjs.getDocument({data,cMapUrl:'/pdfjs/cmaps/',cMapPacked:true,standardFontDataUrl:'/pdfjs/standard_fonts/',wasmUrl:'/pdfjs/wasm/',iccUrl:'/pdfjs/iccs/',enableXfa:false,stopAtErrors:true,maxImageSize:16000000});
      taskRef.current=task;
      const pdf=await task.promise;
      if(!mounted.current){await task.destroy();return;}
      if(pdf.numPages>200){await task.destroy();taskRef.current=null;throw new Error('Choose a PDF with no more than 200 pages.');}
      docRef.current=pdf;setPages(pdf.numPages);setName(file.name);setMessage('PDF loaded. Choose a page and convert it.');
    }catch(error){if(mounted.current)setMessage(error instanceof Error?error.message:'Could not open this PDF.');}
    finally{if(mounted.current)setBusy(false);}
  }
  async function convert(){
    const pdf=docRef.current,n=Number(page);
    if(!pdf||!Number.isInteger(n)||n<1||n>pages)return;
    setBusy(true);setMessage('');clearPreview();
    try{
      const source=await pdf.getPage(n);
      const base=source.getViewport({scale:1});const scale=Math.min(Number(resolution),4096/Math.max(base.width,base.height),Math.sqrt(16000000/(base.width*base.height)));
      const viewport=source.getViewport({scale});
      const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.floor(viewport.width));canvas.height=Math.max(1,Math.floor(viewport.height));
      await source.render({canvas,viewport,background:'rgb(255,255,255)'}).promise;
      const blob=await canvasBlob(canvas,format);
      if(!mounted.current)return;
      blobRef.current=blob;exportName.current='habari-pdf-page-'+n+(format==='image/png'?'.png':'.jpg');
      urlRef.current=URL.createObjectURL(blob);setPreview(urlRef.current);setMessage('Page '+n+' converted ('+canvas.width+' × '+canvas.height+' pixels).');
    }catch(error){if(mounted.current)setMessage(error instanceof Error?error.message:'Could not render this page.');}
    finally{if(mounted.current)setBusy(false);}
  }
  return <div className="mx-auto max-w-3xl space-y-5">
    <p className="text-slate-600">Convert a selected PDF page to PNG or JPEG. All rendering happens locally using PDF.js and resources hosted with HABARI.</p>
    <label className={label}>Choose PDF<input className={field+' mt-2'} type="file" accept="application/pdf,.pdf" disabled={busy} onChange={e=>{const file=e.target.files?.[0];e.target.value='';if(file)void loadPdf(file);}}/></label>
    {pages>0&&<><p className="break-words text-sm text-slate-700">{name} • {pages} pages</p><div className="grid gap-3 sm:grid-cols-3">
      <label className={label}>Page number<input type="number" min={1} max={pages} step="1" className={field+' mt-1'} value={page} disabled={busy} onChange={e=>{setPage(e.target.value);clearPreview();}}/></label>
      <label className={label}>Image format<select className={field+' mt-1'} value={format} disabled={busy} onChange={e=>{setFormat(e.target.value as 'image/png'|'image/jpeg');clearPreview();}}><option value="image/png">PNG</option><option value="image/jpeg">JPEG</option></select></label>
      <label className={label}>Render scale<select className={field+' mt-1'} value={resolution} disabled={busy} onChange={e=>{setResolution(e.target.value);clearPreview();}}><option value="1">Standard (1×)</option><option value="2">High (2×)</option><option value="3">Higher (3×)</option></select></label>
    </div><button className={primary} disabled={busy||!/^\d+$/.test(page)||Number(page)<1||Number(page)>pages} onClick={()=>void convert()}>Convert selected page</button></>}
    <p role="status" className="text-sm text-slate-700">{busy?'Processing locally…':message}</p>
    {preview&&<div className="space-y-3"><img src={preview} alt="Converted PDF page preview" className="mx-auto max-h-[600px] max-w-full rounded-xl border border-slate-200 object-contain"/><button type="button" className={primary} onClick={()=>{if(blobRef.current)downloadBlob(exportName.current,blobRef.current);}}>Download image</button></div>}
    <p className="text-sm text-slate-600">Maximum 25 MB and 200 pages; convert one page at a time. Output is limited to 4096 pixels on the longest edge and 16 million pixels. Password-protected PDFs and complex or damaged content may not render. No file upload or saved history.</p>
  </div>;
}
export function WordToPdfConverter(){
  const [value,setValue]=useState(''),[name,setName]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState('');const mounted=useRef(true);
  useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
  async function read(file:File){setBusy(true);setMessage('');setValue('');setName('');
    try{
      if(!file.name.toLowerCase().endsWith('.docx')||file.size===0||file.size>15*1024*1024)throw new Error('Choose a .docx file of up to 15 MB. Old .doc files are not supported.');
      const buffer=await file.arrayBuffer();
      if(!validateDocxArchive(buffer))throw new Error('This DOCX archive is invalid, unsupported or too large when decompressed.');
      const loaded=await import('mammoth');const mammoth=loaded.default??loaded;
      const result=await mammoth.extractRawText({arrayBuffer:buffer});
      if(!result.value.trim())throw new Error('No extractable text found in this document.');
      if(result.value.length>200000)throw new Error('This document contains more than 200,000 characters. Try a smaller file.');
      if(mounted.current){setValue(result.value);setName(file.name);setMessage('Text extracted. Review it before opening the print view.');}
    }catch(error){if(mounted.current)setMessage(error instanceof Error?error.message:'Could not read the Word file.');}finally{if(mounted.current)setBusy(false);}
  }
  return <div className="mx-auto max-w-3xl space-y-5">
    <p className="text-slate-600">Extract editable text from a Word .docx document, then open a simple print view to save as PDF. Original layout, images, fonts and formatting are not preserved.</p>
    <label className={label}>Choose Word document<input className={field+' mt-2'} type="file" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" disabled={busy} onChange={e=>{const file=e.target.files?.[0];e.target.value='';if(file)void read(file);}}/></label>
    {name&&<p className="break-words text-sm text-slate-700">{name}</p>}
    <label className={label}>Extracted text / editable content<textarea className={field+' mt-1'} rows={12} maxLength={200000} disabled={busy} value={value} onChange={e=>setValue(e.target.value)} placeholder="Choose a .docx file or type text here."/></label>
    <div className="flex flex-wrap gap-2"><button className={primary} type="button" disabled={!value.trim()||busy} onClick={()=>setMessage(printWindow('Word text — print view',(doc,main)=>{const pre=doc.createElement('pre');pre.textContent=value;main.append(pre);})?'Print view opened. Select Save as PDF in the print dialog.':'Could not open print view. Allow pop-ups or download text.')}>Open print / PDF view</button><button className={secondary} type="button" disabled={!value.trim()||busy} onClick={()=>downloadBlob('habari-word-text.txt',new Blob([value],{type:'text/plain;charset=utf-8'}))}>Download text</button></div>
    <p role="status" className="text-sm text-slate-700">{busy?'Reading document locally…':message}</p><p className="text-sm text-slate-600">Supports DOCX text extraction only, not legacy DOC, exact Word page layout, images, tables as structured tables or password-protected files. PDF creation requires a browser with Save as PDF support. No file upload or stored draft.</p>
  </div>;
}
const NOTEPAD_KEY='habari.notepad.v1';
function initialNote(){try{const saved=localStorage.getItem(NOTEPAD_KEY);return saved&&saved.length<=200000?saved:'';}catch{return '';}}
export function OnlineNotepad(){
  const [note,setNote]=useState(initialNote),[message,setMessage]=useState('');const stats=textStats(note);
  return <div className="mx-auto max-w-3xl space-y-4">
    <label className={label} htmlFor="notepad-text">Your notes</label><textarea id="notepad-text" rows={14} maxLength={200000} className={field+' font-mono'} value={note} onChange={e=>{setNote(e.target.value);setMessage('');}} placeholder="Write or paste your notes here…"/>
    <div className="flex flex-wrap gap-4 text-sm text-slate-700"><span>{stats.words} words</span><span>{stats.characters} characters</span><span>{stats.lines} lines</span></div>
    <div className="flex flex-wrap gap-2"><button className={primary} type="button" onClick={()=>{try{localStorage.setItem(NOTEPAD_KEY,note);setMessage('Note saved in this browser.');}catch{setMessage('Could not save the note. Download a text copy instead.');}}}>Save note on this device</button><button className={secondary} type="button" disabled={!note} onClick={()=>downloadBlob('habari-notes.txt',new Blob([note],{type:'text/plain;charset=utf-8'}))}>Download text</button><button className={secondary} type="button" onClick={()=>{setNote('');setMessage('Open note cleared. Saved note is unchanged.');}}>Clear open note</button><button className={secondary} type="button" onClick={()=>{try{localStorage.removeItem(NOTEPAD_KEY);setMessage('Saved note removed. Open draft is unchanged.');}catch{setMessage('Could not remove saved note.');}}}>Remove saved note</button></div>
    <p role="status" className="text-sm text-slate-700">{message}</p><p className="text-sm text-slate-600">One plain-text note up to 200,000 characters. Saving is explicit, browser-local and not synced; clearing site data removes saved notes. Avoid sensitive content on shared devices.</p>
  </div>;
}
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
export function CalendarGenerator(){
  const [month,setMonth]=useState(()=>new Date().getMonth()),[year,setYear]=useState(()=>String(new Date().getFullYear())),[monday,setMonday]=useState(false),[message,setMessage]=useState('');
  const days=calendarDays(Number(year),month,monday);
  const weekdayNames=monday?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const heading=MONTHS[month]+' '+year;
  return <div className="mx-auto max-w-4xl space-y-5"><div className="grid gap-3 sm:grid-cols-3">
    <label className={label}>Month<select className={field+' mt-1'} value={month} onChange={e=>setMonth(Number(e.target.value))}>{MONTHS.map((name,index)=><option value={index} key={name}>{name}</option>)}</select></label>
    <label className={label}>Year<input className={field+' mt-1'} type="number" min="1900" max="2100" step="1" value={year} onChange={e=>setYear(e.target.value)}/></label>
    <label className={label}>Week starts<select className={field+' mt-1'} value={monday?'monday':'sunday'} onChange={e=>setMonday(e.target.value==='monday')}><option value="sunday">Sunday</option><option value="monday">Monday</option></select></label>
    </div>{days.length?<div className="overflow-hidden rounded-2xl border border-slate-200">
      <h2 className="bg-indigo-950 p-4 text-center text-xl font-bold text-white">{heading}</h2>
      <table className="w-full table-fixed text-sm"><thead><tr>{weekdayNames.map(name=><th key={name} scope="col" className="bg-slate-100 p-2 text-center text-slate-700">{name}</th>)}</tr></thead><tbody>{Array.from({length:days.length/7},(_,week)=><tr key={week}>{days.slice(week*7,week*7+7).map((day,index)=><td key={index} className={'h-14 border border-slate-200 p-2 align-top font-semibold sm:h-24 '+(day===null?'bg-slate-50':'bg-white')}>{day??''}</td>)}</tr>)}</tbody></table>
    </div>:<p role="status" className="rounded-xl bg-amber-50 p-4 text-amber-950">Enter a year from 1900 to 2100.</p>}
    <button type="button" className={primary} disabled={!days.length} onClick={()=>setMessage(printWindow(heading,(doc,main)=>{const h=doc.createElement('h1');h.textContent=heading;main.append(h);const table=doc.createElement('table');const head=table.createTHead().insertRow();weekdayNames.forEach(name=>{const th=doc.createElement('th');th.textContent=name;head.append(th);});const body=table.createTBody();for(let i=0;i<days.length;i+=7){const row=body.insertRow();for(const day of days.slice(i,i+7))row.insertCell().textContent=day===null?'':String(day);}main.append(table);})?'Print view opened.':'Could not open print view. Allow pop-ups.')}>Open print / PDF view</button><p role="status" className="text-sm text-slate-700">{message}</p><p className="text-sm text-slate-600">Create a monthly Gregorian calendar for 1900–2100 with a Sunday or Monday first column. Holidays and events are not fetched or automatically inserted.</p>
  </div>;
}
