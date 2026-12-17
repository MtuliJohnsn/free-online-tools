import { useState } from 'react';
import { GPA_POINTS,calculateGpa,shuffle,createSudoku,validSudokuSolution,memoryDeck,VOCABULARY } from '@/lib/everydayPlus';
const primary='min-h-11 rounded-xl bg-indigo-700 px-5 py-2.5 font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700';
const secondary='min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700';
const field='w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200';
const label='block text-sm font-semibold text-slate-800';
type Course={id:number;name:string;grade:string;credits:string};
export function GpaCalculator(){
  const [courses,setCourses]=useState<Course[]>([{id:1,name:'Course 1',grade:'A',credits:'3'},{id:2,name:'Course 2',grade:'B',credits:'3'}]);
  const valid=courses.every(c=>/^\d+(?:\.\d{1,2})?$/.test(c.credits.trim()));
  const result=valid?calculateGpa(courses.map(c=>({grade:c.grade,credits:Number(c.credits)}))):null;
  function update(id:number,key:'name'|'grade'|'credits',value:string){setCourses(previous=>previous.map(c=>c.id===id?{...c,[key]:value}:c));}
  return <div className="mx-auto max-w-3xl space-y-5">
    <p className="text-slate-600">Calculate a credit-weighted GPA using the displayed 4.0 letter-grade scale. Choose your grades and course credits.</p>
    <div className="space-y-3">{courses.map((c,index)=><div key={c.id} className="grid gap-2 rounded-2xl border border-slate-200 p-4 sm:grid-cols-[1fr_100px_100px_auto] sm:items-end">
      <label className={label}>Course {index+1}<input className={field+' mt-1'} value={c.name} maxLength={100} onChange={e=>update(c.id,'name',e.target.value)} /></label>
      <label className={label}>Grade<select aria-label={`Grade for course ${index+1}`} className={field+' mt-1'} value={c.grade} onChange={e=>update(c.id,'grade',e.target.value)}>{Object.entries(GPA_POINTS).map(([grade,point])=><option key={grade} value={grade}>{grade} ({point.toFixed(1)})</option>)}</select></label>
      <label className={label}>Credits<input aria-label={`Credits for course ${index+1}`} className={field+' mt-1'} value={c.credits} inputMode="decimal" maxLength={6} onChange={e=>update(c.id,'credits',e.target.value)}/></label>
      <button type="button" className={secondary} disabled={courses.length===1} aria-label={'Remove course '+(index+1)} onClick={()=>setCourses(previous=>previous.filter(item=>item.id!==c.id))}>Remove</button>
    </div>)}</div>
    <button type="button" className={primary} disabled={courses.length>=30} onClick={()=>setCourses(previous=>[...previous,{id:Math.max(...previous.map(c=>c.id))+1,name:'',grade:'A',credits:'3'}])}>Add course</button>
    {result?<div className="rounded-2xl bg-indigo-950 p-6 text-white" aria-live="polite"><p>Estimated GPA</p><p className="my-2 text-5xl font-bold tabular-nums">{result.gpa.toFixed(2)} / 4.00</p><p className="text-sm text-indigo-100">{result.credits.toFixed(2)} total credits • {result.points.toFixed(2)} grade points</p></div>:<p role="status" className="rounded-xl bg-amber-50 p-4 text-amber-950">Enter valid credits greater than 0 and at most 100 per course.</p>}
    <p className="text-sm text-slate-600">This calculator uses one illustrative US-style 4.0 scale, not an institution's official grading policy. It does not account for weighted honors, pass/fail, repeated courses or institutional exclusions. Verify your school's grading scale.</p>
  </div>;
}
export function VocabularyQuiz(){
  const [round,setRound]=useState(()=>shuffle(VOCABULARY).slice(0,10).map(q=>({...q,options:shuffle(q.options)})));
  const [index,setIndex]=useState(0),[selected,setSelected]=useState<string|null>(null),[score,setScore]=useState(0);
  const question=round[index];
  function restart(){setRound(shuffle(VOCABULARY).slice(0,10).map(q=>({...q,options:shuffle(q.options)})));setIndex(0);setSelected(null);setScore(0);}
  return <div className="mx-auto max-w-2xl space-y-5">
    <div className="rounded-2xl bg-indigo-950 p-6 text-white">
      <div className="flex justify-between text-sm text-indigo-200"><span>{question?'Question '+(index+1)+' of 10':'Round complete'}</span><span>{score} correct</span></div>
      <progress className="mt-3 h-2 w-full accent-indigo-300" aria-label="Quiz progress" value={index+(selected!==null?1:0)} max={10}/>
      {question?<><p className="my-7 text-2xl font-bold">{question.prompt}</p>
        <div className="grid gap-2">{question.options.map(option=><button type="button" key={option} disabled={selected!==null} onClick={()=>{setSelected(option);if(option===question.answer)setScore(s=>s+1);}} className={'rounded-xl border p-3 text-left font-semibold '+(selected===null?'border-white/40 bg-white/10 hover:bg-white/20':option===question.answer?'border-green-300 bg-green-700':option===selected?'border-rose-300 bg-rose-800':'border-white/20 bg-white/5 opacity-70')}>{option}{selected!==null&&option===question.answer?' ✓':''}</button>)}</div>
        {selected!==null&&<div className="mt-5" role="status"><p className="font-semibold">{selected===question.answer?'Correct!':'Not quite.'} {question.explanation}</p><button type="button" className="mt-4 min-h-11 rounded-xl bg-white px-5 font-semibold text-indigo-950" onClick={()=>{setIndex(i=>i+1);setSelected(null);}}>{index===9?'See score':'Next question'}</button></div>}
      </>:<div className="py-7 text-center"><p className="text-5xl font-bold">{score}/10</p><p className="mb-5 mt-2">{score*10}% correct</p><button className="rounded-xl bg-white px-5 py-3 font-bold text-indigo-950" onClick={restart}>Play again</button></div>}
    </div><p className="text-sm text-slate-600">Ten original multiple-choice questions are sampled from a built-in question set. Results are temporary and are not a formal proficiency assessment.</p>
  </div>;
}
export function Sudoku(){
  const [challenge,setChallenge]=useState(false);
  const [game,setGame]=useState(()=>createSudoku(false));
  const [entries,setEntries]=useState(()=>[...game.puzzle]);
  const [message,setMessage]=useState('');
  const [marked,setMarked]=useState<number[]>([]);
  const solved=validSudokuSolution(entries);
  function start(next:boolean){const generated=createSudoku(next);setChallenge(next);setGame(generated);setEntries([...generated.puzzle]);setMarked([]);setMessage('New puzzle ready.');}
  function check(){const wrong=entries.flatMap((value,index)=>value!==0&&value!==game.solution[index]?[index]:[]);setMarked(wrong);setMessage(solved?'Solved! Every row, column and box is correct.':wrong.length?wrong.length+' entered '+(wrong.length===1?'number does':'numbers do')+' not match the solution.':'No incorrect entries so far. Fill the remaining squares.');}
  function hint(){const index=entries.findIndex((value,i)=>!game.puzzle[i]&&value!==game.solution[i]);if(index<0){setMessage('Puzzle complete.');return;}setEntries(previous=>previous.map((n,i)=>i===index?game.solution[index]:n));setMarked([]);setMessage('Hint filled row '+(Math.floor(index/9)+1)+', column '+(index%9+1)+'.');}
  return <div className="mx-auto max-w-xl space-y-4">
    <div className="flex flex-wrap gap-2"><button type="button" className={challenge?secondary:primary} aria-pressed={!challenge} onClick={()=>start(false)}>New easy puzzle</button><button type="button" className={challenge?primary:secondary} aria-pressed={challenge} onClick={()=>start(true)}>New challenge puzzle</button></div>
    <div className="mx-auto grid w-full max-w-[450px] grid-cols-9 overflow-hidden border-2 border-slate-900 bg-white" aria-label="Sudoku board">{entries.map((value,index)=>{
      const fixed=game.puzzle[index]!==0;
      const border=(index%9===2||index%9===5?' border-r-2 border-r-slate-900':' border-r border-r-slate-300')+ (Math.floor(index/9)===2||Math.floor(index/9)===5?' border-b-2 border-b-slate-900':' border-b border-b-slate-300');
      return <input key={index} type="text" inputMode="numeric" maxLength={1} readOnly={fixed} aria-label={'Row '+(Math.floor(index/9)+1)+', column '+(index%9+1)+(fixed?', given':'')} aria-invalid={marked.includes(index)} value={value||''} onChange={e=>{const next=e.target.value;if(/^([1-9])?$/.test(next)){setEntries(previous=>previous.map((n,i)=>i===index?Number(next):n));setMarked([]);setMessage('');}}} className={'aspect-square min-w-0 p-0 text-center text-base font-bold outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-xl'+border+(fixed?' bg-slate-200 text-slate-950':marked.includes(index)?' bg-rose-100 text-rose-800':' bg-white text-indigo-800')}/>;
    })}</div>
    <div className="flex flex-wrap gap-2"><button type="button" className={primary} onClick={check}>Check board</button><button type="button" className={secondary} onClick={hint}>Hint</button><button type="button" className={secondary} onClick={()=>{setEntries([...game.puzzle]);setMarked([]);setMessage('Puzzle reset.');}}>Reset puzzle</button></div>
    <p role="status" className="min-h-6 font-semibold text-slate-800">{solved?'Puzzle solved!':message}</p><p className="text-sm text-slate-600">Fill each row, column and 3×3 box with 1–9 without repeats. Given squares are locked; hints fill the first missing or incorrect square. Puzzles are generated locally and checked for a unique solution.</p>
  </div>;
}
export function MemoryGame(){
  const [pairs,setPairs]=useState(6),[deck,setDeck]=useState(()=>memoryDeck(6)),[open,setOpen]=useState<number[]>([]),[matched,setMatched]=useState<number[]>([]),[moves,setMoves]=useState(0);
  function start(count:number){setPairs(count);setDeck(memoryDeck(count));setOpen([]);setMatched([]);setMoves(0);}
  function turn(index:number){if(open.length===2||open.includes(index)||matched.includes(index))return;if(open.length===0){setOpen([index]);return;}setMoves(n=>n+1);if(deck[open[0]]===deck[index]){setMatched(previous=>[...previous,open[0],index]);setOpen([]);}else setOpen([open[0],index]);}
  return <div className="mx-auto max-w-lg space-y-5"><div className="flex flex-wrap gap-2"><button className={pairs===6?primary:secondary} aria-pressed={pairs===6} onClick={()=>start(6)}>6 pairs</button><button className={pairs===8?primary:secondary} aria-pressed={pairs===8} onClick={()=>start(8)}>8 pairs</button><button className={secondary} onClick={()=>start(pairs)}>New game</button></div>
    <div className="flex justify-between text-sm font-semibold text-slate-800"><span>Moves: {moves}</span><span>{matched.length/2}/{pairs} pairs</span></div>
    <div className="grid grid-cols-4 gap-2">{deck.map((symbol,index)=>{const isMatched=matched.includes(index),shown=isMatched||open.includes(index);return <button type="button" key={index} aria-label={shown?'Card '+(index+1)+': '+symbol+(isMatched?', matched':''):'Hidden card '+(index+1)} disabled={isMatched||open.includes(index)||open.length===2} onClick={()=>turn(index)} className={'aspect-square rounded-xl border text-3xl font-bold sm:text-4xl '+(isMatched?'border-emerald-300 bg-emerald-100':shown?'border-indigo-500 bg-indigo-50':'border-indigo-700 bg-indigo-800 text-white hover:bg-indigo-700')}>{shown?symbol:'?'}</button>;})}</div>
    {open.length===2&&<div role="status" className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold text-slate-800">Not a match. Remember the symbols.</p><button type="button" className={primary} onClick={()=>setOpen([])}>Hide cards</button></div>}
    {matched.length===deck.length&&<p role="status" className="rounded-xl bg-emerald-50 p-4 font-semibold text-emerald-950">All pairs found in {moves} moves!</p>}<p className="text-sm text-slate-600">Reveal two cards per move and find all matching symbols. A mismatched pair stays visible until you choose Hide cards. Game progress is not saved.</p>
  </div>;
}
