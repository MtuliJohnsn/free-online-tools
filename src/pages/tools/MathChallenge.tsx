import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, LockKeyhole, RotateCcw, Trophy } from 'lucide-react';
import { MATH_LEVELS, ROUND_LENGTH, PASS_SCORE, MATH_PROGRESS_KEY, freshMathProgress, readMathProgress, recordMathRound, makeMathRound, parseMathAnswer, checkMathAnswer, type ChallengeQuestion } from '@/lib/mathChallenge';

const primary = 'min-h-11 rounded-xl bg-indigo-700 px-5 py-3 font-semibold text-white hover:bg-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed';
const secondary = 'min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed';
function initialProgress() {
  try { return readMathProgress(window.localStorage.getItem(MATH_PROGRESS_KEY)); }
  catch { return freshMathProgress(); }
}

export function MathChallenge() {
  const [progress, setProgress] = useState(initialProgress);
  const [level, setLevel] = useState(progress.unlocked);
  const [questions, setQuestions] = useState<ChallengeQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<'right' | 'wrong' | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [storageNote, setStorageNote] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const question = questions[index];
  const active = !!question && !finished;
  const passed = correct >= PASS_SCORE;
  const current = MATH_LEVELS[level];
  const answered = finished ? ROUND_LENGTH : index + (feedback ? 1 : 0);

  function start(nextLevel: number) {
    if (nextLevel > progress.unlocked || nextLevel < 0 || nextLevel >= MATH_LEVELS.length) return;
    setLevel(nextLevel); setQuestions(makeMathRound(nextLevel)); setIndex(0); setCorrect(0);
    setInput(''); setSelected(null); setFeedback(null); setFinished(false); setConfirmReset(false);
  }
  function answer(value: string, option?: number) {
    if (!question || feedback || finished || parseMathAnswer(value) === null) return;
    const right = checkMathAnswer(value, question.answer);
    if (option !== undefined) setSelected(option);
    setFeedback(right ? 'right' : 'wrong');
    if (right) setCorrect(score => score + 1);
  }
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); answer(input); }
  function next() {
    if (!feedback) return;
    if (index === ROUND_LENGTH - 1) {
      const updated = recordMathRound(progress, level, correct);
      setProgress(updated); setFinished(true);
      try { window.localStorage.setItem(MATH_PROGRESS_KEY, JSON.stringify(updated)); setStorageNote('Progress saved on this device.'); }
      catch { setStorageNote('Your browser could not save progress. You can still continue while this page is open.'); }
    } else {
      setIndex(index + 1); setFeedback(null); setInput(''); setSelected(null);
    }
  }
  function resetProgress() {
    try { window.localStorage.removeItem(MATH_PROGRESS_KEY); setStorageNote('Saved challenge progress cleared.'); }
    catch { setStorageNote('Could not clear saved progress from this browser.'); }
    setProgress(freshMathProgress()); setLevel(0); setQuestions([]); setIndex(0); setCorrect(0);
    setFeedback(null); setInput(''); setSelected(null); setFinished(false); setConfirmReset(false);
  }
  function endRound() {
    setQuestions([]); setIndex(0); setCorrect(0); setFeedback(null); setInput(''); setSelected(null); setFinished(false);
  }

  return <div className="mx-auto max-w-4xl min-w-0 space-y-5">
    <section aria-label="Adaptive math challenge" className="overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-sm">
      <div className="habari-study-ink p-5 text-white sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0"><p className="text-sm font-semibold text-indigo-200">Adaptive Math Challenge</p><h2 className="mt-1 break-words text-2xl font-bold sm:text-3xl" data-testid="math-level">Level {level + 1} — {current.name}</h2><p className="mt-2 text-sm leading-6 text-indigo-100">{current.topics}</p></div>
          <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-right"><p className="text-xs text-indigo-200">Personal best</p><p className="text-xl font-bold tabular-nums">{progress.best[level]}/{ROUND_LENGTH}</p></div>
        </div>
        <div className="mt-5 flex items-center gap-3"><progress aria-label="Questions answered" className="h-2.5 min-w-0 flex-1 accent-indigo-300" value={answered} max={ROUND_LENGTH}/><span className="text-sm font-semibold tabular-nums">{answered}/{ROUND_LENGTH}</span></div>
      </div>
      <div className="p-5 sm:p-7">
        {active ? <>
          <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-semibold text-indigo-800">Question {index + 1} of {ROUND_LENGTH}</h3><span className="text-sm text-slate-600">{correct} correct</span></div>
          <p className="mt-5 text-xs font-bold uppercase tracking-wide text-slate-500">{question.topic}</p>
          <p data-testid="math-question" className="mt-2 break-words text-xl font-bold leading-relaxed text-slate-950 sm:text-2xl">{question.prompt}</p>
          {question.options ? <div className="mt-5 grid grid-cols-2 gap-3" aria-label="Answer choices">{question.options.map(option =>
            <button key={option} type="button" data-testid="math-option" disabled={!!feedback} onClick={() => answer(String(option), option)} className={'min-w-0 min-h-14 break-words rounded-xl border-2 p-3 text-lg font-bold tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 ' + (feedback && option === question.answer ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : feedback && option === selected ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-slate-200 bg-slate-50 text-slate-900 enabled:hover:border-indigo-500 enabled:hover:bg-indigo-50')}>{option}</button>
          )}</div> : <form onSubmit={submit} className="mt-5 space-y-3"><label className="block text-sm font-semibold text-slate-800">Your answer<input className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-lg text-slate-950 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200" inputMode="text" autoComplete="off" maxLength={60} value={input} disabled={!!feedback} onChange={e => setInput(e.target.value)} placeholder="Number, decimal or fraction"/></label><button type="submit" className={primary} disabled={!!feedback || parseMathAnswer(input) === null}>Check answer</button></form>}
          {feedback && <div role="status" className={'mt-5 rounded-2xl border p-4 ' + (feedback === 'right' ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50')}><p className="font-bold text-slate-950">{feedback === 'right' ? 'Correct!' : 'Correct answer: ' + question.answer}</p><p className="mt-2 break-words text-sm leading-6 text-slate-700">{question.solution}</p></div>}
          {feedback && <button type="button" className={primary+' mt-4 inline-flex w-full items-center justify-center gap-2 sm:w-auto'} onClick={next}>{index === ROUND_LENGTH - 1 ? 'See results' : 'Next question'}<ArrowRight size={18} aria-hidden="true"/></button>}
          <button type="button" className={secondary+' mt-4 block'} onClick={endRound}>End round</button>
        </> : finished ? <div className="text-center">
          {passed ? <Trophy className="mx-auto text-amber-600" size={44} aria-hidden="true"/> : <RotateCcw className="mx-auto text-indigo-700" size={36} aria-hidden="true"/>}
          <h3 className="mt-3 text-2xl font-bold text-slate-950">{passed ? level === MATH_LEVELS.length - 1 ? 'Master challenge completed!' : 'Next level unlocked!' : 'Keep practising'}</h3>
          <p data-testid="math-score" className="my-3 text-5xl font-extrabold tabular-nums text-indigo-900">{correct}/{ROUND_LENGTH}</p>
          <p className="text-sm leading-6 text-slate-700">{passed ? level === MATH_LEVELS.length - 1 ? 'You passed every level. Try another master round to improve your best.' : 'You passed with ' + correct*10 + '%. Continue to Level ' + (level+2) + ' — ' + MATH_LEVELS[level+1].name + '.' : 'You need at least 5 correct answers. Try this level again with new questions.'}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">{passed && level < MATH_LEVELS.length-1 && <button type="button" className={primary} onClick={() => start(level+1)}>Next challenge</button>}<button type="button" className={!passed || level === MATH_LEVELS.length-1 ? primary : secondary} onClick={() => start(level)}>Try this level again</button><button type="button" className={secondary} onClick={endRound}>Choose level</button></div>
        </div> : <div className="space-y-4"><p className="text-sm leading-6 text-slate-700">Solve ten questions. Get at least five correct to unlock the next difficulty. No timer or account required.</p><button type="button" className={primary+' inline-flex items-center gap-2'} onClick={() => start(level)}>Start challenge <ArrowRight size={18} aria-hidden="true"/></button></div>}
        {storageNote && <p className="mt-4 text-sm text-slate-600" role="status">{storageNote}</p>}
      </div>
    </section>
    {!active && <section aria-label="Difficulty levels" className="space-y-3"><h3 className="text-lg font-bold text-slate-950">Difficulty levels</h3>
      <div className="grid gap-2 sm:grid-cols-2">{MATH_LEVELS.map((item,i) => {
        const locked = i > progress.unlocked;
        return <button type="button" key={item.name} aria-label={'Level '+(i+1)+' — '+item.name+(locked?' (locked)':'')} aria-pressed={level === i} disabled={locked} onClick={() => { setLevel(i); endRound(); }} className={'flex min-w-0 items-start gap-3 rounded-xl border p-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700 '+(level === i?'border-indigo-500 bg-indigo-50':'border-slate-200 bg-white')+(locked?' opacity-60':' hover:border-indigo-400')}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-800">{locked ? <LockKeyhole size={16} aria-hidden="true"/> : progress.best[i]>=PASS_SCORE ? <CheckCircle2 size={18} className="text-emerald-700" aria-hidden="true"/> : i+1}</span>
          <span className="min-w-0"><span className="block font-semibold text-slate-900">{item.name}</span><span className="block text-xs leading-5 text-slate-600">{item.topics}</span>{!locked && <span className="block text-xs text-indigo-800">Best: {progress.best[i]}/10</span>}</span>
        </button>;
      })}</div>
      {confirmReset ? <div className="flex flex-wrap items-center gap-2"><p className="text-sm text-slate-700">Clear all locally saved challenge levels and scores?</p><button type="button" className={secondary} onClick={resetProgress}>Yes, reset</button><button type="button" className={secondary} onClick={() => setConfirmReset(false)}>Cancel</button></div> : <button type="button" className="text-sm font-semibold text-slate-600 underline underline-offset-4" onClick={() => setConfirmReset(true)}>Reset challenge progress</button>}
    </section>}
    <p className="text-sm leading-6 text-slate-600">Questions are generated on this device. Completed-round best scores and unlocked levels are stored locally; unfinished rounds are not saved. Scores are informal practice, not a qualification.</p>
  </div>;
}
