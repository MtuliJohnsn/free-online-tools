import {useEffect,useRef,useState,type PointerEvent} from 'react';
const primary='min-h-11 rounded-xl bg-indigo-700 px-5 py-2.5 font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700';
const secondary='min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700';
const field='w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200';
const label='block text-sm font-semibold text-slate-800';
function download(filename:string,blob:Blob){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);}
function png(canvas:HTMLCanvasElement):Promise<Blob>{return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Could not export image.')),'image/png'));}
function decodeImage(file:File):Promise<HTMLImageElement>{return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),image=new window.Image();image.onload=()=>{URL.revokeObjectURL(url);resolve(image);};image.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Could not decode '+file.name));};image.src=url;});}
export function PhotoCollageMaker(){
  const [files,setFiles]=useState<File[]>([]),[layout,setLayout]=useState<'grid'|'strip'>('grid'),[gap,setGap]=useState('16'),[background,setBackground]=useState('#ffffff'),[preview,setPreview]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
  const output=useRef<Blob|null>(null),urlRef=useRef(''),mounted=useRef(true);
  useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;if(urlRef.current)URL.revokeObjectURL(urlRef.current);};},[]);
  function invalidate(){if(urlRef.current)URL.revokeObjectURL(urlRef.current);urlRef.current='';output.current=null;setPreview('');}
  async function generate(){
    if(files.length<2||files.length>6)return;setBusy(true);invalidate();setMessage('');
    try{
      const canvas=document.createElement('canvas');const cols=layout==='strip'?files.length:Math.min(2,files.length),rows=Math.ceil(files.length/cols);
      canvas.width=1200;canvas.height=layout==='strip'?600:rows*600;
      const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas is unavailable.');
      ctx.fillStyle=background;ctx.fillRect(0,0,canvas.width,canvas.height);
      const g=Number(gap),w=(canvas.width-g*(cols+1))/cols,h=(canvas.height-g*(rows+1))/rows;
      for(let i=0;i<files.length;i++){
        const image=await decodeImage(files[i]);
        if(!mounted.current)return;
        if(!image.naturalWidth||!image.naturalHeight||image.naturalWidth*image.naturalHeight>40000000)throw new Error('Choose images smaller than 40 megapixels.');
        const scale=Math.max(w/image.naturalWidth,h/image.naturalHeight);
        const cropW=w/scale,cropH=h/scale,x=g+(i%cols)*(w+g),y=g+Math.floor(i/cols)*(h+g);
        ctx.drawImage(image,(image.naturalWidth-cropW)/2,(image.naturalHeight-cropH)/2,cropW,cropH,x,y,w,h);
      }
      const blob=await png(canvas);if(!mounted.current)return;output.current=blob;urlRef.current=URL.createObjectURL(blob);setPreview(urlRef.current);setMessage('Collage ready: '+canvas.width+' × '+canvas.height+' pixels.');
    }catch(error){if(mounted.current)setMessage(error instanceof Error?error.message:'Could not create your collage.');}finally{if(mounted.current)setBusy(false);}
  }
  return <div className="mx-auto max-w-3xl space-y-5">
    <p className="text-slate-600">Combine 2–6 local photos into a single PNG collage. Choose the layout, spacing and background.</p>
    <label className={label}>Choose photos<input className={field+' mt-1'} type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={busy} onChange={e=>{const next=Array.from(e.target.files??[]);e.target.value='';invalidate();if(next.length<2||next.length>6||next.some(file=>!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>15*1024*1024||file.size===0)){setFiles([]);setMessage('Choose 2–6 JPG, PNG or WebP photos, each up to 15 MB.');}else{setFiles(next);setMessage('Photos ready.');}}}/></label>
    {files.length>0&&<ol className="list-decimal space-y-1 pl-6 text-sm text-slate-700">{files.map((file,index)=><li key={index} className="break-words">{file.name}</li>)}</ol>}
    <div className="grid gap-3 sm:grid-cols-3">
      <label className={label}>Layout<select className={field+' mt-1'} value={layout} disabled={busy} onChange={e=>{setLayout(e.target.value as 'grid'|'strip');invalidate();}}><option value="grid">Two-column grid</option><option value="strip">Horizontal strip</option></select></label>
      <label className={label}>Spacing<select className={field+' mt-1'} value={gap} disabled={busy} onChange={e=>{setGap(e.target.value);invalidate();}}><option value="0">None</option><option value="8">Small</option><option value="16">Medium</option><option value="32">Large</option></select></label>
      <label className={label}>Background<input className="mt-1 h-12 w-full cursor-pointer rounded-xl border border-slate-300 p-1" type="color" value={background} disabled={busy} onChange={e=>{setBackground(e.target.value);invalidate();}}/></label>
    </div><button type="button" className={primary} disabled={busy||files.length<2} onClick={()=>void generate()}>Create collage</button>
    <p role="status" className="text-sm text-slate-700">{busy?'Preparing collage locally…':message}</p>
    {preview&&<div className="space-y-3"><img src={preview} alt="Generated photo collage" className="mx-auto max-h-[700px] max-w-full rounded-xl border border-slate-200 object-contain"/><button type="button" className={primary} onClick={()=>{if(output.current)download('habari-photo-collage.png',output.current);}}>Download PNG</button></div>}
    <p className="text-sm text-slate-600">Photos are center-cropped to fit the selected cells; order follows the selected files. Export is a new PNG, not an edit to original files. No photo uploads or cloud saving.</p>
  </div>;
}
type Point={x:number;y:number};type Stroke={color:string;width:number;points:Point[]};
export function SignatureMaker(){
  const [mode,setMode]=useState<'draw'|'type'>('draw'),[typed,setTyped]=useState(''),[color,setColor]=useState('#172033'),[width,setWidth]=useState('5'),[hasDrawing,setHasDrawing]=useState(false),[message,setMessage]=useState('');
  const canvasRef=useRef<HTMLCanvasElement>(null),strokes=useRef<Stroke[]>([]),active=useRef<number|null>(null);
  function redraw(){const canvas=canvasRef.current,ctx=canvas?.getContext('2d');if(!canvas||!ctx)return;ctx.clearRect(0,0,canvas.width,canvas.height);
    if(mode==='type'){if(!typed.trim())return;ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='italic 96px cursive';const measured=ctx.measureText(typed.trim()).width;if(measured>840)ctx.font='italic '+(96*840/measured)+'px cursive';ctx.fillText(typed.trim(),450,150);return;}
    for(const stroke of strokes.current){if(!stroke.points.length)continue;ctx.strokeStyle=stroke.color;ctx.fillStyle=stroke.color;ctx.lineWidth=stroke.width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(stroke.points[0].x,stroke.points[0].y);for(const p of stroke.points.slice(1))ctx.lineTo(p.x,p.y);if(stroke.points.length===1){ctx.arc(stroke.points[0].x,stroke.points[0].y,stroke.width/2,0,Math.PI*2);ctx.fill();}else ctx.stroke();}
  }
  useEffect(()=>{redraw();},[mode,typed,color]); // eslint-disable-line react-hooks/exhaustive-deps
  function point(e:PointerEvent<HTMLCanvasElement>){const rect=e.currentTarget.getBoundingClientRect();return {x:(e.clientX-rect.left)*900/rect.width,y:(e.clientY-rect.top)*300/rect.height};}
  function start(e:PointerEvent<HTMLCanvasElement>){if(mode!=='draw'||active.current!==null||strokes.current.length>=100)return;e.currentTarget.setPointerCapture(e.pointerId);active.current=e.pointerId;strokes.current.push({color,width:Number(width),points:[point(e)]});setHasDrawing(true);setMessage('');redraw();}
  function move(e:PointerEvent<HTMLCanvasElement>){if(active.current!==e.pointerId)return;const stroke=strokes.current[strokes.current.length-1];if(stroke&&stroke.points.length<3000){stroke.points.push(point(e));redraw();}}
  function end(e:PointerEvent<HTMLCanvasElement>){if(active.current===e.pointerId)active.current=null;}
  async function save(){if(!canvasRef.current)return;try{const blob=await png(canvasRef.current);download('habari-signature.png',blob);setMessage('PNG prepared.');}catch{setMessage('Could not create the signature image.');}}
  return <div className="mx-auto max-w-3xl space-y-5"><div className="flex gap-2"><button type="button" aria-pressed={mode==='draw'} className={mode==='draw'?primary:secondary} onClick={()=>{active.current=null;setMode('draw');}}>Draw signature</button><button type="button" aria-pressed={mode==='type'} className={mode==='type'?primary:secondary} onClick={()=>{active.current=null;setMode('type');}}>Type text</button></div>
  {mode==='type'&&<label className={label}>Signature text<input className={field+' mt-1'} value={typed} maxLength={70} onChange={e=>setTyped(e.target.value)} placeholder="Type your own name"/></label>}
  <div className="flex flex-wrap items-end gap-3"><label className={label}>Ink color<input type="color" className="mt-1 block h-12 w-24 rounded-xl border border-slate-300 p-1" value={color} onChange={e=>setColor(e.target.value)}/></label>{mode==='draw'&&<label className={label}>Stroke width<select value={width} className={field+' mt-1'} onChange={e=>setWidth(e.target.value)}><option value="3">Thin</option><option value="5">Medium</option><option value="9">Bold</option></select></label>}</div>
  <canvas ref={canvasRef} width={900} height={300} role="img" aria-label={mode==='draw'?'Signature drawing canvas; draw using a pointer or use Type text mode':'Typed signature preview'} className="block w-full touch-none rounded-xl border-2 border-dashed border-slate-400 bg-white" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}/>
  <div className="flex flex-wrap gap-2">{mode==='draw'&&<button type="button" className={secondary} disabled={!hasDrawing} onClick={()=>{active.current=null;strokes.current.pop();setHasDrawing(strokes.current.length>0);redraw();}}>Undo stroke</button>}<button type="button" className={secondary} onClick={()=>{if(mode==='draw'){active.current=null;strokes.current=[];setHasDrawing(false);redraw();}else setTyped('');setMessage('');}}>Clear</button><button type="button" className={primary} disabled={mode==='draw'?!hasDrawing:!typed.trim()} onClick={()=>void save()}>Download transparent PNG</button></div>
  <p role="status" className="text-sm text-slate-700">{message}</p><p className="text-sm text-slate-600">Draw using a mouse, touch or stylus, or enter your own text. Exported PNG has a transparent background. Use only your own authorized signature; this creates an image, not a verified electronic signing service. Nothing is saved automatically.</p>
  </div>;
}
