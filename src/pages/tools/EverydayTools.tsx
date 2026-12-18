import { useState, type FormEvent } from 'react';
import { MathChallenge } from './MathChallenge';
import { EMPTY_RESUME, resumeSections, resumeText, mondayDate, dateAtOffset, parseHabitWeek, habitProgress, parseGroceries, splitBill, makeMathQuestion, type ResumeDraft, type HabitWeek, type Grocery, type MathMode, type Difficulty, type MathQuestion } from '@/lib/everydayTools';

const primary = 'min-h-11 rounded-xl bg-indigo-700 px-5 py-2.5 font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700';
const secondary = 'min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700';
const field = 'w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200';
const label = 'block text-sm font-semibold text-slate-800';
const panel = 'rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5';

function downloadText(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const resumeFields: { key: keyof ResumeDraft; label: string; placeholder: string; rows?: number }[] = [
  { key: 'name', label: 'Full name', placeholder: 'Alex Morgan' },
  { key: 'headline', label: 'Professional headline', placeholder: 'Customer service specialist' },
  { key: 'contact', label: 'Contact information', placeholder: 'Email • phone • city (optional)' },
  { key: 'summary', label: 'Professional summary', placeholder: 'Describe relevant strengths and the role you are seeking.', rows: 4 },
  { key: 'experience', label: 'Work experience', placeholder: 'Job title — Organization | dates\n• Explain what you achieved using specific examples.', rows: 7 },
  { key: 'education', label: 'Education & training', placeholder: 'Qualification — School or provider | year', rows: 4 },
  { key: 'skills', label: 'Skills', placeholder: 'Customer support, spreadsheets, scheduling…', rows: 3 },
];

function openPrintableResume(draft: ResumeDraft): boolean {
  const printTab = window.open('', '_blank');
  if (!printTab) return false;
  printTab.opener = null;
  const doc = printTab.document;
  doc.title = 'Resume — ' + draft.name.trim();
  doc.documentElement.lang = 'en';
  const style = doc.createElement('style');
  style.textContent = 'body{font:15px/1.55 system-ui,sans-serif;color:#172033;max-width:760px;margin:32px auto;padding:0 24px;overflow-wrap:anywhere}h1{font-size:34px;line-height:1.15;margin:0}h2{font-size:17px;text-transform:uppercase;border-bottom:1px solid #bbb;margin:24px 0 8px}p{white-space:pre-wrap;margin:4px 0 12px}button{padding:10px 18px;margin-bottom:28px;cursor:pointer}@media print{body{max-width:none;margin:0;padding:0;font-size:11pt;color:#000}button{display:none}h2{break-after:avoid}p{orphans:2;widows:2}}@page{margin:16mm}';
  doc.head.append(style);
  const button = doc.createElement('button');
  button.textContent = 'Print / Save as PDF';
  button.addEventListener('click', () => printTab.print());
  doc.body.append(button);
  const main = doc.createElement('main');
  const append = (tag: string, text: string) => { const node = doc.createElement(tag); node.textContent = text; main.append(node); };
  append('h1', draft.name.trim());
  [draft.headline, draft.contact].filter(value => value.trim()).forEach(value => append('p', value.trim()));
  for (const section of resumeSections(draft)) { append('h2', section.title); append('p', section.content); }
  doc.body.append(main);
  printTab.focus();
  return true;
}

export function ResumeBuilder() {
  const [draft, setDraft] = useState<ResumeDraft>(EMPTY_RESUME);
  const [message, setMessage] = useState('');
  const ready = !!draft.name.trim();
  return <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
    <div className="space-y-4">
      {resumeFields.map(item => <div key={item.key}>
        <label className={label + ' mb-1'} htmlFor={'resume-' + item.key}>{item.label}</label>
        {item.rows ? <textarea id={'resume-' + item.key} rows={item.rows} maxLength={4000} value={draft[item.key]} placeholder={item.placeholder} className={field} onChange={event => setDraft(previous => ({ ...previous, [item.key]: event.target.value }))} />
          : <input id={'resume-' + item.key} maxLength={item.key === 'contact' ? 300 : 120} value={draft[item.key]} placeholder={item.placeholder} className={field} onChange={event => setDraft(previous => ({ ...previous, [item.key]: event.target.value }))} />}
      </div>)}
      <div className="flex flex-wrap gap-2">
        <button type="button" className={primary} disabled={!ready} onClick={() => { setMessage(openPrintableResume(draft) ? 'Print view opened in a new tab.' : 'Could not open the print view. Allow pop-ups or download the text version.'); }}>Open print / PDF view</button>
        <button type="button" className={secondary} disabled={!ready} onClick={() => downloadText('habari-resume.txt', resumeText(draft))}>Download text</button>
        <button type="button" className={secondary} onClick={() => { setDraft(EMPTY_RESUME); setMessage('Draft cleared.'); }}>Clear draft</button>
      </div>
      <p role="status" className="text-sm text-slate-600">{message}</p>
      <p className="text-sm text-slate-600">Add your name to enable downloads. Use accurate details: this is a template, not an AI writer. Drafts are not saved by HABARI. Download before leaving. In the print view, select your browser's Save as PDF destination if available.</p>
    </div>
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <p className="mb-5 text-xs font-semibold uppercase tracking-wider text-slate-500">Live preview</p>
      <div className="break-words border-b border-slate-300 pb-4">
        <p className="text-3xl font-bold tracking-tight text-slate-950">{draft.name.trim() || 'Your name'}</p>
        {draft.headline.trim() && <p className="mt-1 font-semibold text-indigo-800">{draft.headline}</p>}
        {draft.contact.trim() && <p className="mt-1 text-sm text-slate-600">{draft.contact}</p>}
      </div>
      {resumeSections(draft).map(section => <section key={section.title} className="mt-6 break-words">
        <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-800">{section.title}</h3>
        <p className="whitespace-pre-wrap leading-relaxed text-slate-700">{section.content}</p>
      </section>)}
      {!resumeSections(draft).length && <p className="mt-6 text-sm text-slate-500">Your completed sections will appear here.</p>}
    </div>
  </div>;
}

const HABIT_KEY = 'habari.habit-week.v1';
const GROCERY_KEY = 'habari.grocery-list.v1';
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function readStorage(key: string) { try { return window.localStorage.getItem(key); } catch { return null; } }
function writeStorage(key: string, data: unknown) { try { window.localStorage.setItem(key, JSON.stringify(data)); return true; } catch { return false; } }
function removeStorage(key: string) { try { window.localStorage.removeItem(key); return true; } catch { return false; } }
function currentWeek() {
  const now = new Date();
  return mondayDate([now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-'));
}
function initialWeek(): HabitWeek { return parseHabitWeek(readStorage(HABIT_KEY)) || { week: currentWeek(), habits: [] }; }
export function HabitTracker() {
  const [data, setData] = useState(initialWeek);
  const [date, setDate] = useState(data.week);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const progress = habitProgress(data.habits);
  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || data.habits.length >= 20) return;
    setData(previous => ({ ...previous, habits: [...previous.habits, { id: Math.max(0, ...previous.habits.map(habit => habit.id)) + 1, name: name.trim(), days: Array<boolean>(7).fill(false) }] }));
    setName(''); setMessage('');
  }
  function newWeek() {
    const week = mondayDate(date);
    if (!week || week === data.week) return;
    setData(previous => ({ week, habits: previous.habits.map(habit => ({ ...habit, days: Array<boolean>(7).fill(false) })) }));
    setDate(week); setMessage('New week started. Habit names kept; all marks reset. Save to keep this week.');
  }
  return <div className="mx-auto w-full min-w-0 max-w-4xl space-y-5">
    <div className={panel + ' flex min-w-0 max-w-full flex-wrap items-end justify-between gap-4'}>
      <div><p className="font-semibold text-slate-900">Week of {data.week}</p><p className="mt-1 text-sm text-slate-600">{progress.done} of {progress.total} habit-days completed</p>{progress.total > 0 && <progress className="mt-2 h-2 w-48 accent-indigo-700" value={progress.done} max={progress.total} aria-label="Weekly progress" />}</div>
      <div className="flex min-w-0 max-w-full flex-wrap items-end gap-2"><label className={label + ' min-w-0 max-w-full'}>Choose a date<input type="date" aria-label="Choose a date for a new week" className={field + ' mt-1'} value={date} onChange={event => setDate(event.target.value)} /></label><button type="button" className={secondary} onClick={() => setDate(currentWeek())}>This week</button><button type="button" className={secondary} disabled={!mondayDate(date) || mondayDate(date) === data.week} onClick={newWeek}>Start new week & reset checks</button></div>
    </div>
    <form onSubmit={add} className="flex flex-wrap items-end gap-2">
      <div className="min-w-0 flex-1"><label htmlFor="habit-name" className={label + ' mb-1'}>New habit</label><input id="habit-name" className={field} value={name} maxLength={80} placeholder="Read for 10 minutes" onChange={event => setName(event.target.value)} /></div>
      <button className={primary} disabled={!name.trim() || data.habits.length >= 20}>Add habit</button>
    </form>
    <p className="text-xs text-slate-600 sm:hidden">Swipe across the weekly table to see every day and the Remove button.</p>
    <div role="region" aria-label="Weekly habit table" tabIndex={0} className="relative w-full min-w-0 max-w-full overflow-x-auto rounded-2xl border border-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700">
      <table className="w-full min-w-[540px] text-center text-sm">
        <thead className="bg-slate-100"><tr><th className="p-3 text-left" scope="col">Habit</th>{DAYS.map((day,index) => <th key={day} scope="col" className="p-2">{day}<span className="block text-xs font-normal text-slate-600">{dateAtOffset(data.week,index).slice(5)}</span></th>)}<th className="p-2" scope="col">Done</th><th scope="col" className="p-2"><span className="sr-only">Remove habit</span></th></tr></thead>
        <tbody>{data.habits.map(habit => <tr key={habit.id} className="border-t border-slate-200"><th scope="row" className="max-w-[180px] break-words p-3 text-left font-medium">{habit.name}</th>
          {habit.days.map((done,index) => <td key={index} className="p-1"><button type="button" aria-label={habit.name + ', ' + DAYS[index] + ', ' + dateAtOffset(data.week,index)} aria-pressed={done} onClick={() => { setData(previous => ({ ...previous, habits: previous.habits.map(item => item.id === habit.id ? { ...item, days: item.days.map((value,dayIndex) => dayIndex === index ? !value : value) } : item) })); setMessage(''); }} className={'h-10 w-10 rounded-lg border font-bold ' + (done ? 'border-indigo-700 bg-indigo-700 text-white' : 'border-slate-300 bg-white text-slate-500 hover:bg-slate-100')}>{done ? '✓' : '—'}</button></td>)}
          <td className="p-2 font-semibold tabular-nums">{habit.days.filter(Boolean).length}/7</td><td className="p-2"><button className="rounded-lg p-2 text-xs font-semibold text-rose-700 hover:bg-rose-50" type="button" aria-label={'Remove ' + habit.name} onClick={() => { setData(previous => ({ ...previous, habits: previous.habits.filter(item => item.id !== habit.id) })); setMessage(''); }}>Remove</button></td></tr>)}
        {!data.habits.length && <tr><td colSpan={10} className="p-6 text-slate-600">Add a habit to begin tracking your week.</td></tr>}</tbody>
      </table>
    </div>
    <div className="flex flex-wrap gap-2"><button type="button" className={primary} onClick={() => setMessage(writeStorage(HABIT_KEY,data) ? 'Week saved in this browser.' : 'Could not save this week.')}>Save week on this device</button><button type="button" className={secondary} onClick={() => setMessage(removeStorage(HABIT_KEY) ? 'Saved week removed; the open tracker remains.' : 'Could not remove saved data.')}>Remove saved week</button></div>
    <p role="status" className="text-sm text-slate-700">{message}</p><p className="text-sm text-slate-600">Track up to 20 habits for one Monday–Sunday week. The tracker saves only when you press Save; it does not keep a history or sync across devices.</p>
  </div>;
}

export function GroceryList() {
  const [items, setItems] = useState(() => parseGroceries(readStorage(GROCERY_KEY)));
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [filter, setFilter] = useState<'All'|'To buy'|'Bought'>('All');
  const [message, setMessage] = useState('');
  const bought = items.filter(item => item.done).length;
  const visible = items.filter(item => filter === 'All' || (filter === 'Bought' ? item.done : !item.done));
  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || items.length >= 100) return;
    const item: Grocery = { id: Math.max(0,...items.map(value => value.id)) + 1, name: name.trim(), quantity: quantity.trim(), done: false };
    setItems(previous => [...previous,item]); setName(''); setQuantity(''); setFilter('All'); setMessage('');
  }
  return <div className="mx-auto max-w-2xl space-y-5">
    <div className={panel + ' flex flex-wrap justify-between gap-3'}><div><p className="text-sm text-slate-600">Still to buy</p><p className="text-3xl font-bold text-indigo-800">{items.length - bought}</p></div><div><p className="text-sm text-slate-600">Bought</p><p className="text-3xl font-bold text-slate-900">{bought}/{items.length}</p></div></div>
    <form onSubmit={add} className="grid items-end gap-2 sm:grid-cols-[1fr_120px_auto]">
      <label className={label}>Item<input value={name} onChange={event => setName(event.target.value)} maxLength={100} placeholder="Apples" className={field + ' mt-1'} /></label>
      <label className={label}>Quantity<input value={quantity} onChange={event => setQuantity(event.target.value)} maxLength={30} placeholder="6 or 1 kg" className={field + ' mt-1'} /></label>
      <button className={primary} disabled={!name.trim() || items.length >= 100}>Add item</button>
    </form>
    <div className="flex flex-wrap gap-2">{(['All','To buy','Bought'] as const).map(value => <button type="button" aria-pressed={filter === value} key={value} className={filter === value ? primary : secondary} onClick={() => setFilter(value)}>{value}</button>)}</div>
    <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200">{visible.map(item => <li key={item.id} className="flex items-center gap-3 p-3">
      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3"><input type="checkbox" className="h-5 w-5 shrink-0 accent-indigo-700" checked={item.done} onChange={() => { setItems(previous => previous.map(value => value.id === item.id ? {...value,done: !value.done} : value)); setMessage(''); }} /><span className={'min-w-0 break-words ' + (item.done ? 'text-slate-500 line-through' : 'font-semibold text-slate-900')}>{item.name}{item.quantity && <span className="ml-2 text-sm font-normal text-slate-600">{item.quantity}</span>}</span></label><button type="button" className="rounded-lg p-2 text-sm font-semibold text-rose-700 hover:bg-rose-50" aria-label={'Remove ' + item.name} onClick={() => { setItems(previous => previous.filter(value => value.id !== item.id)); setMessage(''); }}>Remove</button></li>)}
      {!visible.length && <li className="p-6 text-center text-slate-600">{items.length ? 'No items in this view.' : 'Your shopping list is empty.'}</li>}</ul>
    <div className="flex flex-wrap gap-2"><button type="button" className={secondary} disabled={!bought} onClick={() => { setItems(previous => previous.filter(item => !item.done)); setMessage('Bought items cleared from the open list.'); }}>Clear bought</button><button type="button" className={secondary} disabled={!items.length} onClick={() => downloadText('habari-grocery-list.txt',items.map(item => (item.done ? '[x] ' : '[ ] ') + item.name + (item.quantity ? ' — ' + item.quantity : '')).join('\n'))}>Download list</button></div>
    <div className="flex flex-wrap gap-2"><button type="button" className={primary} onClick={() => setMessage(writeStorage(GROCERY_KEY,items) ? 'Shopping list saved in this browser.' : 'Could not save the shopping list.')}>Save list on this device</button><button type="button" className={secondary} onClick={() => setMessage(removeStorage(GROCERY_KEY) ? 'Saved list removed; your open list remains.' : 'Could not remove saved data.')}>Remove saved list</button></div>
    <p role="status" className="text-sm text-slate-700">{message}</p><p className="text-sm text-slate-600">Enter up to 100 items. Check them off while shopping and save explicitly to return later in the same browser.</p>
  </div>;
}

