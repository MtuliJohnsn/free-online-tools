export type ResumeDraft = { name: string; headline: string; contact: string; summary: string; experience: string; education: string; skills: string };
export const EMPTY_RESUME: ResumeDraft = { name: '', headline: '', contact: '', summary: '', experience: '', education: '', skills: '' };
export function resumeSections(draft: ResumeDraft): { title: string; content: string }[] {
  return (['summary', 'experience', 'education', 'skills'] as const).filter(key => draft[key].trim()).map(key => ({ title: key[0].toUpperCase() + key.slice(1), content: draft[key].trim() }));
}
export function resumeText(draft: ResumeDraft): string {
  return [[draft.name, draft.headline, draft.contact].map(value => value.trim()).filter(Boolean).join('\n'), ...resumeSections(draft).map(section => section.title.toUpperCase() + '\n' + section.content)].filter(Boolean).join('\n\n') + '\n';
}
export type Habit = { id: number; name: string; days: boolean[] };
export type HabitWeek = { week: string; habits: Habit[] };
export function validDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const value = new Date(date + 'T12:00:00Z');
  return Number.isFinite(value.getTime()) && value.toISOString().slice(0, 10) === date;
}
export function mondayDate(date: string): string {
  if (!validDate(date)) return '';
  const value = new Date(date + 'T12:00:00Z');
  value.setUTCDate(value.getUTCDate() - (value.getUTCDay() + 6) % 7);
  return value.toISOString().slice(0, 10);
}
export function dateAtOffset(date: string, offset: number): string {
  if (!validDate(date)) return '';
  const value = new Date(date + 'T12:00:00Z');
  value.setUTCDate(value.getUTCDate() + offset);
  return value.toISOString().slice(0, 10);
}
export function parseHabitWeek(raw: string | null): HabitWeek | null {
  try {
    const data = JSON.parse(raw || 'null') as HabitWeek;
    if (!data || typeof data.week !== 'string' || !validDate(data.week) || mondayDate(data.week) !== data.week || !Array.isArray(data.habits) || data.habits.length > 20) return null;
    const seen = new Set<number>();
    for (const habit of data.habits) {
      if (!habit || !Number.isSafeInteger(habit.id) || habit.id < 0 || seen.has(habit.id) || typeof habit.name !== 'string' || !habit.name.trim() || habit.name.length > 80 || !Array.isArray(habit.days) || habit.days.length !== 7 || !habit.days.every(day => typeof day === 'boolean')) return null;
      seen.add(habit.id);
    }
    return data;
  } catch { return null; }
}
export function habitProgress(habits: Habit[]) {
  const done = habits.reduce((total, habit) => total + habit.days.filter(Boolean).length, 0);
  return { done, total: 7 * habits.length };
}
export type Grocery = { id: number; name: string; quantity: string; done: boolean };
export function parseGroceries(raw: string | null): Grocery[] {
  try {
    const data: unknown = JSON.parse(raw || '[]');
    if (!Array.isArray(data) || data.length > 100) return [];
    const seen = new Set<number>();
    for (const item of data) {
      if (!item || !Number.isSafeInteger(item.id) || item.id < 0 || seen.has(item.id) || typeof item.name !== 'string' || !item.name.trim() || item.name.length > 100 || typeof item.quantity !== 'string' || item.quantity.length > 30 || typeof item.done !== 'boolean') return [];
      seen.add(item.id);
    }
    return data as Grocery[];
  } catch { return []; }
}
export function splitBill(amount: number, tipPercent: number, people: number) {
  if (!Number.isFinite(amount) || amount < 0 || amount > 1000000 || !Number.isFinite(tipPercent) || tipPercent < 0 || tipPercent > 100 || !Number.isInteger(people) || people < 1 || people > 100) return null;
  const baseCents = Math.round((amount + Number.EPSILON) * 100);
  const tipCents = Math.round(baseCents * tipPercent / 100);
  const totalCents = baseCents + tipCents;
  const eachCents = Math.floor(totalCents / people);
  return { baseCents, tipCents, totalCents, eachCents, extraCount: totalCents % people };
}
export type MathMode = 'Mixed' | 'Addition' | 'Subtraction' | 'Multiplication' | 'Division';
export type Difficulty = 'Easy' | 'Challenge';
export type MathQuestion = { left: number; right: number; symbol: string; answer: number };
export function makeMathQuestion(mode: MathMode, difficulty: Difficulty, random: () => number = Math.random): MathQuestion {
  const int = (min: number, max: number) => min + Math.floor(random() * (max - min + 1));
  const operation = mode === 'Mixed' ? (['Addition','Subtraction','Multiplication','Division'] as const)[int(0, 3)] : mode;
  const limit = difficulty === 'Easy' ? 20 : 99;
  if (operation === 'Addition') { const left = int(1, limit), right = int(1, limit); return { left, right, symbol: '+', answer: left + right }; }
  if (operation === 'Subtraction') { const a = int(1, limit), b = int(1, limit); return { left: Math.max(a, b), right: Math.min(a, b), symbol: '−', answer: Math.abs(a - b) }; }
  const factorLimit = difficulty === 'Easy' ? 10 : 15;
  const a = int(1, factorLimit), b = int(1, factorLimit);
  if (operation === 'Multiplication') return { left: a, right: b, symbol: '×', answer: a * b };
  return { left: a * b, right: b, symbol: '÷', answer: a };
}
