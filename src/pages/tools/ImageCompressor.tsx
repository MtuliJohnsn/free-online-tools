import { useEffect,useRef,useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input,Select } from '@/components/ui/FormControls';
import { ResultCard,ToolNotice } from '@/components/ui/ToolOutput';
import { downloadBlob } from '@/lib/download';
import { fittedImageSize } from '@/lib/practicalTools';
type Result={blob:Blob;url:string;width:number;height:number;sourceWidth:number;sourceHeight:number;name:string};
const size=(n:number)=>n>=1048576?(n/1048576).toFixed(2)+' MB':(n/1024).toFixed(1)+' KB';
export function ImageCompressor(){
 const [file,setFile]=useState<File|null>(null),[format,setFormat]=useState<'image/jpeg'|'image/webp'|'image/png'>('image/jpeg'),[quality,setQuality]=useState(80),[maxSide,setMaxSide]=useState('1600');
 const [result,setResult]=useState<Result|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const urlRef=useRef(''),mounted=useRef(true);
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;if(urlRef.current)URL.revokeObjectURL(urlRef.current)}},[]);
 const clearResult=()=>{if(urlRef.current)URL.revokeObjectURL(urlRef.current);urlRef.current='';setResult(null)};
 async function compress(){
  clearResult();setError('');
  const limit=Number(maxSide);
  if(!file||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>20*1024*1024){setError('Choose a JPEG, PNG or WebP image up to 20 MB.');return}
  if(!Number.isFinite(limit)||limit<32||limit>4096||!Number.isInteger(limit)){setError('Enter a longest-side limit from 32 to 4096 pixels.');return}
  setBusy(true);const inputUrl=URL.createObjectURL(file);
  try{
   const img=new Image();img.src=inputUrl;await img.decode();
   const sw=img.naturalWidth,sh=img.naturalHeight;const dimensions=fittedImageSize(sw,sh,limit);
   if(!dimensions)throw Error('Image dimensions are unsupported or exceed 40 megapixels.');
   const {width,height}=dimensions;
   const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Image processing is unavailable.');
   if(format==='image/jpeg'){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,width,height)}
   ctx.drawImage(img,0,0,width,height);const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Could not encode this image.')),format,quality/100));
   if(blob.type!==format)throw Error('Your browser does not support the selected export format. Try JPEG or PNG.');
   if(!mounted.current)return;const url=URL.createObjectURL(blob);urlRef.current=url;setResult({blob,url,width,height,sourceWidth:sw,sourceHeight:sh,name:file.name.replace(/\.[^.]+$/,'')+'-habari.'+({'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[format])});
  }catch(e){if(mounted.current)setError(e instanceof Error?e.message:'Could not process the image.')}
  finally{URL.revokeObjectURL(inputUrl);if(mounted.current)setBusy(false)}
 }
 return <div className="space-y-6"><label className="block rounded-xl border-2 border-dashed border-primary-200 bg-primary-50 p-5"><span className="block font-semibold">Select a JPEG, PNG or WebP image</span><input className="mt-3 block w-full text-sm" type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e=>{clearResult();setError('');setFile(e.target.files?.[0]||null)}}/>{file&&<span className="mt-2 block break-all text-sm text-slate-600">{file.name} · {size(file.size)}</span>}</label><div className="grid gap-4 sm:grid-cols-2"><Select id="img-format" label="Output format" value={format} disabled={busy} onChange={e=>{clearResult();setFormat(e.target.value as typeof format)}}><option value="image/jpeg">JPEG</option><option value="image/webp">WebP</option><option value="image/png">PNG (lossless)</option></Select><Input id="img-size" label="Longest side (pixels)" type="number" min="32" max="4096" value={maxSide} disabled={busy} onChange={e=>{clearResult();setMaxSide(e.target.value)}}/></div>
 {format!=='image/png'&&<label className="block text-sm font-semibold">Quality: {quality}%<input aria-label="Image quality" className="mt-2 block w-full accent-primary-600" type="range" min="10" max="100" value={quality} disabled={busy} onChange={e=>{clearResult();setQuality(Number(e.target.value))}}/></label>}
 <Button disabled={!file||busy} onClick={compress}>{busy?'Processing…':'Compress and resize'}</Button>{error&&<ToolNotice error>{error}</ToolNotice>}
 {result&&file&&<><div className="grid gap-3 sm:grid-cols-3"><ResultCard label="Original" value={size(file.size)} detail={result.sourceWidth+' × '+result.sourceHeight}/><ResultCard label="New file" value={size(result.blob.size)} detail={result.width+' × '+result.height}/><ResultCard label={result.blob.size<=file.size?'Size reduction':'Size increase'} value={Math.abs((1-result.blob.size/file.size)*100).toFixed(1)+'%'}/></div><div className="rounded-xl border border-slate-200 p-4"><img src={result.url} alt="Compressed image preview" className="mx-auto max-h-96 max-w-full object-contain"/><Button className="mt-4" onClick={()=>downloadBlob(result.blob,result.name)}>Download image</Button></div></>}
 <ToolNotice>Images are processed locally. JPEG replaces transparent areas with white; PNG keeps transparency and does not use a quality slider. Compression does not always produce a smaller file. Animated WebP is treated as a still image; check the preview and retain your original file.</ToolNotice></div>;
}
