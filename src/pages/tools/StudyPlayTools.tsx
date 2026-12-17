import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, RotateCcw, Target, Trophy, XCircle } from 'lucide-react';
import { GPA_POINTS,calculateGpa,shuffle,createSudoku,validSudokuSolution,memoryDeck,VOCABULARY_BANK,VOCABULARY_LEVELS,vocabularyRound,type VocabularyLevel,type VocabularyQuestion } from '@/lib/everydayPlus';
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
  const [level,setLevel]=useState<VocabularyLevel>('advanced');
  const [length,setLength]=useState<10|20>(10);
  const [round,setRound]=useState(()=>vocabularyRound('advanced',10));
  const [index,setIndex]=useState(0),[selected,setSelected]=useState<string|null>(null),[score,setScore]=useState(0);
  const [missed,setMissed]=useState<VocabularyQuestion[]>([]);
  const [review,setReview]=useState(false);
  const question=round[index], total=round.length, answered=index+(selected!==null?1:0);
  function reset(next:VocabularyQuestion[],isReview=false){setRound(next);setIndex(0);setSelected(null);setScore(0);setMissed([]);setReview(isReview);}
  function startRound(nextLevel=level,nextLength=length){setLevel(nextLevel);setLength(nextLength);reset(vocabularyRound(nextLevel,nextLength));}
  function choose(answer:string){if(selected!==null||!question)return;setSelected(answer);if(answer===question.answer)setScore(s=>s+1);else setMissed(items=>[...items,question]);}
  function retryMissed(){reset(shuffle(missed).map(q=>({...q,options:shuffle(q.options)})),true);}
  const difficulty=VOCABULARY_LEVELS.find(item=>item.id===level)!;
  return <div className="mx-auto max-w-5xl space-y-6">
    <div className="rounded-[1.6rem] border border-slate-200 bg-white p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-xl font-bold tracking-tight text-slate-950">Choose your difficulty</h2><p className="mt-1 text-sm leading-6 text-slate-600">120 original questions. Changing level or length starts a new round.</p></div>
        <label className="block text-sm font-semibold text-slate-700">Questions per round<select aria-label="Questions per round" className={field+' mt-1 min-w-32'} value={length} onChange={e=>startRound(level,Number(e.target.value) as 10|20)}><option value="10">10 questions</option><option value="20">20 questions</option></select></label>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {VOCABULARY_LEVELS.map((item,i)=><button type="button" key={item.id} aria-label={item.label} aria-pressed={item.id===level} onClick={()=>{if(item.id!==level||review)startRound(item.id);}} className={'group min-w-0 rounded-2xl border p-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 '+(item.id===level?'border-indigo-400 bg-indigo-50 ring-1 ring-indigo-300':'border-slate-200 bg-slate-50/60 hover:border-indigo-200 hover:bg-white')}>
          <span className="flex items-center justify-between gap-2"><span className={'flex h-9 w-9 items-center justify-center rounded-xl '+(item.id===level?'bg-indigo-700 text-white':'bg-white text-indigo-700 ring-1 ring-slate-200')}>{i===0?<BookOpen size={18} aria-hidden="true"/>:i===1?<Target size={18} aria-hidden="true"/>:<Trophy size={18} aria-hidden="true"/>}</span><span className="text-xs font-semibold text-slate-500">{VOCABULARY_BANK[item.id].length} questions</span></span>
          <span className="mt-3 block font-bold text-slate-950">{item.label}</span><span className="mt-1 block text-xs leading-5 text-slate-600">{item.description}</span>
        </button>)}
      </div>
    </div>
    <section aria-label="Vocabulary practice" className="overflow-hidden rounded-[1.7rem] border border-slate-200 bg-white shadow-[0_16px_50px_rgba(39,43,85,.08)]">
      <div className="habari-study-ink relative overflow-hidden px-5 py-5 text-white sm:px-8 sm:py-6">
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-sm font-semibold text-indigo-200">{review?'Missed-word review':difficulty.label+' practice'}</p><h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{question?'Question '+(index+1)+' of '+total:'Round complete'}</h2></div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-2"><CheckCircle2 size={20} className="text-emerald-300" aria-hidden="true"/><div><p className="text-xs font-medium text-slate-300">Correct</p><p className="text-xl font-bold tabular-nums">{score}<span className="text-sm text-slate-300"> / {total}</span></p></div></div>
        </div>
        <div className="relative mt-5 flex items-center gap-3"><progress aria-label="Quiz progress" value={answered} max={total} className="habari-progress h-2.5 min-w-0 flex-1 rounded-full"/><span className="whitespace-nowrap text-xs tabular-nums text-slate-200">{answered}/{total}</span></div>
      </div>
      {question?<div className="space-y-5 p-5 sm:p-8">
        <p data-testid="vocab-question" className="text-xl font-bold leading-snug tracking-tight text-slate-950 sm:text-[1.75rem]">{question.prompt}</p>
        <div aria-label="Answer choices" className="grid gap-3 sm:grid-cols-2">{question.options.map((option,i)=>{
          const correct=selected!==null&&option===question.answer,incorrect=selected===option&&!correct;
          return <button type="button" key={option} data-testid="vocab-option" disabled={selected!==null} onClick={()=>choose(option)} className={'flex min-h-16 min-w-0 items-center gap-3 rounded-2xl border p-4 text-left text-sm font-semibold leading-6 transition sm:text-base '+(correct?'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-200':incorrect?'border-rose-400 bg-rose-50 text-rose-950 ring-1 ring-rose-200':selected!==null?'border-slate-200 bg-slate-50 text-slate-600':'border-slate-200 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700')}>
            <span className={'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-sm font-bold '+(correct?'border-emerald-300 bg-emerald-100 text-emerald-800':incorrect?'border-rose-300 bg-rose-100 text-rose-800':'border-slate-200 bg-slate-100 text-slate-600')}>{correct?<CheckCircle2 size={18} aria-label="Correct answer"/>:incorrect?<XCircle size={18} aria-label="Your incorrect choice"/>:'ABCD'[i]}</span>
            <span className="min-w-0 break-words">{option}</span>
          </button>;
        })}</div>
        {selected!==null?<div className={'rounded-2xl border p-4 sm:p-5 '+(selected===question.answer?'border-emerald-200 bg-emerald-50':'border-amber-200 bg-amber-50')} role="status"><p className="font-bold text-slate-950">{selected===question.answer?'Correct!':'Not quite. Correct answer: '+question.answer}</p><p className="mt-2 text-sm leading-6 text-slate-700">{question.explanation}</p><div className="mt-4 flex justify-end"><button type="button" className={primary+' inline-flex items-center gap-2'} onClick={()=>{setIndex(i=>i+1);setSelected(null);}}>{index===total-1?'See score':'Next question'} <ArrowRight size={16} aria-hidden="true"/></button></div></div>:<p className="text-sm text-slate-500">Select the most accurate meaning or phrase.</p>}
      </div>:<div className="p-5 sm:p-8">
        <div className="grid items-center gap-6 rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-6 sm:grid-cols-[auto_1fr]">
          <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full bg-white text-center shadow-sm ring-8 ring-indigo-100"><div><p className="text-4xl font-black tabular-nums text-indigo-900">{Math.round(score/total*100)}%</p><p className="mt-1 text-xs font-medium text-slate-600">{score} of {total} correct</p></div></div>
          <div className="text-center sm:text-left"><h3 className="text-2xl font-bold text-slate-950">{score===total?'Excellent recall!':'Keep building your vocabulary.'}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{missed.length?missed.length+' question'+(missed.length===1?'':'s')+' to revisit. Review the meanings below, then try again.':'You answered every question correctly. Try a fresh round or a harder level.'}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">{missed.length>0&&<button type="button" className={primary} onClick={retryMissed}>Practice missed questions</button>}<button type="button" className={secondary+' inline-flex items-center gap-2'} onClick={()=>startRound()}><RotateCcw size={16} aria-hidden="true"/>New round</button></div>
          </div>
        </div>
        {missed.length>0&&<div className="mt-6 space-y-3"><h3 className="font-bold text-slate-950">Your review list</h3>{missed.map(q=><details key={q.prompt} className="rounded-xl border border-slate-200 p-4"><summary className="cursor-pointer font-semibold text-slate-800">{q.prompt}</summary><p className="mt-2 text-sm font-semibold text-emerald-800">Answer: {q.answer}</p><p className="mt-2 text-sm leading-6 text-slate-600">{q.explanation}</p></details>)}</div>}
      </div>}
    </section>
    {question&&<div className="flex justify-end"><button type="button" className={secondary+' inline-flex items-center gap-2'} onClick={()=>startRound()}><RotateCcw size={16} aria-hidden="true"/>New round</button></div>}
    <p className="text-sm leading-6 text-slate-600">Practice is informal and scores are not saved or certified. Questions are built in, with no AI API.</p>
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
