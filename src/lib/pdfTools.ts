import { PDFDocument,degrees } from 'pdf-lib';
import { parsePdfPages } from './practicalTools';
export type PdfMode='merge'|'extract'|'rotate';
export async function processPdfs(inputs:Uint8Array[],mode:PdfMode,selection='all',rotation=90) {
 if(!inputs.length||inputs.length>10||inputs.reduce((a,b)=>a+b.byteLength,0)>50*1024*1024)throw Error('Choose up to 10 PDFs totaling no more than 50 MB.');
 if(mode!=='merge'&&inputs.length!==1)throw Error('This operation requires one PDF.');
 if(mode==='rotate'&&![90,180,270].includes(rotation))throw Error('Unsupported rotation.');
 const destination=await PDFDocument.create();
 let total=0;
 for(const bytes of inputs){
   const doc=await PDFDocument.load(bytes);
   const pages=doc.getPageCount();total+=pages;if(pages<1||total>500)throw Error('Choose documents with 1–500 total pages.');
   const selected=parsePdfPages(mode==='merge'?'all':selection,pages);
   const indices=mode==='extract'?selected:Array.from({length:pages},(_,i)=>i);
   const copies=await destination.copyPages(doc,indices);
   copies.forEach((page,index)=>{
     if(mode==='rotate'&&selected.includes(indices[index]))page.setRotation(degrees(((page.getRotation().angle+rotation)%360+360)%360));
     destination.addPage(page);
   });
 }
 return {bytes:await destination.save(),pages:destination.getPageCount()};
}
