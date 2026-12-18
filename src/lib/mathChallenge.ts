export const ROUND_LENGTH = 10;
export const PASS_SCORE = 5;
export const MATH_LEVELS = [
  { name: 'Beginner', topics: 'Arithmetic, patterns and simple word problems' },
  { name: 'Easy', topics: 'Fractions, decimals, percentages and ratios' },
  { name: 'Intermediate', topics: 'Algebra, rates, averages and sequences' },
  { name: 'Difficult', topics: 'Systems, geometry, probability and quadratics' },
  { name: 'Advanced', topics: 'Logarithms, trigonometry, quadratics and counting' },
  { name: 'Expert', topics: 'Derivatives, integrals, limits and polynomial functions' },
  { name: 'Master', topics: 'Multi-step calculus, combinatorics, matrices and series' },
] as const;
export type ChallengeQuestion = { topic: string; prompt: string; answer: number; solution: string; options: number[] | null };
export type MathProgress = { unlocked: number; best: number[]; completed: boolean };
export const MATH_PROGRESS_KEY = 'habari.math-challenge.v1';
export function freshMathProgress(): MathProgress {
  return { unlocked: 0, best: MATH_LEVELS.map(() => 0), completed: false };
}
export function readMathProgress(raw: string | null): MathProgress {
  try {
    const parsed = JSON.parse(raw ?? 'null');
    if (!parsed || !Array.isArray(parsed.best) || parsed.best.length !== MATH_LEVELS.length ||
      !parsed.best.every((v: unknown) => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= ROUND_LENGTH)) return freshMathProgress();
    const best: number[] = parsed.best;
    let unlocked = 0;
    while (unlocked < MATH_LEVELS.length - 1 && best[unlocked] >= PASS_SCORE) unlocked++;
    return { unlocked, best: best.map((score, i) => i <= unlocked ? score : 0), completed: unlocked === MATH_LEVELS.length - 1 && best[unlocked] >= PASS_SCORE };
  } catch { return freshMathProgress(); }
}
export function recordMathRound(progress: MathProgress, level: number, correct: number): MathProgress {
  if (!Number.isInteger(level) || level < 0 || level > progress.unlocked || !Number.isInteger(correct) || correct < 0 || correct > ROUND_LENGTH) return progress;
  const best = [...progress.best];
  best[level] = Math.max(best[level], correct);
  return readMathProgress(JSON.stringify({ best }));
}
function shuffled<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
const q = (topic: string, prompt: string, answer: number, solution: string): ChallengeQuestion =>
  ({ topic, prompt, answer, solution, options: null });
const choose2 = (n: number) => n * (n - 1) / 2;
const choose3 = (n: number) => n * (n - 1) * (n - 2) / 6;

