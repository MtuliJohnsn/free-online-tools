import { useState } from 'react';
import {
  ArrowRight,
  Clapperboard,
  LockKeyhole,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CATEGORIES, findTool, searchTools, type CategoryId } from '@/data/tools';
import { Link } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

const QUICK_TOOL_SLUGS = [
  'word-counter',
  'password-generator',
  'loan-calculator',
  'live-digital-clock',
  'age-calculator',
];
const QUICK_TOOLS = QUICK_TOOL_SLUGS.map(findTool).filter((tool) => tool !== undefined);

const TRUST_POINTS = [
  { icon: Zap, label: 'Free to use' },
  { icon: LockKeyhole, label: 'No account needed' },
  { icon: ShieldCheck, label: 'Simple and secure' },
];

export function HomePage() {
  useDocumentMeta({
    title: 'HABARI — Your Free Digital Toolbox',
    description:
      'Discover free online tools for calculations, text, dates, productivity and more. Simple, useful tools that work right in your browser.',
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategoryId>('all');
  const visibleTools = searchTools(searchQuery, selectedCategory === 'all' ? undefined : selectedCategory);

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#080b12] text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px] bg-[radial-gradient(ellipse_at_50%_-12%,rgba(99,102,241,0.22),transparent_58%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-72 -z-10 h-96 w-96 rounded-full bg-cyan-500/[0.07] blur-[120px]" />

      <section className="relative px-4 pb-24 pt-16 sm:px-6 sm:pb-32 sm:pt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-300/15 bg-indigo-300/[0.07] px-3.5 py-2 text-xs font-semibold tracking-wide text-indigo-200 shadow-[0_0_30px_rgba(99,102,241,0.08)]">
              <Sparkles className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              Your everyday digital toolbox
            </div>
            <h1 className="mt-7 max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
              Less busywork.
              <span className="mt-2 block bg-gradient-to-r from-cyan-200 via-indigo-200 to-violet-300 bg-clip-text text-transparent">
                More done.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
              Thoughtful, free tools for the little tasks that fill your day. Calculate, convert, write and plan — all in one beautifully simple place.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#tools"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950/40 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
              >
                Explore the tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/tool-finder"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/[0.07]"
              >
                Help me find a tool
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3" aria-label="HABARI benefits">
              {TRUST_POINTS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-sm text-slate-400">
                  <Icon className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div aria-hidden="true" className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-500/15 via-transparent to-cyan-400/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.11] bg-[#101521]/90 p-5 shadow-[0_32px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">HABARI toolkit</p>
                  <p className="mt-1 text-lg font-semibold text-white">A little help, right on time.</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/[0.07] text-cyan-200">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {QUICK_TOOLS.slice(0, 4).map((tool, index) => {
                  const Icon = tool.icon;
                  const accents = [
                    'from-cyan-400/15 to-blue-500/5 text-cyan-200',
                    'from-violet-400/15 to-fuchsia-500/5 text-violet-200',
                    'from-amber-300/15 to-orange-500/5 text-amber-200',
                    'from-emerald-300/15 to-teal-500/5 text-emerald-200',
                  ];
                  return (
                    <Link
                      key={tool.slug}
                      to={`/tools/${tool.slug}`}
                      className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-white/[0.15] hover:bg-white/[0.05]"
                    >
                      <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accents[index % accents.length]}`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="mt-4 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-100">{tool.name}</span>
                        <ArrowRight className="h-4 w-4 text-slate-600 transition group-hover:translate-x-0.5 group-hover:text-cyan-200" aria-hidden="true" />
                      </span>
                      <span className="mt-1 block line-clamp-2 text-xs leading-5 text-slate-500">{tool.summary}</span>
                    </Link>
                  );
                })}
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.06] bg-black/20 px-4 py-3">
                <span className="text-xs text-slate-500">Made for everyday moments</span>
                <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.7)]" />
                  Ready when you are
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tools" className="scroll-mt-24 px-4 pb-20 sm:px-6 sm:pb-24" aria-labelledby="tools-heading">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Find your next shortcut</p>
              <h2 id="tools-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Tools that make things easier.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">Search the collection or browse by category. Open a tool and get straight to it.</p>
            </div>
            <Link to="/tools" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 transition hover:text-cyan-200">
              View all tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setSelectedCategory('all');
                }}
                placeholder="Search tools..."
                aria-label="Search tools"
                className="min-h-12 w-full rounded-xl border border-white/10 bg-[#101521] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-400/15"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter tools by category">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                aria-pressed={selectedCategory === 'all'}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${selectedCategory === 'all' ? 'border-indigo-400/30 bg-indigo-400/15 text-indigo-100' : 'border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-white/20 hover:text-white'}`}
              >
                All tools
              </button>
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  aria-pressed={selectedCategory === category.id}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${selectedCategory === category.id ? 'border-indigo-400/30 bg-indigo-400/15 text-indigo-100' : 'border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-white/20 hover:text-white'}`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            {visibleTools.length > 0 ? (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {visibleTools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <li key={tool.slug}>
                      <Link
                        to={`/tools/${tool.slug}`}
                        className="group flex h-full min-h-44 flex-col rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#111722] to-[#0d111a] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300/25 hover:shadow-[0_16px_40px_rgba(0,0,0,0.25)]"
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-300/10 bg-indigo-300/[0.08] text-indigo-200 transition group-hover:border-cyan-300/20 group-hover:bg-cyan-300/[0.08] group-hover:text-cyan-200">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="text-sm font-semibold text-slate-100">{tool.name}</span>
                        </span>
                        <span className="mt-4 flex-1 text-sm leading-6 text-slate-400">{tool.summary}</span>
                        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-indigo-200 transition group-hover:text-cyan-200">
                          Open tool <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-5 py-14 text-center">
                <p className="font-semibold text-white">No tools found</p>
                <p className="mt-2 text-sm text-slate-400">Try another search or choose a different category.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-white/[0.018] px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="why-heading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">A better kind of utility</p>
            <h2 id="why-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Useful by design.<br />Simple by nature.</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">HABARI brings practical tools together, so you can spend less time looking and more time getting things done.</p>
            <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 transition hover:text-cyan-200">
              More about HABARI <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: Zap, title: 'Quick to use', text: 'Purpose-built tools get you to an answer without extra steps.' },
              { icon: LockKeyhole, title: 'No account needed', text: 'Open a tool and use it right away, without signing up.' },
              { icon: ShieldCheck, title: 'Made for everyday', text: 'A growing collection for the small tasks that matter.' },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-white/[0.08] bg-[#101521] p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400/15 to-cyan-400/10 text-cyan-200">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-sm font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20" aria-label="More from HABARI">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-3xl border border-violet-300/10 bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.16),transparent_55%),linear-gradient(135deg,#111522,#0d1119)] p-6 sm:p-9 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-200/10 bg-violet-300/[0.08] text-violet-200">
              <Clapperboard className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-white">Looking for something to watch?</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">Browse our curated list of legal free movie websites and streaming services.</p>
            </div>
          </div>
          <Link to="/free-movies" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-violet-300/25 hover:bg-violet-300/[0.08]">
            Explore free movies <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
