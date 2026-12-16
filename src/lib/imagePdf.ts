import { PDFDocument } from 'pdf-lib';
export type PdfPageSize = 'a4' | 'letter' | 'image';
export type PdfOrientation = 'auto' | 'portrait' | 'landscape';
export function imagePageLayout(width:number,height:number,size:PdfPageSize,orientation:PdfOrientation,margin:number) {
  if(!Number.isFinite(width)||!Number.isFinite(height)||width<1||height<1||width*height>40_000_000||!Number.isFinite(margin)||margin<0||margin>72) throw Error('Invalid or unsupported image dimensions or margin.');
  if(size==='image') {
    const scale = Math.min(0.75, 5000 / Math.max(width,height));
    return {pageWidth:width*scale+2*margin,pageHeight:height*scale+2*margin,width:width*scale,height:height*scale,x:margin,y:margin};
  }
  const portrait=size==='a4'?[595.28,841.89]:[612,792];
  const landscape=orientation==='landscape'||orientation==='auto'&&width>height;
  const [pageWidth,pageHeight]=landscape?[portrait[1],portrait[0]]:portrait;
  const scale=Math.min((pageWidth-2*margin)/width,(pageHeight-2*margin)/height);
  return {pageWidth,pageHeight,width:width*scale,height:height*scale,x:(pageWidth-width*scale)/2,y:(pageHeight-height*scale)/2};
}
export async function imagesToPdf(images:{bytes:Uint8Array;type:'image/png'|'image/jpeg'}[],size:PdfPageSize,orientation:PdfOrientation,margin:number) {
  if(!images.length||images.length>15||images.reduce((n,i)=>n+i.bytes.length,0)>40*1024*1024)throw Error('Select 1–15 images totaling no more than 40 MB.');
  const pdf=await PDFDocument.create();
  for(const image of images){
    const embedded=image.type==='image/png'?await pdf.embedPng(image.bytes):await pdf.embedJpg(image.bytes);
    const layout=imagePageLayout(embedded.width,embedded.height,size,orientation,margin);
    const page=pdf.addPage([layout.pageWidth,layout.pageHeight]);
    page.drawImage(embedded,{x:layout.x,y:layout.y,width:layout.width,height:layout.height});
  }
  return await pdf.save();
}