export function BillSplitter() {
  const [amount,setAmount] = useState('60.00');
  const [tip,setTip] = useState('15');
  const [people,setPeople] = useState('3');
  const [currency,setCurrency] = useState('USD');
  const valid = [amount,tip,people].every(value => value.trim() !== '') && /^\d+(?:\.\d{0,2})?$/.test(amount);
  const result = valid ? splitBill(Number(amount), Number(tip), Number(people)) : null;
  const money = (cents: number) => new Intl.NumberFormat('en-US',{style:'currency',currency,minimumFractionDigits:2,maximumFractionDigits:2}).format(cents/100);
  return <div className="mx-auto max-w-3xl space-y-5">
    <div className="grid gap-4 sm:grid-cols-2">
      <label className={label}>Bill amount<input type="number" min="0" max="1000000" step="0.01" inputMode="decimal" value={amount} onChange={event => setAmount(event.target.value)} className={field + ' mt-1'} /></label>
      <label className={label}>Currency<select value={currency} onChange={event => setCurrency(event.target.value)} className={field + ' mt-1'}>{['USD','EUR','GBP','CAD','AUD','INR'].map(code => <option key={code}>{code}</option>)}</select></label>
      <label className={label}>Optional tip (%)<input type="number" min="0" max="100" step="0.1" value={tip} onChange={event => setTip(event.target.value)} className={field + ' mt-1'} /></label>
      <label className={label}>Number of people<input type="number" min="1" max="100" step="1" value={people} onChange={event => setPeople(event.target.value)} className={field + ' mt-1'} /></label>
    </div>
    <div className="flex flex-wrap gap-2">{[0,10,15,18,20].map(rate => <button type="button" aria-pressed={Number(tip) === rate && tip !== ''} key={rate} className={Number(tip) === rate && tip !== '' ? primary : secondary} onClick={() => setTip(String(rate))}>{rate}%</button>)}</div>
    {result ? <div aria-live="polite" className="rounded-2xl bg-gradient-to-br from-slate-950 to-indigo-950 p-6 text-white sm:p-8">
      <p className="text-sm font-medium text-indigo-200">{result.extraCount ? 'Base share per person' : 'Each person pays'}</p><p className="mt-2 break-words text-4xl font-bold tabular-nums sm:text-5xl">{money(result.eachCents)}</p>
      {result.extraCount > 0 && <p className="mt-3 text-indigo-100">{result.extraCount} {result.extraCount === 1 ? 'person pays' : 'people pay'} {money(result.eachCents + 1)}; the remaining {Number(people)-result.extraCount} {Number(people)-result.extraCount === 1 ? 'person pays' : 'people pay'} {money(result.eachCents)}. This distributes every cent.</p>}
      <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-white/20 pt-4 text-sm"><dt>Bill</dt><dd className="text-right tabular-nums">{money(result.baseCents)}</dd><dt>Tip</dt><dd className="text-right tabular-nums">{money(result.tipCents)}</dd><dt className="font-bold">Total</dt><dd className="text-right font-bold tabular-nums">{money(result.totalCents)}</dd></dl>
    </div> : <p role="status" className="rounded-xl bg-amber-50 p-4 text-amber-950">Enter a valid amount (up to two decimal places), tip from 0 to 100%, and 1–100 whole-number people.</p>}
    <p className="text-sm text-slate-600">The tip is optional and calculated from the amount you enter. Include any taxes or fees in the bill amount first, and avoid adding an included gratuity twice. Currency selection changes formatting, not exchange rates.</p>
  </div>;
}

