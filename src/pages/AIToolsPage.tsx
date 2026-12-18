import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bot,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  Image,
  Mic2,
  Search,
  Sparkles,
  Video,
  WandSparkles,
  PenLine,
  LayoutGrid,
  Check,
  Star,
} from 'lucide-react';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { Link } from '@/lib/router';
import { AI_TOOL_DIRECTORY } from '@/data/aiTools';
import { REVIEWED_WORKFLOWS } from '@/data/reviewedAIWorkflows';

type Category =
  | 'All tools'
  | 'AI assistants'
  | 'Research & learning'
  | 'Images & design'
  | 'Video'
  | 'Writing'
  | 'Voice & music'
  | 'Coding'
  | 'Productivity'
  | 'Presentations'
  | 'Design'
  | 'Marketing & SEO'
  | 'Local AI'
  | 'AI Models & Platforms'
  | 'Data & analytics'
  | 'Customer support';

type AITool = {
  name: string;
  slug: string;
  category: Exclude<Category, 'All tools'>;
  description: string;
  bestFor: string;
  access: string;
  url: string;
  guideUrl: string;
  featured?: boolean;
};

const CATEGORIES: { name: Category; icon: typeof Bot }[] = [
  { name: 'All tools', icon: LayoutGrid },
  { name: 'AI assistants', icon: Bot },
  { name: 'Research & learning', icon: BookOpen },
  { name: 'Images & design', icon: Image },
  { name: 'Video', icon: Video },
  { name: 'Writing', icon: PenLine },
  { name: 'Voice & music', icon: Mic2 },
  { name: 'Coding', icon: Code2 },
  { name: 'Productivity', icon: BriefcaseBusiness },
  { name: 'Presentations', icon: Sparkles },
  { name: 'Design', icon: Image },
  { name: 'Marketing & SEO', icon: Search },
  { name: 'Local AI', icon: Code2 },
  { name: 'AI Models & Platforms', icon: Bot },
  { name: 'Data & analytics', icon: BookOpen },
  { name: 'Customer support', icon: BriefcaseBusiness },
];

const CATEGORY_DESCRIPTIONS: Record<Exclude<Category, 'All tools'>, string> = {
  'AI assistants': 'Choose an AI assistant for questions, brainstorming, explanations, planning and everyday problem-solving.',
  'Research & learning': 'Find tools that help you explore topics, understand source material, organize notes and support learning.',
  'Images & design': 'Explore tools for creating images, editing visuals, designing graphics and preparing creative assets.',
  Video: 'Compare tools for editing clips, creating video from prompts, adding captions and producing social content.',
  Writing: 'Find help with grammar, rewriting, tone, clarity, proofreading and improving written communication.',
  'Voice & music': 'Explore text-to-speech, voice generation, narration and AI-assisted music creation.',
  Coding: 'Discover coding assistants and AI editors that can explain code, suggest changes and support software development.',
  Productivity: 'Find tools that help organize information, connect apps, automate tasks and streamline everyday workflows.',
  Presentations: 'Compare tools for turning ideas, notes and source material into slide decks and visual presentations.',
  Design: 'Explore tools for interface mockups, website layouts, diagrams and visual design workflows.',
  'Marketing & SEO': 'Find services for keyword research, content optimization, campaign planning and marketing creative.',
  'Local AI': 'Explore desktop and self-hosted tools for running models or building AI workflows with more control over your setup.',
  'AI Models & Platforms': 'Discover model libraries and platforms for exploring machine-learning models, datasets and demos.',
  'Data & analytics': 'Compare tools that help analyze datasets, explore results and turn questions into data insights.',
  'Customer support': 'Explore platforms for website chat, customer questions and AI-assisted support workflows.',
};

const TOOLS: AITool[] = AI_TOOL_DIRECTORY;
const REVIEWED_COUNT = TOOLS.filter(tool => Object.prototype.hasOwnProperty.call(REVIEWED_WORKFLOWS, tool.slug)).length;

