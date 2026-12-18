import {useEffect,useRef,useState,type KeyboardEvent,type PointerEvent} from 'react';
import {ArrowDown,ArrowLeft,ArrowRight,ArrowUp} from 'lucide-react';
import {chaseMove,initialChase,initialTrail,trailMove,trailDelay,trailSwipe,readTrailScores,recordTrailScore,TRAIL_LEVELS,TRAIL_BEST_KEY,type TrailLevel,type Direction} from '@/lib/boardGames';
const directionKeys:Record<string,Direction>={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
const action='rounded-xl bg-slate-900 px-4 py-2.5 font-bold text-white focus-visible:ring-2 focus-visible:ring-indigo-400';
const secondary='rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800';
function handleKeys(event:KeyboardEvent,move:(d:Direction)=>void){const d=directionKeys[event.key]??directionKeys[event.key.toLowerCase()];if(d){event.preventDefault();move(d);}}
function DirectionPad({onMove,disabled=false}:{onMove:(d:Direction)=>void;disabled?:boolean}){
 const styles='flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-900 shadow-sm hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-40 touch-manipulation';
 return <div aria-label="Direction controls" className="mx-auto grid w-fit grid-cols-3 gap-1.5"><span/><button type="button" className={styles} disabled={disabled} aria-label="Move up" onClick={()=>onMove('up')}><ArrowUp size={22}/></button><span/><button type="button" className={styles} disabled={disabled} aria-label="Move left" onClick={()=>onMove('left')}><ArrowLeft size={22}/></button><button type="button" className={styles} disabled={disabled} aria-label="Move down" onClick={()=>onMove('down')}><ArrowDown size={22}/></button><button type="button" className={styles} disabled={disabled} aria-label="Move right" onClick={()=>onMove('right')}><ArrowRight size={22}/></button></div>;
}
export function ChaseGame(){
 const [game,setGame]=useState(initialChase);
 const move=(d:Direction)=>setGame(prev=>chaseMove(prev,d));
 return <div className="mx-auto max-w-md space-y-4"><div className="flex items-center justify-between gap-3"><div className="text-sm font-semibold text-slate-500">Crystals collected <span className="block text-3xl font-black text-slate-900">{game.score}</span></div><div className="text-right text-sm font-semibold text-slate-500">Moves <span className="block text-3xl font-black text-slate-900">{game.steps}</span></div></div><div className="rounded-xl bg-indigo-100 p-3 text-sm font-bold text-indigo-950" role="status">{game.over?'Caught! Final score: '+game.score:game.score>=5?'Challenge mode — the chaser moves every turn':'Collect gold crystals while the chaser moves every second turn'}</div>
 <div className="grid grid-cols-8 gap-1 rounded-2xl bg-[#18274b] p-2 shadow-lg focus-visible:ring-4 focus-visible:ring-cyan-400" role="group" aria-label="Chase arena, use arrow keys" tabIndex={0} onKeyDown={e=>handleKeys(e,move)}>{Array.from({length:64},(_,i)=><div key={i} aria-label={i===game.player&&game.over?'Player caught':i===game.player?'Player':i===game.hunter?'Chaser':i===game.gem?'Crystal':'Empty'} className={'relative flex aspect-square items-center justify-center rounded-md '+(i===game.player&&game.over?'bg-rose-400 ring-2 ring-white':i===game.player?'bg-cyan-300':i===game.hunter?'bg-rose-400':i===game.gem?'bg-amber-300':'bg-[#263759]')}><span aria-hidden="true" className="text-lg font-black text-slate-950 sm:text-2xl">{i===game.player&&game.over?'×':i===game.player?'●':i===game.hunter?'✦':i===game.gem?'◆':''}</span></div>)}</div><div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-600"><span>● You</span><span>✦ Chaser</span><span>◆ Crystal</span></div><DirectionPad onMove={move} disabled={game.over}/><button type="button" className={action+' w-full'} onClick={()=>setGame(initialChase())}>New game</button><p className="text-sm text-slate-600">Use the arrow buttons or focus the arena and use arrow keys or WASD. There is no time limit: plan your next step.</p></div>;
}
export function TrailGarden(){
 const [game,setGame]=useState(initialTrail),[running,setRunning]=useState(false),[started,setStarted]=useState(false);
 const [level,setLevel]=useState<TrailLevel>('medium');
 const [best,setBest]=useState(()=>{try{return readTrailScores(window.localStorage.getItem(TRAIL_BEST_KEY));}catch{return readTrailScores(null);}});
 const requested=useRef<Direction>('right');
 const swipe=useRef<{x:number;y:number;id:number}|null>(null);
 const boardRef=useRef<HTMLDivElement>(null);
 const active=running&&!game.over&&!game.won;
 const delay=trailDelay(level,game.score);
 useEffect(()=>{if(!active)return;const timer=window.setInterval(()=>setGame(prev=>trailMove(prev,requested.current)),delay);return()=>clearInterval(timer);},[active,delay]);
 useEffect(()=>{function hidden(){if(document.hidden)setRunning(false);}document.addEventListener('visibilitychange',hidden);return()=>document.removeEventListener('visibilitychange',hidden);},[]);
 useEffect(()=>{setBest(previous=>recordTrailScore(previous,level,game.score));},[level,game.score]);
 useEffect(()=>{try{window.localStorage.setItem(TRAIL_BEST_KEY,JSON.stringify(best));}catch{/* Scores remain available for this visit. */}},[best]);
 function start(){requested.current='right';setGame(initialTrail());setStarted(true);setRunning(true);boardRef.current?.focus({preventScroll:true});}
 function changeLevel(value:TrailLevel){if(value===level)return;requested.current='right';setRunning(false);setStarted(false);setGame(initialTrail());setLevel(value);}
 function move(d:Direction){if(active)requested.current=d;}
 function pointerDown(event:PointerEvent<HTMLDivElement>){
  if(!active||!event.isPrimary||event.pointerType==='mouse')return;
  swipe.current={x:event.clientX,y:event.clientY,id:event.pointerId};
  // Pointer capture keeps a swipe valid if the finger crosses the board edge.
  try{event.currentTarget.setPointerCapture(event.pointerId);}catch{/* Some synthetic pointer events cannot be captured. */}
 }
 function pointerUp(event:PointerEvent<HTMLDivElement>){
  const origin=swipe.current;if(!origin||origin.id!==event.pointerId)return;
  swipe.current=null;const direction=trailSwipe(event.clientX-origin.x,event.clientY-origin.y);if(direction)move(direction);
 }
 const status=game.won?'Garden complete!':game.over?'Game over':active?'Growing…':'Paused / ready';
 return <div className="mx-auto max-w-lg space-y-4">
   <div className="rounded-2xl border border-[var(--habari-line)] bg-[var(--habari-wash)] p-4">
    <label htmlFor="snake-level" className="block text-sm font-bold text-slate-800">Difficulty</label>
    <select id="snake-level" value={level} onChange={event=>changeLevel(event.target.value as TrailLevel)} className="mt-2 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base font-semibold text-slate-900">
     {Object.entries(TRAIL_LEVELS).map(([key,config])=><option key={key} value={key}>{config.label}</option>)}
    </select>
    <p className="mt-2 text-xs leading-5 text-slate-600">Higher difficulty means a faster snake. Changing difficulty resets the current round; your best score for each level stays saved on this device.</p>
   </div>
   <div className="grid grid-cols-3 gap-2">
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-2.5"><p className="text-xs font-semibold text-slate-600">Orbs collected</p><p data-testid="snake-score" className="mt-1 text-2xl font-black tabular-nums text-emerald-800 sm:text-3xl">{game.score}</p></div>
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-2.5"><p className="text-xs font-semibold text-slate-600">Best score</p><p data-testid="snake-best" className="mt-1 text-2xl font-black tabular-nums text-slate-900 sm:text-3xl">{Math.max(best[level],game.score)}</p></div>
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-2.5"><p className="text-xs font-semibold text-slate-600">Speed</p><p className="mt-1 text-xl font-black tabular-nums text-slate-900">{(1000/delay).toFixed(1)}</p><p className="text-[10px] text-slate-600">cells/sec</p></div>
   </div>
   <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"><span>{TRAIL_LEVELS[level].label} · 14 × 14 board</span><span role="status" aria-live="polite">{status}</span></div>
   <div ref={boardRef} data-testid="snake-board" data-direction={game.direction} data-delay={delay} data-head={game.body[0]}
    className="grid touch-none select-none grid-cols-[repeat(14,minmax(0,1fr))] gap-px rounded-2xl border-4 border-[#174036] bg-[#143d36] p-1.5 shadow-inner focus-visible:ring-4 focus-visible:ring-emerald-300"
    role="group" aria-label="HABARI Snake board, use arrow keys or swipe" tabIndex={0}
    onKeyDown={event=>{if(event.key===' '&&started&&!game.over&&!game.won){event.preventDefault();setRunning(value=>!value);}else handleKeys(event,move);}}
    onPointerDown={pointerDown} onPointerUp={pointerUp} onPointerCancel={()=>{swipe.current=null;}} onLostPointerCapture={()=>{swipe.current=null;}}>
    {Array.from({length:196},(_,i)=><div key={i} aria-hidden="true" className={'relative flex aspect-square items-center justify-center rounded-[3px] '+(i===game.body[0]?'bg-white ring-1 ring-emerald-950':game.body.includes(i)?'bg-emerald-400':i===game.fruit?'bg-[#1d5146]':'bg-[#1d5146]')}>{i===game.fruit&&<span className="h-[65%] w-[65%] rounded-full bg-amber-300 ring-1 ring-amber-100"/>}{i===game.body[0]&&<span className="h-[28%] w-[28%] rounded-full bg-emerald-950"/>}</div>)}
   </div>
   <div className="flex flex-wrap gap-2"><button type="button" className="habari-primary-action flex-1 rounded-xl px-4 py-3 font-bold text-white" onClick={start}>{active||game.over||game.won?'New game':'Start new game'}</button><button type="button" className={secondary+' flex-1 disabled:opacity-40'} disabled={!started||game.over||game.won} onClick={()=>{setRunning(value=>!value);boardRef.current?.focus({preventScroll:true});}}>{active?'Pause':'Resume'}</button></div>
   <DirectionPad onMove={move} disabled={!active}/>
   <p className="text-sm leading-relaxed text-slate-600">Guide your growing snake to the golden orbs. Avoid the boundary and your own trail. Use arrow keys or WASD, swipe on the board, or use the direction buttons. Press Space while the board is focused to pause or resume. The game pauses if you switch tabs.</p>
 </div>;
}
export function ReactionGame(){
 const [phase,setPhase]=useState<'idle'|'wait'|'ready'|'early'|'done'>('idle');
 const [values,setValues]=useState<number[]>([]);
 const start=useRef(0),timer=useRef<number|undefined>(undefined);
 useEffect(()=>()=>window.clearTimeout(timer.current),[]);
 useEffect(()=>{function hidden(){if(document.hidden){window.clearTimeout(timer.current);setPhase('idle');}}document.addEventListener('visibilitychange',hidden);return()=>document.removeEventListener('visibilitychange',hidden);},[]);
 function press(){if(phase==='wait'){window.clearTimeout(timer.current);setPhase('early');return;}if(phase==='ready'){setValues(v=>[...v,Math.round(performance.now()-start.current)].slice(-10));setPhase('done');return;}setPhase('wait');timer.current=window.setTimeout(()=>{start.current=performance.now();setPhase('ready');},1000+Math.random()*2500);}
 const last=values[values.length-1];
 return <div className="mx-auto max-w-lg space-y-5"><button type="button" aria-live="polite" onClick={press} className={'flex min-h-[210px] w-full flex-col items-center justify-center gap-3 rounded-3xl p-6 text-center text-white shadow-xl focus-visible:ring-4 focus-visible:ring-indigo-400 '+(phase==='ready'?'bg-emerald-700':phase==='wait'?'bg-rose-800':phase==='early'?'bg-amber-800':'bg-indigo-950')}><span className="text-3xl font-black">{phase==='ready'?'Tap now!':phase==='wait'?'Wait for green…':phase==='early'?'Too soon!':phase==='done'?last+' ms':'Start reaction test'}</span><span className="text-sm font-medium">{phase==='ready'?'Press immediately':phase==='wait'?'Do not tap yet':phase==='early'?'Tap to try again':phase==='done'?'Tap for another round':'Tap or use Enter/Space'}</span></button><div className="grid grid-cols-3 gap-2 text-center">{[['Last',last],['Best',values.length?Math.min(...values):undefined],['Average',values.length?Math.round(values.reduce((a,b)=>a+b,0)/values.length):undefined]].map(([label,value])=><div key={label} className="rounded-xl border border-slate-200 p-3"><p className="text-xs font-bold text-slate-600">{label}</p><p className="mt-1 text-xl font-black text-slate-900">{value===undefined?'—':value+' ms'}</p></div>)}</div><button type="button" className={secondary+' w-full'} onClick={()=>{window.clearTimeout(timer.current);setPhase('idle');setValues([]);}}>Reset scores</button><p className="text-sm text-slate-600">Scores use the last 10 valid rounds. Browser, display and input latency affect timing; this is a game, not a clinical assessment.</p></div>;
}
