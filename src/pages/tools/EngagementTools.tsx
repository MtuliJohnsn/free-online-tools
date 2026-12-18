import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Layers, Plus, RotateCcw, Shuffle, Trash2 } from 'lucide-react';
import { FOCUS_MODES, secondsRemaining, timerLabel, SAMPLE_DECK, VOCABULARY_SAMPLE_DECK, flashcardQueue, parseDeck, rateCard, TYPING_PASSAGES, typingStats, parseSavedTasks, summarizeTasks, type DailyTask } from '@/lib/engagementTools';

const primary = 'min-h-11 rounded-xl bg-indigo-700 px-5 py-2.5 font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700';
const secondary = 'min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700';
const field = 'w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200';

export function FocusTimer() {
  const [mode, setMode] = useState(0);
  const [minutes, setMinutes] = useState(25);
  const [remaining, setRemaining] = useState(1500);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [completed, setCompleted] = useState(0);
  const [finished, setFinished] = useState(false);
  useEffect(() => {
    if (deadline === null) return;
    const tick = () => {
      const seconds = secondsRemaining(deadline, Date.now());
      setRemaining(seconds);
      if (seconds === 0) {
        setDeadline(null);
        setFinished(true);
        if (mode === 0) setCompleted(count => count + 1);
      }
    };
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [deadline, mode]);

  function selectMode(index: number) {
    setDeadline(null);
    setMode(index);
    setMinutes(FOCUS_MODES[index].minutes);
    setRemaining(FOCUS_MODES[index].minutes * 60);
    setFinished(false);
  }
  function toggleTimer() {
    if (deadline !== null) {
      const seconds = secondsRemaining(deadline, Date.now());
      setRemaining(seconds);
      setDeadline(null);
      if (!seconds) {
        setFinished(true);
        if (mode === 0) setCompleted(count => count + 1);
      }
    } else {
      const seconds = remaining || minutes * 60;
      setRemaining(seconds);
      setFinished(false);
      setDeadline(Date.now() + seconds * 1000);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="grid grid-cols-3 gap-2" aria-label="Timer mode">
        {FOCUS_MODES.map((item, index) => <button type="button" key={item.label} disabled={deadline !== null} aria-pressed={mode === index} onClick={() => selectMode(index)} className={mode === index ? primary : secondary}>{item.label}</button>)}
      </div>
      <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-7 text-center text-white sm:p-10">
        <p className="font-medium text-indigo-200">{FOCUS_MODES[mode].label} session</p>
        <div role="timer" aria-label="Time remaining" className="my-5 text-6xl font-bold tabular-nums tracking-tight sm:text-8xl">{timerLabel(remaining)}</div>
        <progress aria-label="Session progress" value={minutes * 60 - remaining} max={minutes * 60} className="h-2 w-full overflow-hidden rounded-full accent-indigo-300" />
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={toggleTimer} className="min-h-12 rounded-xl bg-white px-7 py-3 font-bold text-indigo-950 hover:bg-indigo-100">{deadline !== null ? 'Pause' : remaining < minutes * 60 && remaining > 0 ? 'Resume' : 'Start'}</button>
          <button type="button" onClick={() => { setDeadline(null); setRemaining(minutes * 60); setFinished(false); }} className="min-h-12 rounded-xl border border-white/40 px-5 py-3 font-semibold hover:bg-white/10">Reset</button>
        </div>
        <p aria-live="polite" className="mt-4 min-h-6 text-sm text-indigo-100">{finished ? 'Session complete. Choose your next session when ready.' : deadline !== null ? 'Timer running' : remaining < minutes * 60 ? 'Paused' : 'Ready to start'}</p>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div>
          <label htmlFor="focus-minutes" className="block text-sm font-semibold text-slate-700">Session length</label>
          <select id="focus-minutes" value={minutes} disabled={deadline !== null} onChange={event => { const next = Number(event.target.value); setMinutes(next); setRemaining(next * 60); setFinished(false); }} className={field + ' mt-1'}>
            {[1, 3, 5, 10, 15, 20, 25, 30, 45, 60].map(value => <option key={value} value={value}>{value} minute{value === 1 ? '' : 's'}</option>)}
          </select>
        </div>
        <div className="text-right"><p className="text-sm text-slate-600">Focus sessions completed on this page</p><p className="text-3xl font-bold text-indigo-800">{completed}</p></div>
      </div>
      <p className="text-sm leading-6 text-slate-600">Leave this page open during a session. The timer uses the elapsed wall-clock time when you return to the tab; refreshing or closing the page resets it. No background alarm or notification is promised.</p>
    </div>
  );
}

const DECK_KEY = 'habari.flashcards.v1';

function initialDeck(): string {
  try {
    const saved = window.localStorage.getItem(DECK_KEY);
    if (saved && !parseDeck(saved).error) return saved;
  } catch { /* Local storage may be unavailable. */ }
  return '';
}

export function FlashcardStudy() {
  const [draft,setDraft]=useState(initialDeck);
  const [editor,setEditor]=useState<'cards'|'paste'>('cards');
  const [front,setFront]=useState(''),[back,setBack]=useState('');
  const [cards,setCards]=useState(()=>parseDeck(initialDeck()).cards);
  const [queue,setQueue]=useState<number[]>([]);
  const [known,setKnown]=useState(0),[revisits,setRevisits]=useState(0);
  const [shuffleCards,setShuffleCards]=useState(false);
  const [reviewing,setReviewing]=useState(false),[showAnswer,setShowAnswer]=useState(false);
  const [message,setMessage]=useState('');
  const parsed=parseDeck(draft),active=queue.length?cards[queue[0]]:undefined;
  function loadDeck(value:string,notice:string){setDraft(value);setMessage(notice);setEditor('cards');}
  function add(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(!front.trim()||!back.trim())return;
    if(front.includes('|')||/[\r\n]/.test(front+back)){setMessage('Use one line on each side and keep the vertical bar out of the question.');return;}
    if(draft.trim()&&parsed.error){setEditor('paste');setMessage('Fix the existing deck before adding a card.');return;}
    const next=[draft.trim(),front.trim()+' | '+back.trim()].filter(Boolean).join('\n');
    const check=parseDeck(next);if(check.error){setMessage(check.error);return;}
    setDraft(next);setFront('');setBack('');setMessage('Card added.');
  }
  function remove(index:number){
    setDraft(parsed.cards.filter((_,i)=>i!==index).map(card=>card.front+' | '+card.back).join('\n'));
    setMessage('Card removed from the open deck.');
  }
  function start(){
    if(parsed.error){setMessage(parsed.error);return;}
    setCards(parsed.cards);setQueue(flashcardQueue(parsed.cards.length,shuffleCards));setKnown(0);setRevisits(0);setShowAnswer(false);setReviewing(true);setMessage('');
  }
  function rate(again:boolean){
    if(!active||!showAnswer)return;
    const next=rateCard(queue,known,again);
    setQueue(next.queue);setKnown(next.known);if(again)setRevisits(n=>n+1);setShowAnswer(false);
  }
  function save(){
    if(parsed.error){setMessage(parsed.error);return;}
    try{window.localStorage.setItem(DECK_KEY,draft);setMessage('Deck saved in this browser.');}
    catch{setMessage('This browser could not save the deck. You can still study or copy the text.');}
  }
  function clearSaved(){
    try{window.localStorage.removeItem(DECK_KEY);setMessage('Saved deck removed. Your current draft is still open.');}
    catch{setMessage('Could not remove the saved deck. You may clear site data in your browser.');}
  }
  return <div className="mx-auto max-w-5xl space-y-6">
    {!reviewing?<div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]">
      <div className="min-w-0 space-y-4">
        <div className="habari-study-ink relative overflow-hidden rounded-[1.6rem] p-5 text-white sm:p-6">
          <div className="relative flex items-center gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-indigo-100"><Layers size={24} aria-hidden="true"/></span><div><h2 className="text-2xl font-bold tracking-tight">Build your study deck</h2><p className="mt-1 text-sm leading-6 text-indigo-100">Your deck starts empty. Add your own cards or explicitly load a ready-made deck.</p></div></div>
          <div className="relative mt-5 flex flex-wrap gap-2"><button type="button" className="min-h-10 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm font-semibold text-white hover:bg-white/20" onClick={()=>loadDeck(SAMPLE_DECK,'Sample deck loaded.')}>Load sample</button><button type="button" className="min-h-10 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm font-semibold text-white hover:bg-white/20" onClick={()=>loadDeck(VOCABULARY_SAMPLE_DECK,'Vocabulary deck loaded.')}>Load vocabulary deck (12)</button></div>
        </div>
        <div className="rounded-[1.6rem] border border-slate-200 bg-white p-4 sm:p-6">
          <div role="group" aria-label="Deck editing method" className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1"><button type="button" aria-pressed={editor==='cards'} className={'min-h-10 rounded-lg px-2 py-2 text-sm font-semibold '+(editor==='cards'?'bg-white text-indigo-800 shadow-sm':'text-slate-600 hover:bg-white/70')} onClick={()=>setEditor('cards')}>Add cards</button><button type="button" aria-pressed={editor==='paste'} className={'min-h-10 rounded-lg px-2 py-2 text-sm font-semibold '+(editor==='paste'?'bg-white text-indigo-800 shadow-sm':'text-slate-600 hover:bg-white/70')} onClick={()=>setEditor('paste')}>Paste list</button></div>
          {editor==='cards'?<form onSubmit={add} className="mt-5 space-y-4">
            <label className="block text-sm font-semibold text-slate-800">Question or term<input aria-label="Question or term" value={front} maxLength={300} onChange={e=>setFront(e.target.value)} className={field+' mt-2'} placeholder="e.g. What does meticulous mean?" /></label>
            <label className="block text-sm font-semibold text-slate-800">Answer or definition<input aria-label="Answer or definition" value={back} maxLength={300} onChange={e=>setBack(e.target.value)} className={field+' mt-2'} placeholder="e.g. Showing great attention to detail" /></label>
            <button type="submit" className={primary+' inline-flex w-full items-center justify-center gap-2'} disabled={!front.trim()||!back.trim()||parsed.cards.length>=100}><Plus size={18} aria-hidden="true"/>Add card</button>
          </form>:<div className="mt-5 space-y-3"><label htmlFor="flashcard-deck" className="block text-sm font-semibold text-slate-800">Your flashcard deck</label><p className="text-xs leading-5 text-slate-600">One question | answer pair per line. Up to 100 cards.</p><textarea id="flashcard-deck" rows={8} maxLength={60000} value={draft} onChange={e=>{setDraft(e.target.value);setMessage('');}} className={field+' font-mono text-sm'} placeholder="Question | Answer"/></div>}
          {parsed.error&&draft.trim()&&<p className="mt-4 text-sm font-medium text-rose-700" role="alert">{parsed.error}</p>}
          <p className="mt-3 min-h-5 text-sm text-slate-600" aria-live="polite">{message}</p>
        </div>
      </div>
      <div className="min-w-0 rounded-[1.6rem] border border-slate-200 bg-slate-50/80 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-bold tracking-tight text-slate-950">Your deck</h2><p role="status" className="mt-1 text-sm text-slate-600">{parsed.cards.length} {parsed.cards.length===1?'card':'cards'} ready</p></div><button type="button" className="text-sm font-semibold text-slate-600 underline-offset-4 hover:underline" disabled={!draft.trim()} onClick={()=>{setDraft('');setMessage('Open deck cleared. Saved deck is unchanged.');}}>Clear draft</button></div>
        <div className="mt-4 max-h-[360px] space-y-2 overflow-y-auto pr-1" aria-label="Cards in your deck">
          {parsed.cards.map((card,i)=><div key={i} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold tabular-nums text-indigo-800">{i+1}</span><div className="min-w-0 flex-1"><p className="break-words text-sm font-bold text-slate-900">{card.front}</p><p className="mt-1 break-words text-sm leading-5 text-slate-600">{card.back}</p></div><button type="button" aria-label={'Remove card '+(i+1)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700" onClick={()=>remove(i)}><Trash2 size={16} aria-hidden="true"/></button>
          </div>)}
          {!parsed.cards.length&&<div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center"><BookOpen size={26} className="mx-auto text-indigo-500" aria-hidden="true"/><p className="mt-3 font-semibold text-slate-800">Your deck is empty</p><p className="mt-1 text-sm leading-6 text-slate-600">Add your first question and answer to start studying.</p></div>}
        </div>
        <label className="mt-5 flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 text-sm font-semibold text-slate-800"><input type="checkbox" checked={shuffleCards} onChange={e=>setShuffleCards(e.target.checked)} className="h-4 w-4 accent-indigo-700"/><Shuffle size={16} className="text-indigo-700" aria-hidden="true"/>Shuffle cards before studying</label>
        <button type="button" className={primary+' mt-3 inline-flex w-full items-center justify-center gap-2'} disabled={!!parsed.error} onClick={start}>Start studying <ArrowRight size={18} aria-hidden="true"/></button>
        <div className="mt-3 flex flex-wrap gap-2"><button type="button" className={secondary+' flex-1 text-sm'} disabled={!!parsed.error} onClick={save}>Save deck on this device</button><button type="button" className={secondary+' text-sm'} onClick={clearSaved}>Remove saved deck</button></div>
      </div>
    </div>:<section aria-label="Flashcard study session" className="mx-auto max-w-3xl overflow-hidden rounded-[1.65rem] border border-slate-200 bg-white shadow-[0_16px_50px_rgba(39,43,85,.08)]">
      <div className="habari-study-ink relative overflow-hidden px-5 py-5 text-white sm:px-7"><div className="relative flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold text-indigo-200">Active recall</p><h2 className="mt-1 text-xl font-bold tracking-tight">Learned: {known} of {cards.length}</h2></div><div className="text-right text-sm text-indigo-100"><p>Remaining: {queue.length}</p><p className="mt-1 text-xs text-indigo-200">Revisited: {revisits}</p></div></div><div className="relative mt-4 flex items-center gap-3"><progress aria-label="Cards learned" value={known} max={cards.length} className="habari-progress h-2.5 min-w-0 flex-1 rounded-full"/><span className="text-xs font-semibold tabular-nums text-white">{Math.round(known/cards.length*100)}%</span></div></div>
      <div className="p-5 sm:p-8">
        {active?<><button type="button" onClick={()=>setShowAnswer(a=>!a)} aria-label={showAnswer?'Show question':'Reveal answer'} aria-describedby="flashcard-face" className={'habari-flashcard relative flex min-h-64 w-full min-w-0 flex-col items-center justify-center gap-5 overflow-hidden rounded-[1.5rem] border p-6 text-center transition sm:min-h-80 sm:p-10 '+(showAnswer?'border-emerald-200 bg-gradient-to-br from-emerald-50 to-white':'border-indigo-200 bg-gradient-to-br from-white via-indigo-50 to-violet-100')}>
          <span className={'rounded-full px-3 py-1 text-xs font-bold '+(showAnswer?'bg-emerald-100 text-emerald-800':'bg-indigo-100 text-indigo-800')}>{showAnswer?'Answer':'Question'}</span><span id="flashcard-face" data-testid="flashcard-text" aria-live="polite" className="max-w-full break-words text-2xl font-bold leading-snug tracking-tight text-slate-950 sm:text-3xl">{showAnswer?active.back:active.front}</span><span className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-800"><RotateCcw size={16} aria-hidden="true"/>{showAnswer?'Show question':'Reveal answer'}</span>
        </button>
        {showAnswer?<div className="mt-7 grid grid-cols-2 gap-3"><button type="button" className={secondary+' inline-flex items-center justify-center gap-2'} onClick={()=>rate(true)}><RotateCcw size={17} aria-hidden="true"/>Study again</button><button type="button" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700" onClick={()=>rate(false)}><CheckCircle2 size={18} aria-hidden="true"/>I knew it</button></div>:<p className="mt-6 text-center text-sm text-slate-600">Try to recall the answer, then tap the card to reveal it.</p>}</>:<div className="rounded-[1.5rem] border border-emerald-200 bg-emerald-50 p-7 text-center sm:p-10"><CheckCircle2 size={48} className="mx-auto text-emerald-700" aria-hidden="true"/><h3 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">Deck completed</h3><p className="mt-2 text-sm leading-6 text-slate-700">You marked every card as learned. Repeat the deck to check your recall.</p><button type="button" className={primary+' mt-5'} onClick={start}>Study again</button></div>}
        <div className="mt-6 flex justify-end"><button type="button" className={secondary} onClick={()=>setReviewing(false)}>Edit deck</button></div>
      </div>
    </section>}
    <p className="text-sm leading-6 text-slate-600">Cards marked “Study again” return at the end of the queue. Progress is self-rated and resets when you leave. Only an explicitly saved deck stays in this browser; avoid sensitive information on shared devices.</p>
  </div>;
}

export function TypingSpeedTest() {
  const [passage, setPassage] = useState(0);
  const [typed, setTyped] = useState('');
  const [started, setStarted] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [ended, setEnded] = useState<number | null>(null);
  const target = TYPING_PASSAGES[passage].text;
  useEffect(() => {
    if (started === null || ended !== null) return;
    const interval = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(interval);
  }, [started, ended]);
  const elapsed = started === null ? 0 : Math.max(0, ((ended ?? now) - started) / 1000);
  const stats = typingStats(target, typed, elapsed);
  function reset(index: number) {
    setPassage(index);
    setTyped('');
    setStarted(null);
    setEnded(null);
    setNow(0);
  }
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><label htmlFor="typing-passage" className="block text-sm font-semibold text-slate-700">Practice passage</label><select id="typing-passage" className={field + ' mt-1'} value={passage} onChange={event => reset(Number(event.target.value))}>{TYPING_PASSAGES.map((item, i) => <option key={item.name} value={i}>{item.name}</option>)}</select></div>
        <button type="button" className={secondary} onClick={() => reset(passage)}>Restart</button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[{ label: 'Words/min', value: stats.wpm }, { label: 'Accuracy', value: stats.accuracy + '%' }, { label: 'Seconds', value: Math.floor(elapsed) }].map(item => <div key={item.label} className="rounded-2xl bg-indigo-50 p-3 text-center sm:p-5"><p className="text-sm text-slate-600">{item.label}</p><p className="mt-1 text-2xl font-bold tabular-nums text-indigo-900 sm:text-3xl">{item.value}</p></div>)}
      </div>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <p className="mb-3 font-semibold text-slate-700">Text to type</p>
        <p className="sr-only">{target}</p>
        <p aria-hidden="true" className="whitespace-pre-wrap break-words font-mono text-lg leading-9 sm:text-xl">{Array.from(target).map((char, index) => <span key={index} className={index < typed.length ? (typed[index] === char ? 'text-emerald-800' : 'bg-rose-200 text-rose-900 underline') : index === typed.length ? 'border-b-2 border-indigo-600 text-slate-900' : 'text-slate-500'}>{char}</span>)}</p>
      </div>
      <label htmlFor="typing-input" className="block font-semibold text-slate-900">Type the passage here</label>
      <textarea id="typing-input" rows={5} value={typed} disabled={ended !== null} maxLength={target.length} className={field + ' font-mono'} placeholder="Your first keystroke starts the timer…" spellCheck={false} autoCorrect="off" autoCapitalize="off" onPaste={event => event.preventDefault()} onChange={event => {
        const value = event.target.value.slice(0, target.length);
        const time = Date.now();
        if (started === null && !value) return;
        if (started === null) setStarted(time);
        setNow(time);
        setTyped(value);
        if (value.length === target.length) setEnded(time);
      }} />
      <progress value={typed.length} max={target.length} aria-label="Typing progress" className="w-full accent-indigo-700" />
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600"><span>{typed.length} of {target.length} characters</span>{ended !== null && <span role="status" className="font-semibold text-emerald-800">Practice complete. {stats.correct} matching characters.</span>}</div>
      <p className="text-sm leading-6 text-slate-600">WPM estimates correctly matched characters divided by five, then divided by elapsed minutes. Accuracy compares your current text with the passage, so corrections count if made before finishing. Paste is disabled; the test is informal, not a certification.</p>
    </div>
  );
}

const TASK_KEY = 'habari.daily-tasks.v1';

function initialTasks(): DailyTask[] {
  try { return parseSavedTasks(window.localStorage.getItem(TASK_KEY)); }
  catch { return []; }
}

export function DailyTaskPlanner() {
  const [tasks, setTasks] = useState(initialTasks);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<DailyTask['priority']>('Normal');
  const [filter, setFilter] = useState<'All' | 'Open' | 'Done'>('All');
  const [notice, setNotice] = useState('');
  const stats = summarizeTasks(tasks);
  const filtered = tasks.filter(task => filter === 'All' || (filter === 'Done' ? task.done : !task.done)).sort((a, b) => Number(b.priority === 'High') - Number(a.priority === 'High'));
  function add() {
    if (!title.trim() || tasks.length >= 100) return;
    const id = Math.max(Date.now(), ...tasks.map(task => task.id + 1));
    setTasks(previous => [...previous, { id, title: title.trim(), priority, done: false }]);
    setTitle('');
    setFilter('All');
    setNotice('');
  }
  function save() {
    try { window.localStorage.setItem(TASK_KEY, JSON.stringify(tasks)); setNotice('Planner saved on this device.'); }
    catch { setNotice('This browser could not save the planner.'); }
  }
  function removeSaved() {
    try { window.localStorage.removeItem(TASK_KEY); setNotice('Saved planner removed. The open task list is unchanged.'); }
    catch { setNotice('Could not remove saved tasks; you may clear site data in your browser.'); }
  }
  function update(id: number, done: boolean) {
    setTasks(previous => previous.map(task => task.id === id ? { ...task, done } : task));
    setNotice('');
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="grid grid-cols-3 gap-2">
        {[{ label: 'Total tasks', value: stats.total }, { label: 'Completed', value: stats.done }, { label: 'Remaining', value: stats.remaining }].map(item => <div key={item.label} className="rounded-2xl bg-indigo-50 p-3 text-center sm:p-5"><p className="text-sm text-slate-600">{item.label}</p><p className="mt-1 text-2xl font-bold tabular-nums text-indigo-900">{item.value}</p></div>)}
      </div>
      <progress aria-label="Daily task progress" value={stats.done} max={Math.max(1, stats.total)} className="w-full accent-indigo-700"/>
      <form onSubmit={event => { event.preventDefault(); add(); }} className="grid items-end gap-3 sm:grid-cols-[1fr_auto_auto]">
        <div><label htmlFor="daily-task" className="block text-sm font-semibold text-slate-700">New task</label><input id="daily-task" value={title} maxLength={200} onChange={event => setTitle(event.target.value)} placeholder="e.g. Review my notes" className={field + ' mt-1'} /></div>
        <div><label htmlFor="task-priority" className="block text-sm font-semibold text-slate-700">Priority</label><select id="task-priority" value={priority} onChange={event => setPriority(event.target.value === 'High' ? 'High' : 'Normal')} className={field + ' mt-1'}><option>Normal</option><option>High</option></select></div>
        <button type="submit" className={primary} disabled={!title.trim() || tasks.length >= 100}>Add task</button>
      </form>
      {tasks.length >= 100 && <p role="status" className="text-sm text-slate-600">Maximum 100 tasks. Remove some to add more.</p>}
      <div className="flex flex-wrap gap-2" aria-label="Filter tasks">{(['All', 'Open', 'Done'] as const).map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)} className={filter === item ? primary : secondary}>{item}</button>)}</div>
      <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50">
        {filtered.map(task => <li key={task.id} className="flex items-start justify-between gap-3 p-4">
          <label className="flex min-w-0 flex-1 items-start gap-3"><input type="checkbox" checked={task.done} onChange={event => update(task.id, event.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-indigo-700" /><span className="min-w-0 break-words"><span className={task.done ? 'text-slate-500 line-through' : 'font-semibold text-slate-900'}>{task.title}</span>{task.priority === 'High' && <span className="ml-2 text-xs font-bold text-amber-800">High priority</span>}</span></label>
          <button type="button" className="min-h-8 shrink-0 rounded-lg px-2 text-sm font-semibold text-rose-700 hover:bg-rose-100" aria-label={'Remove task: ' + task.title} onClick={() => { setTasks(previous => previous.filter(item => item.id !== task.id)); setNotice(''); }}>Remove</button>
        </li>)}
        {!filtered.length && <li className="p-5 text-center text-sm text-slate-600">{tasks.length ? 'No tasks match this filter.' : 'Add your first task to get started.'}</li>}
      </ul>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={primary} onClick={save}>Save planner on this device</button>
        <button type="button" className={secondary} disabled={!stats.done} onClick={() => { setTasks(previous => previous.filter(task => !task.done)); setNotice('Completed tasks cleared from this draft. Save to update your saved planner.'); }}>Clear completed</button>
        <button type="button" className={secondary} onClick={removeSaved}>Remove saved planner</button>
      </div>
      <p aria-live="polite" className="min-h-6 text-sm text-slate-700">{notice}</p>
      <p className="text-sm text-slate-600">Tasks are not uploaded. Save is optional and stores the current list in this browser; future edits need to be saved again. Return tomorrow to review your list, clear completed items, and plan the next day. No calendar integration or reminders.</p>
    </div>
  );
}