export function AIToolsPage() {
  useDocumentMeta({
    title: `${AI_TOOL_DIRECTORY.length} AI Tools Directory | Practical Guides & Official Links | HABARI`,
    description: `Compare ${AI_TOOL_DIRECTORY.length} AI tools for research, writing, images, video, audio, coding and productivity. Read practical HABARI guides and visit official provider websites.`,
  });

  const [category, setCategory] = useState<Category>('All tools');
  const [query, setQuery] = useState('');
  const [reviewedOnly, setReviewedOnly] = useState(false);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchesCategory = category === 'All tools' || tool.category === category;
      const matchesSearch = !term || [tool.name, tool.category, tool.description, tool.bestFor].join(' ').toLowerCase().includes(term);
      return matchesCategory && matchesSearch && (!reviewedOnly || Object.prototype.hasOwnProperty.call(REVIEWED_WORKFLOWS, tool.slug));
    });
  }, [category, query, reviewedOnly]);

  return (
    <div className="habari-content-page min-h-screen">
      <section className="habari-masthead relative overflow-hidden text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_18%,rgba(124,58,237,0.55),transparent_38%),radial-gradient(ellipse_at_88%_75%,rgba(6,182,212,0.34),transparent_35%),radial-gradient(ellipse_at_50%_110%,rgba(236,72,153,0.18),transparent_45%)]" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-indigo-100">
              <Sparkles className="h-4 w-4" /> THE HABARI AI EDITION
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your next great idea starts <span className="bg-gradient-to-r from-fuchsia-300 via-violet-300 to-cyan-200 bg-clip-text text-transparent">with the right AI.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore AI services for research, writing, image creation, video, coding and everyday work. Compare what each tool is useful for, follow a practical HABARI guide and visit the provider’s official website.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#browse-ai-tools" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-indigo-500 px-5 py-3 font-bold text-white shadow-xl shadow-violet-950/40 transition hover:-translate-y-0.5 hover:brightness-110">
                Explore AI tools <ArrowRight className="h-4 w-4" />
              </a>
              <span className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 backdrop-blur">
                {TOOLS.length} practical AI guides
              </span>
              <Link to="/ai-creative-tools" className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/30 bg-cyan-300/10 px-4 py-3 text-sm font-bold text-cyan-100 transition hover:bg-cyan-300/20">
                Explore 98 creative AI resources <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="mx-auto grid w-full max-w-sm grid-cols-2 gap-3">
            {[
              { icon: Bot, label: 'Ask & learn', color: 'from-violet-500/30 to-indigo-500/10' },
              { icon: Image, label: 'Create images', color: 'from-pink-500/30 to-rose-500/10' },
              { icon: Video, label: 'Make videos', color: 'from-cyan-500/30 to-blue-500/10' },
              { icon: Code2, label: 'Build & code', color: 'from-emerald-500/30 to-teal-500/10' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className={`flex min-h-32 flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-br ${color} p-5 shadow-2xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/30`}>
                <Icon className="h-7 w-7 text-white" />
                <span className="font-semibold text-white">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="browse-ai-tools" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary-700">Explore & discover</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Find your AI match</h2>
            <p className="mt-2 max-w-2xl text-slate-600">Search all {TOOLS.length} listings or filter by the kind of work you need to do. Every listing links to a matching HABARI guide with an overview, suggested workflow, strengths and questions to check before signing up.</p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-white px-4 py-2 text-sm font-bold text-violet-700 shadow-md shadow-violet-100 ring-1 ring-violet-100 sm:self-auto">
            <WandSparkles className="h-4 w-4 text-violet-600" /> Curated directory
          </div>
        </div>

        <div className="mt-7 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-violet-100 bg-white p-4 shadow-sm">
            <p className="font-bold text-slate-900">1. Start with your task</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">Decide whether you need help with research, writing, images, video, coding or automation.</p>
          </div>
          <div className="rounded-2xl border border-violet-100 bg-white p-4 shadow-sm">
            <p className="font-bold text-slate-900">2. Compare the practical details</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">Compare the task it supports, account requirements, current usage limits, supported formats and the provider’s privacy terms.</p>
          </div>
          <div className="rounded-2xl border border-violet-100 bg-white p-4 shadow-sm">
            <p className="font-bold text-slate-900">3. Review before relying on it</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">AI can make mistakes. Verify important facts and avoid sharing passwords or sensitive personal information.</p>
          </div>
        </div>


        <section aria-labelledby="choose-ai-tool" className="mt-8 rounded-3xl border border-violet-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">A practical buying guide</p>
          <h3 id="choose-ai-tool" className="mt-2 text-2xl font-extrabold text-slate-950">How to choose an AI tool that actually fits</h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">The most popular product is not automatically the best choice. Start with the job you need done, test the same small task in two or three suitable tools, then compare the quality of the result and the effort required to fix it.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-violet-50 p-5">
              <h4 className="font-bold text-slate-900">Before creating an account</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                <li>Confirm that the tool supports your task and required file formats.</li>
                <li>Check whether a free plan has meaningful limits, watermarks or export restrictions.</li>
                <li>Read how uploaded content is stored, used and deleted.</li>
                <li>Check whether you can export your work if you stop using the service.</li>
              </ul>
            </div>
            <div className="rounded-2xl bg-cyan-50 p-5">
              <h4 className="font-bold text-slate-900">A simple side-by-side test</h4>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700">
                <li>Choose one task with a clear definition of success.</li>
                <li>Use the same brief and source material in each tool.</li>
                <li>Score accuracy, usefulness, editing time and ease of use.</li>
                <li>Only pay if the improvement is worth the price and limitations.</li>
              </ol>
            </div>
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-500">HABARI’s descriptions are editorial summaries, not performance guarantees. Features, plans and terms can change; confirm current details with each provider.</p>
        </section>

        <section aria-labelledby="ai-task-guide" className="mt-8 rounded-3xl border border-violet-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-700">Choose by the job</p>
          <h3 id="ai-task-guide" className="mt-2 text-2xl font-extrabold text-slate-950">Which AI tools should you try first?</h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">Start with the task, not the brand. These pairs illustrate different ways to approach a job; they are not rankings or claims that one service is always better. Open the HABARI guides to understand each tool before visiting its provider.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { task: 'Research a topic', first: 'perplexity', second: 'notebooklm', reason: 'Perplexity is a starting point for exploring a topic and following linked sources. NotebookLM is useful when you want to ask questions about a collection of sources you provide.' },
              { task: 'Draft and improve writing', first: 'chatgpt', second: 'grammarly', reason: 'A general assistant can help develop and restructure a draft. A writing assistant can then help review clarity, grammar and tone.' },
              { task: 'Create visual content', first: 'canva', second: 'adobe-firefly', reason: 'A design platform helps assemble finished layouts and social graphics. An image-generation tool is more focused on creating or editing visual assets.' },
              { task: 'Make a video', first: 'capcut', second: 'runway', reason: 'A video editor is suited to assembling clips, captions and audio. A generative video platform is suited to experimenting with AI-created footage and effects.' },
              { task: 'Work on code', first: 'github-copilot', second: 'cursor', reason: 'A coding assistant can provide suggestions inside supported development workflows. An AI-focused editor can help you navigate and modify a project in its editing environment.' },
            ].map((item) => {
              const firstTool = TOOLS.find((tool) => tool.slug === item.first);
              const secondTool = TOOLS.find((tool) => tool.slug === item.second);
              if (!firstTool || !secondTool) return null;
              return (
                <article key={item.task} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h4 className="font-bold text-slate-950">{item.task}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.reason}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link to={firstTool.guideUrl} className="inline-flex items-center gap-1 rounded-lg bg-violet-100 px-3 py-2 text-sm font-bold text-violet-900 transition hover:bg-violet-200">{firstTool.name} guide <ArrowRight className="h-3.5 w-3.5" /></Link>
                    <Link to={secondTool.guideUrl} className="inline-flex items-center gap-1 rounded-lg bg-cyan-100 px-3 py-2 text-sm font-bold text-cyan-900 transition hover:bg-cyan-200">{secondTool.name} guide <ArrowRight className="h-3.5 w-3.5" /></Link>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-500">These are task-based starting points based on each provider’s described purpose, not independent benchmark results. Features, access limits and terms can change; check the official provider before relying on a feature or paying.</p>
        </section>

        <div className="mt-8 max-w-xl">
          <label htmlFor="ai-tool-search" className="sr-only">Search AI tools</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input id="ai-tool-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search ChatGPT, images, writing, coding..." className="w-full rounded-2xl border border-violet-100 bg-white py-4 pl-12 pr-4 text-base text-slate-900 shadow-lg shadow-violet-100/60 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100" />
          </div>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2" aria-label="Filter AI tools by category">
          {CATEGORIES.map(({ name, icon: Icon }) => (
            <button key={name} type="button" onClick={() => setCategory(name)} aria-pressed={category === name} className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${category === name ? 'bg-slate-950 text-white shadow-md' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'}`}>
              <Icon className="h-4 w-4" /> {name}
            </button>
          ))}
        </div>

        <div className="mt-3 rounded-2xl border border-violet-100 bg-white px-4 py-3">
          {category === 'All tools' ? (
            <p className="text-sm leading-6 text-slate-600">Browse every category to compare different kinds of AI tools. Select a category to see what it is useful for.</p>
          ) : (
            <p className="text-sm leading-6 text-slate-600">{CATEGORY_DESCRIPTIONS[category]}</p>
          )}
        </div>

        <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-violet-100 bg-white p-4">
          <input type="checkbox" checked={reviewedOnly} onChange={event => setReviewedOnly(event.target.checked)} className="mt-1 h-4 w-4 accent-violet-700" />
          <span>
            <span className="block font-semibold text-slate-900">Guides with reviewed sources and exercises ({REVIEWED_COUNT})</span>
            <span className="mt-1 block text-sm text-slate-600">Find guides with provider sources and an original practice task, plus an archived migration guide where service access is unverified.</span>
          </span>
        </label>

        <div className="mt-7 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-slate-600" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'tool' : 'tools'} found</p>
          {(query || category !== 'All tools' || reviewedOnly) && <button type="button" onClick={() => { setQuery(''); setCategory('All tools'); setReviewedOnly(false); }} className="text-sm font-bold text-primary-700 hover:text-primary-900">Clear filters</button>}
        </div>

        {filtered.length ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((tool) => (
              <article key={tool.name} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-violet-100 bg-white p-6 shadow-lg shadow-indigo-100/50 transition duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-2xl hover:shadow-violet-200/70">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400" />
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-100 via-violet-100 to-cyan-100 text-violet-800 shadow-inner">
                    <span className="text-2xl font-black">{tool.name.slice(0, 1)}</span>
                  </div>
                  {tool.featured && <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700"><Star className="h-3 w-3 fill-current" /> Popular pick</span>}
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-primary-700">{tool.category}</p>
                <h3 className="mt-2 text-xl font-extrabold text-slate-950">{tool.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{tool.description}</p>
                <div className="mt-5 rounded-2xl bg-gradient-to-r from-violet-50 to-cyan-50 p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Best for</p>
                  <p className="mt-1 text-sm font-bold text-slate-800">{tool.bestFor}</p>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <Check className="h-4 w-4" /> {tool.access}
                </div>
                {Object.prototype.hasOwnProperty.call(REVIEWED_WORKFLOWS, tool.slug) && <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-violet-700"><BookOpen className="h-4 w-4" aria-hidden="true" /> {REVIEWED_WORKFLOWS[tool.slug]?.archive ? 'Archived guide and migration exercise' : 'Provider sources and practice exercise'}</p>}
                <Link to={tool.guideUrl} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-slate-950 to-violet-950 px-4 py-3 text-sm font-bold text-white shadow-md shadow-violet-200/60 transition hover:from-violet-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-violet-200">
                  Read {tool.name} guide <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <Search className="mx-auto h-8 w-8 text-slate-400" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">No matching AI tools</h3>
            <p className="mt-1 text-sm text-slate-600">Try another search or change the category or documentation filter.</p>
          </div>
        )}
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="rounded-2xl bg-slate-950 px-6 py-7 text-white sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-extrabold">Explore smarter. Create more.</h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">Many AI websites offer free access with limits on messages, credits or features. Availability and pricing can change, so always check the provider’s official page before signing up or paying.</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-cyan-200"><Check className="h-4 w-4" /> Detailed guides inside HABARI</span>
            </div>
          </div>
          <p className="mt-5 text-center text-xs leading-5 text-slate-500">HABARI is an independent directory and is not affiliated with the listed AI providers. Tool names and trademarks belong to their respective owners.</p>
        </div>
      </section>
    </div>
  );
}
