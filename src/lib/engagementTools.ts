export const FOCUS_MODES = [
  { label: 'Focus', minutes: 25 },
  { label: 'Short break', minutes: 5 },
  { label: 'Long break', minutes: 15 },
] as const;

export function secondsRemaining(deadline: number, now: number): number {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

export function timerLabel(seconds: number): string {
  return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
}

export type Flashcard = { front: string; back: string };
export const SAMPLE_DECK = 'What is 7 × 8? | 56\nWhat is the capital of Kenya? | Nairobi\nWhat does HTML stand for? | HyperText Markup Language\nHow many minutes are in 2 hours? | 120';


export const VOCABULARY_SAMPLE_DECK = 'Meticulous | Showing great attention to detail\nEquivocal | Ambiguous or not clearly committed\nPragmatic | Focused on practical results\nObviate | Make a need or difficulty unnecessary\nLaconic | Using very few words\nDisparate | Fundamentally different\nCorroborate | Confirm with additional evidence\nInchoate | Not yet fully formed\nTrenchant | Sharp and forcefully expressed\nPernicious | Seriously harmful, often subtly\nAttenuate | Reduce strength or intensity\nPerspicacious | Showing keen perception or insight';
export function flashcardQueue(count:number,shuffleCards:boolean,random:()=>number=Math.random){
  const queue=Array.from({length:count},(_,i)=>i);
  if(shuffleCards)for(let i=queue.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]];}
  return queue;
}

export function parseDeck(text: string): { cards: Flashcard[]; error: string } {
  const lines = text.split(/\r?\n/).map((line, index) => ({ line: line.trim(), index: index + 1 })).filter(item => item.line);
  if (!lines.length) return { cards: [], error: 'Enter at least one card.' };
  if (lines.length > 100 || text.length > 60000) return { cards: [], error: 'Use at most 100 cards and 60,000 characters.' };
  const cards: Flashcard[] = [];
  for (const { line, index } of lines) {
    const separator = line.indexOf('|');
    const front = line.slice(0, separator).trim();
    const back = line.slice(separator + 1).trim();
    if (separator < 0 || !front || !back) return { cards: [], error: 'Line ' + index + ': enter a question, |, and an answer.' };
    if (front.length > 300 || back.length > 300) return { cards: [], error: 'Line ' + index + ': keep each side within 300 characters.' };
    cards.push({ front, back });
  }
  return { cards, error: '' };
}

export function rateCard(queue: number[], known: number, again: boolean) {
  if (!queue.length) return { queue, known };
  const [first, ...rest] = queue;
  return { queue: again ? [...rest, first] : rest, known: known + (again ? 0 : 1) };
}

export const TYPING_PASSAGES = [
  { name: 'Everyday', text: 'A little progress each day adds up. Start with a clear goal, remove distractions, and give yourself time to learn. Review your work before moving on to the next task.' },
  { name: 'Work email', text: 'Thanks for sharing the update. I have reviewed the draft and added a few suggestions. Please send the revised version by Friday so we can prepare for next week.' },
  { name: 'Numbers and symbols', text: 'The order includes 12 notebooks at $4.50 each, plus $6.00 shipping. Check the delivery address, confirm the total, and save a copy of the receipt for your records.' },
] as const;

export function typingStats(target: string, typed: string, elapsedSeconds: number) {
  const length = Math.min(target.length, typed.length);
  let correct = 0;
  for (let i = 0; i < length; i++) if (target[i] === typed[i]) correct++;
  return {
    correct,
    accuracy: length ? Math.round(correct / length * 100) : 0,
    wpm: elapsedSeconds > 0 ? Math.round(correct / 5 / (elapsedSeconds / 60)) : 0,
  };
}

export type DailyTask = { id: number; title: string; priority: 'Normal' | 'High'; done: boolean };

export function parseSavedTasks(raw: string | null): DailyTask[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value) || value.length > 100) return [];
    const ids = new Set<number>();
    const valid = value.every(task => {
      if (!task || typeof task !== 'object' || !Number.isSafeInteger(task.id) || task.id < 1 || task.id >= Number.MAX_SAFE_INTEGER || ids.has(task.id) || typeof task.title !== 'string' || !task.title.trim() || task.title.length > 200 || (task.priority !== 'Normal' && task.priority !== 'High') || typeof task.done !== 'boolean') return false;
      ids.add(task.id);
      return true;
    });
    return valid ? value.map(task => ({ id: task.id, title: task.title, priority: task.priority, done: task.done })) : [];
  } catch { return []; }
}

export function summarizeTasks(tasks: DailyTask[]) {
  const done = tasks.filter(task => task.done).length;
  return { total: tasks.length, done, remaining: tasks.length - done };
}