function ArithmeticPractice() {
  const [mode,setMode] = useState<MathMode>('Mixed');
  const [difficulty,setDifficulty] = useState<Difficulty>('Easy');
  const [question,setQuestion] = useState<MathQuestion|null>(null);
  const [input,setInput] = useState('');
  const [answered,setAnswered] = useState(0);
  const [correct,setCorrect] = useState(0);
  const [feedback,setFeedback] = useState<'right'|'wrong'|null>(null);
  const finished = answered === 10 && feedback === null;
  function start() { setQuestion(makeMathQuestion(mode,difficulty)); setAnswered(0); setCorrect(0); setFeedback(null); setInput(''); }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!question || feedback || !/^-?\d+$/.test(input.trim())) return;
    const right = Number(input) === question.answer;
    setFeedback(right ? 'right' : 'wrong'); setAnswered(previous => previous+1); if (right) setCorrect(previous => previous+1);
  }
  function next() { setInput(''); setFeedback(null); setQuestion(answered === 10 ? null : makeMathQuestion(mode,difficulty)); }
  return <div className="mx-auto max-w-2xl space-y-5">
    <div className="grid gap-3 sm:grid-cols-2"><label className={label}>Operation<select className={field + ' mt-1'} value={mode} disabled={question !== null} onChange={event => setMode(event.target.value as MathMode)}>{(['Mixed','Addition','Subtraction','Multiplication','Division'] as const).map(value => <option key={value}>{value}</option>)}</select></label><label className={label}>Difficulty<select className={field + ' mt-1'} value={difficulty} disabled={question !== null} onChange={event => setDifficulty(event.target.value as Difficulty)}><option>Easy</option><option>Challenge</option></select></label></div>
    <div className="rounded-2xl bg-gradient-to-br from-indigo-950 to-slate-950 p-6 text-center text-white">
      {question ? <>
        <div className="flex justify-between gap-2 text-sm text-indigo-200"><span>Question {feedback ? answered : answered+1} of 10</span><span>{correct} correct</span></div>
        <progress className="mt-3 h-2 w-full accent-indigo-300" aria-label="Questions answered" value={answered} max={10} />
        <p className="my-8 text-4xl font-bold tabular-nums sm:text-6xl">{question.left} {question.symbol} {question.right} = ?</p>
        <form onSubmit={submit} className="mx-auto flex max-w-sm flex-wrap justify-center gap-2">
          <label className="min-w-0 flex-1 text-left text-sm font-medium">Your answer<input className={field + ' mt-1 text-center text-xl'} inputMode="numeric" maxLength={7} value={input} disabled={!!feedback} onChange={event => setInput(event.target.value)} /></label>
          {!feedback && <button className="mt-auto min-h-12 rounded-xl bg-white px-4 font-bold text-indigo-950 disabled:opacity-50" disabled={!/^-?\d+$/.test(input.trim())}>Check</button>}
        </form>
        {feedback && <div role="status" className="mt-4"><p className={feedback === 'right' ? 'font-bold text-green-200' : 'font-bold text-amber-200'}>{feedback === 'right' ? 'Correct!' : 'The correct answer is ' + question.answer + '.'}</p><button type="button" className="mt-4 min-h-12 rounded-xl bg-white px-6 font-bold text-indigo-950" onClick={next}>{answered === 10 ? 'See results' : 'Next question'}</button></div>}
      </> : <>
        <p className="text-indigo-200">{finished ? 'Round complete' : '10 questions • no time limit'}</p>
        <p className="my-6 text-5xl font-bold">{finished ? correct + '/10' : 'Ready?'}</p>
        {finished && <p className="mb-4">{correct*10}% correct. Choose a new operation or try another round.</p>}
        <button type="button" className="min-h-12 rounded-xl bg-white px-7 font-bold text-indigo-950" onClick={start}>{finished ? 'Play again' : 'Start practice'}</button>
      </>}
    </div>
    {question && <button type="button" className={secondary} onClick={() => { setQuestion(null);setAnswered(0);setCorrect(0);setFeedback(null);setInput(''); }}>End round</button>}
    <p className="text-sm text-slate-600">Practice whole-number arithmetic. Division always has a whole-number answer; subtraction avoids negative answers. Questions are randomly generated on your device; scores reset when you leave.</p>
  </div>;
}

export function MathPractice() {
  const [practiceMode, setPracticeMode] = useState<"adaptive" | "arithmetic">("adaptive");
  return <div className="space-y-5"><div role="group" aria-label="Math practice mode" className="mx-auto flex max-w-2xl flex-wrap gap-2"><button type="button" aria-pressed={practiceMode === "adaptive"} className={practiceMode === "adaptive" ? primary : secondary} onClick={() => setPracticeMode("adaptive")}>Adaptive challenge</button><button type="button" aria-pressed={practiceMode === "arithmetic"} className={practiceMode === "arithmetic" ? primary : secondary} onClick={() => setPracticeMode("arithmetic")}>Arithmetic practice</button></div>{practiceMode === "adaptive" ? <MathChallenge/> : <ArithmeticPractice/>}</div>;
}