// Five independently parameterized problem types per level. Distinct ranges
// for n on each pass ensure ten different prompts in every round.
export function makeChallengeQuestion(level: number, kind: number, n: number, m: number): ChallengeQuestion {
  if (level === 0) {
    switch (kind) {
      case 0: return q('Number patterns', 'What comes next? ' + [n, n+m, n+2*m, n+3*m].join(', ') + ', …', n+4*m, 'Each term increases by ' + m + '. Add it to ' + (n+3*m) + '.');
      case 1: return q('Word problem', 'You have ' + (n+4*m) + ' pencils and give away ' + (2*m) + '. How many remain?', n+2*m, 'Subtract ' + (2*m) + ' from ' + (n+4*m) + '.');
      case 2: return q('Missing number', '? + ' + m + ' = ' + (n+m) + '. Find the missing number.', n, 'Subtract ' + m + ' from both sides.');
      case 3: return q('Groups', 'There are ' + n + ' bags with ' + m + ' apples each. How many apples in total?', n*m, 'Multiply the number of bags by the apples per bag: ' + n + ' × ' + m + '.');
      default: return q('Order of operations', n + ' + ' + m + ' × 2 = ?', n+2*m, 'Multiply ' + m + ' by 2 first, then add ' + n + '.');
    }
  }
  if (level === 1) {
    switch (kind) {
      case 0: return q('Fractions', 'What is 3/4 of ' + (4*n) + '?', 3*n, 'One quarter is ' + n + '; multiply by 3.');
      case 1: return q('Percentages', 'A $' + (10*n) + ' item is discounted by 20%. What is its new price in dollars?', 8*n, 'Pay 80% of the original price: 0.8 × ' + (10*n) + '.');
      case 2: return q('Ratios', 'Red and blue beads are in a 2:3 ratio. There are ' + (5*n) + ' beads total. How many are blue?', 3*n, 'There are 5 equal parts, each with ' + n + ' beads. Blue has 3 parts.');
      case 3: return q('Decimals', 'Calculate ' + (n+0.25) + ' + ' + (m+0.5) + '.', n+m+0.75, 'Add the whole parts and the decimal parts separately: 0.25 + 0.5 = 0.75.');
      default: return q('Unit conversion', 'A walk takes ' + n + ' hours and ' + (5*m) + ' minutes. What is the total in minutes?', 60*n+5*m, 'Multiply hours by 60 and add ' + (5*m) + ' minutes.');
    }
  }
  if (level === 2) {
    switch (kind) {
      case 0: return q('Linear equations', m + 'x + ' + n + ' = ' + (m*(n+1)+n) + '. Find x.', n+1, 'Subtract ' + n + ', then divide both sides by ' + m + '.');
      case 1: return q('Rates', 'A cyclist covers ' + (n*m) + ' km in ' + m + ' hours. At that rate, how far in ' + (m+2) + ' hours?', n*(m+2), 'Speed = distance ÷ time = ' + n + ' km/h. Multiply by ' + (m+2) + ' hours.');
      case 2: return q('Averages', 'The mean of ' + n + ', ' + (n+2*m) + ' and x is ' + (n+m+1) + '. Find x.', n+m+3, 'The total must be 3 × ' + (n+m+1) + '. Subtract the two known values.');
      case 3: return q('Sequences', 'An arithmetic sequence starts at ' + n + ' and increases by ' + m + '. What is its 12th term?', n+11*m, 'Use first term + (12 − 1) × common difference.');
      default: return q('Area and perimeter', 'A rectangle has perimeter ' + (2*n+2*m) + ' cm and width ' + m + ' cm. Find its area in cm².', n*m, 'Half the perimeter is ' + (n+m) + '. Subtract the width to get length ' + n + ', then multiply length by width.');
    }
  }
  if (level === 3) {
    switch (kind) {
      case 0: return q('Simultaneous equations', 'x + y = ' + (n+m) + ' and 2x + 3y = ' + (2*n+3*m) + '. Find x.', n, 'Subtract twice the first equation from the second to get y = ' + m + '. Substitute into x + y.');
      case 1: return q('Pythagorean theorem', 'A right triangle has legs ' + (3*n) + ' cm and ' + (4*n) + ' cm. Find the hypotenuse in cm.', 5*n, 'Use c² = a² + b² = ' + (25*n*n) + '. Take the positive square root.');
      case 2: return q('Probability', 'A bag has ' + n + ' red and ' + (3*n) + ' blue balls. Two draws are independent with replacement. What is the probability both are red, as a decimal or fraction?', 1/16, 'One red draw has probability 1/4. Multiply 1/4 by 1/4 = 1/16.');
      case 3: return q('Quadratics', 'Find the larger root of x² − ' + (2*n+m) + 'x + ' + (n*(n+m)) + ' = 0.', n+m, 'Factor as (x − ' + n + ')(x − ' + (n+m) + ') = 0. The larger root is ' + (n+m) + '.');
      default: return q('Compound percentages', 'A value of ' + (100*n) + ' first increases 20%, then decreases 10%. What is the final value?', 108*n, 'Multiply the original value by 1.2 and then by 0.9. The combined multiplier is 1.08.');
    }
  }
  if (level === 4) {
    switch (kind) {
      case 0: return q('Logarithmic equations', 'Solve log₂(x − ' + n + ') = ' + m + '.', n+2**m, 'Rewrite in exponential form: x − ' + n + ' = 2^' + m + '. Add ' + n + '.');
      case 1: return q('Trigonometry', 'If θ is acute and sin θ = 3/5, a right triangle has hypotenuse ' + (5*n) + '. Find the adjacent side.', 4*n, 'cos θ = √(1 − 9/25) = 4/5. Multiply by the hypotenuse.');
      case 2: return q('Quadratic vertex', 'Find the minimum value of f(x) = x² − ' + (2*n) + 'x + ' + (n*n+m) + '.', m, 'Complete the square: f(x) = (x − ' + n + ')² + ' + m + '. The squared term cannot be negative.');
      case 3: return q('Combinatorics', 'From ' + (n+5) + ' people, how many distinct 3-person committees can be formed when order does not matter?', choose3(n+5), 'Use combinations C(' + (n+5) + ', 3) = ' + (n+5) + ' × ' + (n+4) + ' × ' + (n+3) + ' ÷ 6.');
      default: return q('Geometric sequences', 'A geometric sequence begins with ' + n + ' and has common ratio 2. Find the sum of the first ' + m + ' terms.', n*(2**m-1), 'Use S = a(r^k − 1)/(r − 1) with a = ' + n + ', r = 2 and k = ' + m + '.');
    }
  }
  if (level === 5) {
    switch (kind) {
      case 0: return q('Differentiation', 'For f(x) = ' + m + 'x³ − ' + n + 'x² + 4x, what is f′(2)?', 12*m-4*n+4, 'Differentiate: f′(x) = ' + (3*m) + 'x² − ' + (2*n) + 'x + 4. Substitute x = 2.');
      case 1: return q('Definite integral', 'Evaluate the integral of (' + (3*m) + 'x² + ' + (2*n) + 'x) from x = 0 to x = 2.', 8*m+4*n, 'An antiderivative is ' + m + 'x³ + ' + n + 'x². Evaluate at 2 and subtract its value at 0.');
      case 2: return q('Limits', 'Find the limit of (x² − ' + (n*n) + ')/(x − ' + n + ') as x approaches ' + n + '.', 2*n, 'Factor the numerator and cancel x − ' + n + ' for x ≠ ' + n + '. The remaining expression is x + ' + n + '.');
      case 3: return q('Optimization', 'A rectangle has perimeter ' + (4*n) + ' cm. What is its maximum possible area in cm²?', n*n, 'With semiperimeter ' + (2*n) + ', A(x) = x(' + (2*n) + ' − x). The vertex is x = ' + n + ', giving a square.');
      default: return q('Polynomial functions', 'For f(x) = (x − ' + n + ')(x + ' + m + '), find f′(' + n + ').', n+m, 'By the product rule, f′(x) = (x + ' + m + ') + (x − ' + n + '). Evaluate at x = ' + n + '.');
    }
  }
  switch (kind) {
    case 0: return q('Integration by substitution', 'Evaluate the integral of 2x(x² + ' + n + ')² from x = 0 to x = 2. Multiply the result by 3; enter that number.', (n+4)**3-n**3, 'Substitute u = x² + ' + n + ', du = 2x dx. The limits become ' + n + ' and ' + (n+4) + '. Use u³/3, then multiply by 3.');
    case 1: return q('Combinatorics', 'A group has ' + (n+3) + ' engineers and ' + (m+2) + ' designers. How many 3-person teams contain exactly two engineers and one designer?', choose2(n+3)*(m+2), 'Choose two engineers in C(' + (n+3) + ', 2) ways and one designer in ' + (m+2) + ' ways. Multiply.');
    case 2: return q('Linear algebra', 'Matrix A has rows [' + n + ', ' + m + '] and [3, 2]. Find det(2A).', 4*(2*n-3*m), 'det(A) = 2 × ' + n + ' − 3 × ' + m + '. Scaling both rows by 2 multiplies the determinant by 4.');
    case 3: return q('Infinite series', 'Evaluate the infinite sum ' + n + ' + ' + n + '/4 + ' + n + '/16 + … . Multiply the sum by 3 and enter the result.', 4*n, 'The common ratio is 1/4. The sum is ' + n + '/(1 − 1/4) = 4 × ' + n + '/3. Multiply by 3.');
    default: return q('Second derivative and composition', 'For f(x) = (x² + ' + n + ')³, find f″(2).', 6*(n+4)**2+96*(n+4), 'f′(x) = 6x(x² + ' + n + ')². Differentiate again: f″(x) = 6(x² + ' + n + ')² + 24x²(x² + ' + n + '). Substitute x = 2.');
  }
}

