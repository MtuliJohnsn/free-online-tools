import { useState } from 'react';
import {
  ArrowRight,
  Clapperboard,
  Gamepad2,
  LockKeyhole,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CATEGORIES, findTool, searchTools, type CategoryId } from '@/data/tools';
import { TOOL_WORKFLOWS } from '@/data/toolWorkflows';
import { AI_TOOL_DIRECTORY } from '@/data/aiTools';
import { Link } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

const QUICK_TOOL_SLUGS = [
  'english-vocabulary-quiz',
  'flashcard-study',
  'qr-code-generator',
  'pdf-to-image-converter',
  'word-to-pdf-converter',
  'photo-collage-maker',
  'gpa-calculator',
  'sudoku',
  'memory-game',
  'online-notepad',
  'calendar-generator',
  'signature-maker',
  'mortgage-calculator',
  'savings-goal-calculator',
  'debt-payoff-calculator',
  'fuel-cost-calculator',
  'car-payment-calculator',
  'wholesale-deal-calculator',
  'house-flip-profit-calculator',
  'rental-cash-flow-calculator',
  'renovation-budget-planner',
  'resume-builder',
  'habit-tracker',
  'grocery-list',
  'bill-splitter',
  'math-practice',
  'focus-timer',
  'typing-speed-test',
  'daily-task-planner',
  'seller-profit-calculator',
  'word-counter',
  'password-generator',
  'loan-calculator',
  'live-digital-clock',
  'age-calculator',
];
const QUICK_TOOLS = QUICK_TOOL_SLUGS.map(findTool).filter((tool) => tool !== undefined);
const FEATURED_AI_TOOLS = AI_TOOL_DIRECTORY.filter((tool) => tool.featured).slice(0, 6);

const TRUST_POINTS = [
  { icon: Zap, label: 'Free to use' },
  { icon: LockKeyhole, label: 'No account needed' },
  { icon: ShieldCheck, label: 'Browser-based utilities' },
];

