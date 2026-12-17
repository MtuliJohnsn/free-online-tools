import { useEffect, useState } from 'react';
import { FOCUS_MODES, secondsRemaining, timerLabel, SAMPLE_DECK, parseDeck, rateCard, TYPING_PASSAGES, typingStats, parseSavedTasks, summarizeTasks, type DailyTask } from '@/lib/engagementTools';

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
  return SAMPLE_DECK;
}

export function FlashcardStudy() {
  const [draft, setDraft] = useState(initialDeck);
  const [cards, setCards] = useState(() => parseDeck(initialDeck()).cards);
  const [queue, setQueue] = useState<number[]>([]);
  const [known, setKnown] = useState(0);
  const [reviewing, setReviewing] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [message, setMessage] = useState('');
  const parsed = parseDeck(draft);
  const active = queue.length ? cards[queue[0]] : undefined;
  function start() {
    if (parsed.error) { setMessage(parsed.error); return; }
    setCards(parsed.cards);
    setQueue(parsed.cards.map((_, i) => i));
    setKnown(0);
    setShowAnswer(false);
    setReviewing(true);
    setMessage('');
  }
  function rate(again: boolean) {
    const next = rateCard(queue, known, again);
    setQueue(next.queue);
    setKnown(next.known);
    setShowAnswer(false);
  }
  function save() {
    if (parsed.error) { setMessage(parsed.error); return; }
    try { window.localStorage.setItem(DECK_KEY, draft); setMessage('Deck saved in this browser.'); }
    catch { setMessage('This browser could not save the deck. You can still study or copy the text.'); }
  }
  function clearSaved() {
    try { window.localStorage.removeItem(DECK_KEY); setMessage('Saved deck removed. Your current draft is still open.'); }
    catch { setMessage('Could not remove the saved deck. You may clear site data in your browser.'); }
  }
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {!reviewing ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label htmlFor="flashcard-deck" className="font-semibold text-slate-900">Your flashcard deck</label>
            <button type="button" className={secondary} onClick={() => { setDraft(SAMPLE_DECK); setMessage('Sample deck loaded.'); }}>Load sample</button>
          </div>
          <p className="text-sm text-slate-600">Enter one card per line, using a vertical bar (|) between question and answer. Up to 100 cards.</p>
          <textarea id="flashcard-deck" rows={7} maxLength={60000} value={draft} onChange={event => { setDraft(event.target.value); setMessage(''); }} className={field + ' font-mono text-sm'} />
          <p className="text-sm" role="status">{parsed.error ? <span className="text-rose-700">{parsed.error}</span> : <span className="text-slate-600">{parsed.cards.length} cards ready</span>}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={primary} disabled={!!parsed.error} onClick={start}>Start studying</button>
            <button type="button" className={secondary} disabled={!!parsed.error} onClick={save}>Save deck on this device</button>
            <button type="button" className={secondary} onClick={clearSaved}>Remove saved deck</button>
          </div>
          <p aria-live="polite" className="min-h-6 text-sm text-slate-700">{message}</p>
        </div>
      ) : (
        <>
          <div className="flex justify-between gap-4 text-sm font-semibold text-slate-700"><span>Learned: {known} of {cards.length}</span><span>Remaining: {queue.length}</span></div>
          <progress aria-label="Cards learned" value={known} max={cards.length} className="w-full accent-indigo-700"/>
          <div className="flex min-h-60 flex-col items-center justify-center gap-5 rounded-3xl bg-gradient-to-br from-indigo-50 to-violet-100 p-6 text-center ring-1 ring-indigo-200 sm:p-10">
            {active ? <>
              <p className="font-semibold text-indigo-700">{showAnswer ? 'Answer' : 'Question'}</p>
              <p className="max-w-full break-words text-2xl font-bold text-slate-900 sm:text-3xl">{showAnswer ? active.back : active.front}</p>
              {showAnswer ? <div className="flex flex-wrap justify-center gap-2">
                <button type="button" className={secondary} onClick={() => rate(true)}>Study again</button>
                <button type="button" className={primary} onClick={() => rate(false)}>I knew it</button>
              </div> : <button type="button" className={primary} onClick={() => setShowAnswer(true)}>Reveal answer</button>}
            </> : <>
              <p className="text-3xl font-bold text-indigo-900">Deck completed</p>
              <p className="text-slate-700">You marked every card as learned. Try another round to check your recall.</p>
              <button type="button" className={primary} onClick={start}>Study again</button>
            </>}
          </div>
          <button type="button" className={secondary} onClick={() => setReviewing(false)}>Edit deck</button>
        </>
      )}
      <p className="text-sm leading-6 text-slate-600">Cards marked “Study again” return at the end of the current deck. Progress resets when you leave; saving the deck is optional and uses only this browser’s storage. Do not put sensitive information in a shared device’s deck.</p>
    </div>
  );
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