export function makeMathRound(level: number, random: () => number = Math.random): ChallengeQuestion[] {
  if (!Number.isInteger(level) || level < 0 || level >= MATH_LEVELS.length) throw new RangeError('Invalid math level');
  const questions = Array.from({ length: ROUND_LENGTH }, (_, i) => {
    const n = 2 + Math.floor(random() * 8) + 8 * Math.floor(i / 5);
    const m = 2 + Math.floor(random() * 6);
    const base = makeChallengeQuestion(level, i % 5, n, m);
    if (i % 2 === 0) return base;
    const step = Number.isInteger(base.answer) ? Math.max(1, Math.round(Math.abs(base.answer) / 10)) : base.answer === 1/16 ? 1/16 : 0.25;
    return { ...base, options: shuffled([base.answer, base.answer + step, base.answer + 2*step, base.answer - step], random) };
  });
  return shuffled(questions, random);
}
export function parseMathAnswer(input: string): number | null {
  const value = input.trim().replace(/−/g, '-');
  if (!value || value.length > 60) return null;
  if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) {
    const result = Number(value);
    return Number.isFinite(result) ? result : null;
  }
  const fraction = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(value);
  if (fraction) {
    const result = Number(fraction[1]) / Number(fraction[2]);
    return Number.isFinite(result) ? result : null;
  }
  return null;
}
export function checkMathAnswer(input: string, answer: number): boolean {
  const parsed = parseMathAnswer(input);
  return parsed !== null && Math.abs(parsed - answer) < 1e-9;
}