export function HomePage() {
  useDocumentMeta({
    title: 'Free Online Tools, Calculators & AI Guides',
    description:
      'Use free browser-based calculators, text and developer tools, or compare 100 AI services through practical guides, workflows and official links.',
  });

  const [price, setPrice] = useState('80');
  const [discount, setDiscount] = useState('25');
  const [shipping, setShipping] = useState('5');
  const validBudget = [price, discount, shipping].every(value => value.trim() !== '' && Number.isFinite(Number(value)) && Number(value) >= 0) && Number(discount) <= 100;
  const total = Number(price) * (1 - Number(discount) / 100) + Number(shipping);
  const money = (value: number) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategoryId>('all');
  const [showAll, setShowAll] = useState(false);
  const visibleTools = searchTools(searchQuery, selectedCategory === 'all' ? undefined : selectedCategory).filter(tool => tool.category !== 'ai');
  const displayedTools = showAll ? visibleTools : visibleTools.slice(0, 12);

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#11172b] text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[850px] bg-[radial-gradient(ellipse_at_50%_-18%,rgba(99,102,241,0.28),transparent_58%),radial-gradient(ellipse_at_88%_22%,rgba(34,211,238,0.12),transparent_34%),radial-gradient(ellipse_at_8%_46%,rgba(168,85,247,0.13),transparent_36%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-56 top-[26rem] -z-10 h-[32rem] w-[32rem] rounded-full bg-cyan-500/[0.08] blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-56 top-[56rem] -z-10 h-[34rem] w-[34rem] rounded-full bg-violet-500/[0.09] blur-[150px]" />

      <section className="habari-masthead relative px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:pt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-indigo-500/15 blur-[90px]" />
            <h1 className="max-w-3xl text-[3.05rem] font-extrabold leading-[1.02] tracking-[-0.065em] text-white sm:text-7xl lg:text-[5.5rem]">
              Practical tools.
              <span className="mt-3 block bg-gradient-to-r from-cyan-100 via-indigo-200 to-fuchsia-200 bg-clip-text pb-2 text-transparent">
                Real answers.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300/80 sm:text-lg sm:leading-8">
              Study vocabulary, create flashcards and QR codes, calculate costs, edit text, work with files and play free games. HABARI’s own tools run in your browser. Explore practical learning guides and independent AI guides.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#tools"
                className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-white/20 bg-gradient-to-br from-indigo-400 via-indigo-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(99,102,241,0.3),inset_0_1px_0_rgba(255,255,255,0.3)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_42px_rgba(99,102,241,0.42),inset_0_1px_0_rgba(255,255,255,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
              >
                Search all tools <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <Link
                to="/ai-tools"
                className="inline-flex min-h-13 items-center justify-center rounded-xl border border-white/[0.13] bg-white/[0.045] px-6 py-3.5 text-sm font-semibold text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
              >
                Explore AI directory
              </Link>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3" aria-label="Benefits of HABARI browser utilities">
              {TRUST_POINTS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5 text-sm text-slate-400">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-cyan-200/15 bg-cyan-200/[0.07]">
                    <Icon className="h-3.5 w-3.5 text-cyan-200" aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div aria-hidden="true" className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-indigo-500/25 via-violet-500/10 to-cyan-400/20 opacity-80 blur-3xl" />
            <div aria-hidden="true" className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-white/20 via-indigo-300/10 to-cyan-200/20 blur-sm" />
            <div className="relative overflow-hidden rounded-[1.65rem] border border-white/[0.16] bg-[#1c2540] p-5 shadow-[0_40px_120px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.13)] backdrop-blur-2xl sm:p-7">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-cyan-400/[0.12] blur-[80px]" />
              <div className="relative flex items-center justify-between border-b border-white/[0.1] pb-5">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-white">Popular tools</h2>
                  <p className="mt-1 text-sm text-slate-300">Quick access to everyday utilities</p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-200/20 bg-gradient-to-br from-cyan-200/15 to-indigo-400/10 text-cyan-100 shadow-[0_0_26px_rgba(103,232,249,0.12)]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <div className="relative mt-5 grid gap-3 sm:grid-cols-2">
                {QUICK_TOOLS.slice(0, 4).map((tool, index) => {
                  const Icon = tool.icon;
                  const accents = [
                    'from-cyan-300/20 to-blue-500/5 text-cyan-100 ring-cyan-200/10',
                    'from-violet-300/20 to-fuchsia-500/5 text-violet-100 ring-violet-200/10',
                    'from-amber-200/20 to-orange-500/5 text-amber-100 ring-amber-200/10',
                    'from-emerald-200/20 to-teal-500/5 text-emerald-100 ring-emerald-200/10',
                  ];
                  return (
                    <Link
                      key={tool.slug}
                      to={`/tools/${tool.slug}`}
                      className="group rounded-2xl border border-white/[0.09] bg-white/[0.035] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.055)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/[0.18] hover:bg-white/[0.07] hover:shadow-[0_14px_38px_rgba(0,0,0,0.25)]"
                    >
                      <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accents[index % accents.length]} ring-1`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="mt-4 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-100">{tool.name}</span>
                        <ArrowRight className="h-4 w-4 text-slate-600 transition group-hover:translate-x-0.5 group-hover:text-cyan-200" aria-hidden="true" />
                      </span>
                      <span className="mt-1.5 block line-clamp-2 text-xs leading-5 text-slate-400">{tool.summary}</span>
                    </Link>
                  );
                })}
              </div>
              <Link to="/tools" className="relative mt-4 flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm font-semibold text-slate-100 hover:bg-white/10">View the full collection <ArrowRight className="h-4 w-4 text-cyan-200" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6" aria-labelledby="quick-budget">
        <div className="rounded-2xl border border-white/15 bg-white/[0.045] p-6 sm:p-8">
          <h2 id="quick-budget" className="text-2xl font-semibold text-white">Is that sale really a better deal?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">Try a quick price check including shipping. Change the sample amounts to compare an offer with your budget. Results exclude taxes and other fees.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {[{label:'Original price ($)', value:price, change:setPrice}, {label:'Discount (%)', value:discount, change:setDiscount}, {label:'Shipping ($)', value:shipping, change:setShipping}].map(field => (
              <label key={field.label} className="block text-sm text-slate-200">{field.label}
                <input type="number" min="0" max={field.label === 'Discount (%)' ? 100 : undefined} step="any" value={field.value} onChange={event => field.change(event.target.value)} className="mt-2 block w-full rounded-xl border border-white/20 bg-[#111522] p-3 text-white" />
              </label>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-black/25 p-4" role="status">
            {validBudget && Number.isFinite(total) ? <><p className="text-sm text-slate-300">Estimated total before tax</p><p className="mt-1 text-3xl font-semibold text-white">{money(total)}</p><p className="mt-2 text-sm text-slate-300">Item discount: {money(Number(price) * Number(discount) / 100)}. Shipping is added after the discount.</p></> : <p className="text-sm text-slate-200">Enter nonnegative amounts and a discount from 0 to 100%.</p>}
          </div>
          <Link to="/tools/discount-calculator" className="mt-5 inline-block text-sm font-semibold text-cyan-200">Explore the full discount calculator</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6" aria-labelledby="free-games-home"><div className="rounded-3xl border border-amber-200/20 bg-gradient-to-br from-[#31252a] to-[#192842] p-5 sm:p-8"><div className="flex flex-wrap items-center justify-between gap-4"><div><div className="flex items-center gap-2 text-amber-200"><Gamepad2 aria-hidden="true" size={22}/><h2 id="free-games-home" className="text-2xl font-black tracking-tight text-white">Free games</h2></div><p className="mt-2 text-sm text-slate-300">Take a break with chess, puzzles and original mini-games. No account needed.</p></div><Link to="/games" className="rounded-xl bg-amber-300 px-4 py-3 font-bold text-slate-900 hover:bg-amber-200">Browse games</Link></div><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{['chess','chase-game','four-in-a-row','sudoku'].map(slug=>{const game=findTool(slug);return game?<Link key={slug} to={'/tools/'+slug} className="group flex min-w-0 items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-amber-300/50 hover:bg-white/10"><span className="rounded-xl bg-amber-300/15 p-2 text-amber-200"><game.icon size={22} aria-hidden="true"/></span><span className="min-w-0"><strong className="block text-white">{game.name}</strong><span className="mt-1 block text-xs leading-5 text-slate-300">{game.summary}</span></span></Link>:null;})}</div></div></section>
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6" aria-labelledby="task-collections-home"><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 id="task-collections-home" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Find tools for what you do</h2><p className="mt-2 text-sm text-slate-300">Browse connected utilities by task, not just by category.</p></div><Link to="/tools" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:underline">All tools <ArrowRight size={16} aria-hidden="true"/></Link></div><div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">{TOOL_WORKFLOWS.map(group=><Link key={group.id} to={'/tools?workflow='+group.id} className="group min-w-0 rounded-2xl border border-white/10 bg-white/[0.045] p-4 hover:border-cyan-300/30 hover:bg-white/[0.075]"><span className="flex items-center justify-between gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{background:group.wash}} aria-hidden="true"/><span className="text-xs text-slate-400">{group.slugs.length} tools</span></span><h3 className="mt-2 text-sm font-bold text-white sm:text-base">{group.label}</h3><p className="mt-1 text-xs leading-5 text-slate-400 hidden sm:block">{group.description}</p></Link>)}</div></section>

      <section id="tools" className="scroll-mt-24 px-4 pb-24 sm:px-6 sm:pb-28" aria-labelledby="tools-heading">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">Find your next shortcut</p>
              <h2 id="tools-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-[2.6rem]">Tools that make things easier.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">Search the collection or browse by category. Open a tool and get straight to it.</p>
            </div>
            <Link to="/tools" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 transition hover:text-cyan-200">
              View all tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setShowAll(false);
                  setSelectedCategory('all');
                }}
                placeholder="Search tools..."
                aria-label="Search tools"
                className="min-h-12 w-full rounded-xl border border-white/[0.1] bg-white/[0.035] py-3 pl-11 pr-4 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] outline-none backdrop-blur-xl transition placeholder:text-slate-500 focus:border-indigo-300/40 focus:ring-2 focus:ring-indigo-300/15"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter tools by category">
              <button
                type="button"
                onClick={() => { setSelectedCategory('all'); setShowAll(false); }}
                aria-pressed={selectedCategory === 'all'}
                className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium transition ${selectedCategory === 'all' ? 'border-indigo-200/25 bg-gradient-to-r from-indigo-400/20 to-violet-400/15 text-indigo-100 shadow-[0_0_22px_rgba(129,140,248,0.1)]' : 'border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-white/20 hover:text-white'}`}
              >
                All tools
              </button>
              {CATEGORIES.filter(category => category.id !== 'ai').map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => { setSelectedCategory(category.id); setShowAll(false); }}
                  aria-pressed={selectedCategory === category.id}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium transition ${selectedCategory === category.id ? 'border-indigo-200/25 bg-gradient-to-r from-indigo-400/20 to-violet-400/15 text-indigo-100 shadow-[0_0_22px_rgba(129,140,248,0.1)]' : 'border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-white/20 hover:text-white'}`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <p role="status" className="mt-5 text-sm text-slate-300">{visibleTools.length} matching browser tools</p>
          <div className="mt-7">
            {visibleTools.length > 0 ? (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {displayedTools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <li key={tool.slug}>
                      <Link
                        to={`/tools/${tool.slug}`}
                        className="group relative flex h-full min-h-48 flex-col overflow-hidden rounded-2xl border border-white/[0.085] bg-gradient-to-br from-white/[0.055] via-[#111520]/90 to-[#0c1018]/95 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.055)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-indigo-200/25 hover:shadow-[0_20px_50px_rgba(0,0,0,0.34),0_0_28px_rgba(99,102,241,0.08)]"
                      >
                        <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-36 w-36 rounded-full bg-indigo-400/0 blur-3xl transition duration-500 group-hover:bg-indigo-400/15" />
                        <span className="relative flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-200/10 bg-gradient-to-br from-indigo-300/15 to-cyan-300/[0.06] text-indigo-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition group-hover:border-cyan-200/20 group-hover:text-cyan-100">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="text-sm font-semibold text-slate-100">{tool.name}</span>
                        </span>
                        <span className="relative mt-4 flex-1 text-sm leading-6 text-slate-400">{tool.summary}</span>
                        <span className="relative mt-4 inline-flex items-center gap-2 text-xs font-semibold text-indigo-200 transition group-hover:text-cyan-100">
                          Open free tool <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-5 py-14 text-center">
                <p className="font-semibold text-white">No tools found</p>
                <p className="mt-2 text-sm text-slate-400">Try another search or choose a different category. For third-party AI services, browse our AI directory.</p>
              </div>
            )}
          </div>
          {visibleTools.length > 12 && (
            <div className="mt-8 flex justify-center">
              <button type="button" onClick={() => setShowAll((value) => !value)} className="rounded-xl border border-indigo-300/30 bg-indigo-400/10 px-6 py-3 text-sm font-semibold text-indigo-100 hover:bg-indigo-400/20">
                {showAll ? 'Show fewer tools' : `Show all ${visibleTools.length} results`}
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-[#101425] px-4 py-12 sm:px-6" aria-labelledby="ai-workbench-title">
        <div className="mx-auto max-w-7xl">
          <h2 id="ai-workbench-title" className="text-2xl font-semibold text-white sm:text-3xl">AI workflow tools</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">Prepare clearer prompts, estimate API costs, review text for common private details, and validate JSONL datasets. These utilities work locally without sending requests to an AI model.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {['ai-prompt-builder','ai-token-cost-estimator','ai-text-redactor','ai-jsonl-validator'].map(slug => {
              const tool = findTool(slug);
              if (!tool) return null;
              const Icon = tool.icon;
              return <Link key={slug} to={'/tools/'+slug} className="group rounded-xl border border-white/10 bg-white/[0.045] p-5 transition hover:border-indigo-300/50"><Icon className="mb-3 h-6 w-6 text-indigo-200" aria-hidden="true"/><h3 className="font-semibold text-white">{tool.name}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{tool.summary}</p><span className="mt-4 inline-flex gap-2 text-sm font-semibold text-indigo-200">Open tool <ArrowRight className="h-4 w-4" aria-hidden="true"/></span></Link>;
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-[#0b1019] px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="using-tools-heading">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">A practical starting point</p>
          <h2 id="using-tools-heading" className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            Choose a tool that fits the task.
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">
            Different tasks need different checks. Use these quick pointers to choose a useful starting point, understand the result and know when to verify it elsewhere.
          </p>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <h3 className="text-base font-semibold text-white">Calculations and estimates</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Use the percentage calculator for a share or change, the discount calculator to compare a sale price, and the loan calculator to explore fixed-rate repayment scenarios. Check the inputs, units and assumptions before using a figure in a financial decision.
              </p>
              <Link to="/tools?category=calculators" className="mt-4 inline-flex text-sm font-semibold text-cyan-200 hover:text-white">Browse calculators <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <h3 className="text-base font-semibold text-white">Writing and text preparation</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Check word and character limits before submitting, then use case conversion to adjust headings or labels. A formatting tool changes presentation; it does not proofread facts, spelling or meaning.
              </p>
              <Link to="/tools?category=text" className="mt-4 inline-flex text-sm font-semibold text-cyan-200 hover:text-white">Browse text tools <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <h3 className="text-base font-semibold text-white">Developer and data utilities</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Format JSON to inspect its structure, test a regular expression against sample text, or convert data between supported formats. Validate the output in the application that will use it, especially when data types or encoding matter.
              </p>
              <Link to="/tools?category=developer" className="mt-4 inline-flex text-sm font-semibold text-cyan-200 hover:text-white">Browse developer tools <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <h3 className="text-base font-semibold text-white">Dates, time and planning</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Use the age calculator for calendar-date comparisons, the live digital and analog world clock to compare current times, and the world time converter for a particular date and time. Confirm time zones and daylight-saving changes before scheduling important events.
              </p>
              <Link to="/tools?category=datetime" className="mt-4 inline-flex text-sm font-semibold text-cyan-200 hover:text-white">Browse date and time tools <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
            </article>
          </div>
          <p className="mt-7 max-w-4xl text-xs leading-6 text-slate-500">
            HABARI tools are intended for general practical use. Results depend on the information entered and the tool's stated limitations. Verify important financial, legal, security or technical decisions with an appropriate authoritative source.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6" aria-labelledby="workflows-heading">
        <div className="mx-auto max-w-7xl">
          <h2 id="workflows-heading" className="text-2xl font-semibold text-white">Learn by doing: practical tool workflows</h2>
          <p className="mt-3 text-slate-300">Try these sample tasks and compare your results with the worked answers before using your own data.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 p-5 text-slate-300">
              <h3 className="font-semibold text-white">Compare two sale prices</h3>
              <p className="mt-3 text-sm leading-7">A $80 item with 25% off costs $60. A $75 item with 15% off costs $63.75. Compare the final prices rather than the discount labels. The first saves another $3.75 before tax or shipping.</p>
              <p className="mt-3 text-sm leading-7">If the first shop charges $5 shipping and the second offers free shipping, the totals become $65 and $63.75. The second is now cheaper.</p>
              <Link to="/tools/discount-calculator" className="mt-4 inline-block text-sm font-semibold text-cyan-200">Try the discount calculator</Link>
            </article>
            <article className="rounded-2xl border border-white/10 p-5 text-slate-300">
              <h3 className="font-semibold text-white">Prepare a short presentation</h3>
              <p className="mt-3 text-sm leading-7">For a three-minute talk at 130 words per minute, start with a budget of 390 words. Reserve 30 seconds for pauses and transitions: that leaves about 325 spoken words.</p>
              <p className="mt-3 text-sm leading-7">Paste your draft into the word counter, shorten repeated ideas, then rehearse aloud with a timer. Reading estimates cannot account for every pause or audience question.</p>
              <Link to="/tools/word-counter" className="mt-4 inline-block text-sm font-semibold text-cyan-200">Check your draft length</Link>
            </article>
            <article className="rounded-2xl border border-white/10 p-5 text-slate-300">
              <h3 className="font-semibold text-white">Inspect structured data</h3>
              <p className="mt-3 text-sm leading-7">In JSON, a quantity of 2 is a number, while a quantity of "2" is a string. Formatting makes indentation clearer but should not change those types. A trailing comma after the final property is invalid in standard JSON.</p>
              <p className="mt-3 text-sm leading-7">Try a small sample with a product name, numeric quantity and boolean availability. Check syntax, then confirm that the receiving application accepts those fields and types. Never paste credentials.</p>
              <Link to="/tools/json-formatter" className="mt-4 inline-block text-sm font-semibold text-cyan-200">Try the JSON formatter</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="relative border-y border-white/[0.07] bg-gradient-to-r from-indigo-400/[0.035] via-white/[0.018] to-cyan-300/[0.035] px-4 py-20 sm:px-6 sm:py-24" aria-labelledby="why-heading">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-1/4 top-0 h-px bg-gradient-to-r from-transparent via-indigo-200/25 to-transparent" />
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-200">A better kind of utility</p>
            <h2 id="why-heading" className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-4xl">Useful by design.<br />Simple by nature.</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">HABARI brings practical tools together, so you can spend less time looking and more time getting things done.</p>
            <Link to="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 transition hover:text-cyan-200">
              More about HABARI <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Zap, title: 'Quick to use', text: 'Purpose-built tools get you to an answer without extra steps.' },
              { icon: LockKeyhole, title: 'No account needed', text: 'Open a tool and use it right away, without signing up.' },
              { icon: ShieldCheck, title: 'Made for everyday', text: 'A growing collection for the small tasks that matter.' },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-white/[0.1] bg-white/[0.035] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-200/10 bg-gradient-to-br from-indigo-300/15 to-cyan-300/[0.08] text-cyan-100">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-sm font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ai-tools" className="scroll-mt-24 border-y border-violet-200/10 bg-[#0b0d18] px-4 py-20 sm:px-6 sm:py-24" aria-labelledby="ai-edition-heading">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-fuchsia-200">THE HABARI AI EDITION</p>
              <h2 id="ai-edition-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Explore AI tools by what you need to do.</h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">Start with these selected services. Each HABARI guide explains what the tool does, when it is useful, a practical workflow, access considerations and questions to check before using it.</p>
            </div>
            <Link to="/ai-tools" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-violet-200/20 bg-violet-300/10 px-4 py-3 text-sm font-semibold text-violet-100 transition hover:bg-violet-300/15">
              Browse all {AI_TOOL_DIRECTORY.length} AI guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_AI_TOOLS.map((tool) => (
              <li key={tool.slug}>
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-fuchsia-200">{tool.category}</p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{tool.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{tool.description}</p>
                  <p className="mt-3 text-xs leading-5 text-slate-400"><span className="font-semibold text-slate-300">Useful for:</span> {tool.bestFor}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-5 text-sm font-semibold">
                    <Link to={tool.guideUrl} className="inline-flex items-center gap-1.5 text-cyan-200 hover:text-white">Read HABARI guide <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                    <a href={tool.url} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white">Official website</a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs leading-6 text-slate-500">Tool features, pricing, availability and usage limits can change. Check each provider’s official website before relying on a feature or purchasing a plan.</p>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 sm:py-24" aria-label="More from HABARI">
        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-7 overflow-hidden rounded-[1.75rem] border border-white/[0.12] bg-gradient-to-br from-white/[0.07] via-[#111522]/90 to-[#0c1018] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-2xl sm:p-10 md:flex-row md:items-center">
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full bg-violet-500/[0.17] blur-[90px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 left-1/3 h-64 w-64 rounded-full bg-cyan-400/[0.08] blur-[90px]" />
          <div className="relative flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-200/15 bg-gradient-to-br from-violet-300/15 to-indigo-400/[0.06] text-violet-100 shadow-[0_0_25px_rgba(167,139,250,0.1)]">
              <Clapperboard className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-white">Looking for something to watch?</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">Browse our curated list of legal free movie websites and streaming services.</p>
            </div>
          </div>
          <Link to="/free-movies" className="relative inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.05] px-4 py-2.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition hover:border-violet-200/25 hover:bg-white/[0.09]">
            Explore free movies <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
