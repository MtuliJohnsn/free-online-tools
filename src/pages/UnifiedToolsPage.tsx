import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  AudioLines,
  Bot,
  Check,
  Code2,
  ExternalLink,
  Image,
  Layers3,
  Search,
  Sparkles,
  Video,
  WandSparkles,
  type LucideIcon,
} from 'lucide-react';
import { CATEGORIES, categoryName, searchTools, type CategoryId, type ToolDefinition } from '@/data/tools';
import { AI_TOOL_DIRECTORY, type AIToolDirectoryItem } from '@/data/aiTools';
import { loadAICreativeTools, type AICreativeTool } from '@/data/aiCreativeTools';
import { ToolCard } from '@/components/ToolCard';
import { Link } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

type DirectoryTab = 'habari' | 'ai' | 'creative';

type DirectoryCardProps = {
  name: string;
  category: string;
  description: string;
  detailLabel: string;
  detail: string;
  icon: LucideIcon;
  href: string;
  action: string;
  external?: boolean;
};

const TAB_DETAILS: { id: DirectoryTab; label: string; icon: LucideIcon; description: string }[] = [
  { id: 'habari', label: 'HABARI Tools', icon: Layers3, description: 'Free, practical tools for everyday tasks.' },
  { id: 'ai', label: 'AI Tools', icon: Sparkles, description: 'AI services with practical guides and official links.' },
  { id: 'creative', label: 'Creative AI', icon: Image, description: 'Open image and video models, apps and creative helpers.' },
];

const CREATIVE_CATEGORY_ICONS: Record<AICreativeTool['category'], LucideIcon> = {
  'Apps & interfaces': Layers3,
  'Image models': Image,
  'Video models': Video,
  'Image & video helpers': WandSparkles,
};

export function UnifiedToolsPage() {
  useDocumentMeta({
    title: 'Free Online Tools & AI Directories | HABARI',
    description: 'Explore practical online tools, AI service guides and a curated directory of creative image and video AI tools.',
  });

  const [tab, setTab] = useState<DirectoryTab>('habari');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [creativeTools, setCreativeTools] = useState<AICreativeTool[]>([]);
  const [creativeLoadError, setCreativeLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    loadAICreativeTools().then((items) => {
      if (active) setCreativeTools(items);
    }).catch(() => {
      if (active) setCreativeLoadError(true);
    });
    return () => { active = false; };
  }, []);

  const habariTools = useMemo(() => searchTools(query, (category as CategoryId | null) ?? null), [query, category]);
  const aiTools = useMemo(() => {
    const term = query.trim().toLowerCase();
    return AI_TOOL_DIRECTORY.filter((tool) => {
      const matchesCategory = !category || tool.category === category;
      const matchesQuery = !term || [tool.name, tool.category, tool.description, tool.bestFor].join(' ').toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);
  const creativeResults = useMemo(() => {
    const term = query.trim().toLowerCase();
    return creativeTools.filter((tool) => {
      const matchesCategory = !category || tool.category === category;
      const matchesQuery = !term || [tool.name, tool.category, tool.description, tool.free].join(' ').toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
  }, [creativeTools, query, category]);

  const categories = tab === 'habari'
    ? CATEGORIES.map((item) => ({ name: item.name, count: searchTools('', item.id).length, value: item.id }))
    : tab === 'ai'
      ? [...new Set(AI_TOOL_DIRECTORY.map((tool) => tool.category))].map((name) => ({ name, count: AI_TOOL_DIRECTORY.filter((tool) => tool.category === name).length, value: name }))
      : [...new Set(creativeTools.map((tool) => tool.category))].map((name) => ({ name, count: creativeTools.filter((tool) => tool.category === name).length, value: name }));

  const total = tab === 'habari' ? searchTools('').length : tab === 'ai' ? AI_TOOL_DIRECTORY.length : creativeTools.length;
  const count = tab === 'habari' ? habariTools.length : tab === 'ai' ? aiTools.length : creativeResults.length;
  const searchPlaceholder = tab === 'habari'
    ? 'Search calculators, text, developer tools…'
    : tab === 'ai'
      ? 'Search by tool, task or category…'
      : 'Search creative apps, models and capabilities…';

  function selectTab(nextTab: DirectoryTab) {
    setTab(nextTab);
    setQuery('');
    setCategory(null);
  }

  function clearFilters() {
    setQuery('');
    setCategory(null);
  }

  return (
    <div className="min-h-screen bg-slate-50/80">
      <header className="relative isolate overflow-hidden bg-[#090d20] text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_5%,rgba(99,102,241,0.42),transparent_38%),radial-gradient(ellipse_at_90%_80%,rgba(6,182,212,0.22),transparent_34%)]" />
        <div aria-hidden="true" className="absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-100">
            <Sparkles className="h-4 w-4" aria-hidden="true" /> HABARI directory
          </p>
          <div className="mt-5 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">The right tool for <span className="bg-gradient-to-r from-cyan-200 via-indigo-200 to-fuchsia-200 bg-clip-text text-transparent">what’s next.</span></h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">Explore useful tools, compare AI services and find creative models—all in one thoughtfully organized directory.</p>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3" aria-label="Directory overview">
              <Stat value={searchTools('').length} label="Useful tools" />
              <Stat value={AI_TOOL_DIRECTORY.length} label="AI guides" />
              <Stat value={creativeTools.length || 98} label="Creative picks" />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <section aria-label="Browse directories">
          <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-200/60 sm:p-5">
            <div className="grid gap-2 sm:grid-cols-3" role="tablist" aria-label="Choose a tools directory">
              {TAB_DETAILS.map(({ id, label, icon: Icon, description }) => {
                const selected = tab === id;
                const itemCount = id === 'habari' ? searchTools('').length : id === 'ai' ? AI_TOOL_DIRECTORY.length : creativeTools.length || 98;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`${id}-directory-tab`}
                    aria-selected={selected}
                    aria-controls={`${id}-directory-panel`}
                    onClick={() => selectTab(id)}
                    className={`group flex min-h-20 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 sm:px-5 ${selected ? 'border-indigo-600 bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200' : 'border-transparent bg-slate-50 text-slate-700 hover:border-slate-200 hover:bg-white hover:shadow-md'}`}
                  >
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${selected ? 'bg-white/15 text-white' : 'bg-white text-indigo-700 shadow-sm group-hover:bg-indigo-50'}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 font-extrabold">{label}<span className={`rounded-full px-2 py-0.5 text-xs ${selected ? 'bg-white/15 text-white' : 'bg-slate-200/70 text-slate-600'}`}>{itemCount}</span></span>
                      <span className={`mt-1 block text-xs leading-5 ${selected ? 'text-indigo-100' : 'text-slate-500'}`}>{description}</span>
                    </span>
                    <ArrowRight className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${selected ? 'text-white' : 'text-slate-400'}`} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          {tab === 'creative' ? <CreativeFeature counts={categories} total={creativeTools.length || 98} /> : null}

          <section id={`${tab}-directory-panel`} role="tabpanel" aria-labelledby={`${tab}-directory-tab`} className="mt-7">
            {tab === 'ai' ? <AiIntro /> : null}

            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="grid gap-4 lg:grid-cols-[minmax(260px,1fr)_2fr] lg:items-end">
                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-800">Search {tab === 'habari' ? 'tools' : tab === 'ai' ? 'AI tools' : 'creative AI'}</span>
                  <span className="relative block">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                    <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={searchPlaceholder} className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100" />
                  </span>
                </label>
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-sm font-bold text-slate-800">Browse by category</p>
                    {(query || category) ? <button type="button" onClick={clearFilters} className="rounded-lg px-2 py-1 text-xs font-bold text-indigo-700 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">Clear filters</button> : null}
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by category">
                    <CategoryChip label="All" count={total} active={!category} onClick={() => setCategory(null)} />
                    {categories.map((item) => <CategoryChip key={item.value} label={item.name} count={item.count} active={category === item.value} onClick={() => setCategory(category === item.value ? null : item.value)} />)}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-end justify-between gap-3" aria-live="polite">
              <div>
                <p className="text-lg font-extrabold tracking-tight text-slate-900">{tab === 'habari' ? 'Everyday tools' : tab === 'ai' ? 'Explore AI services' : 'Creative AI directory'}</p>
                <p className="mt-1 text-sm text-slate-500">Showing <span className="font-bold text-slate-800">{count}</span> of {total} {tab === 'habari' ? 'tools' : tab === 'ai' ? 'AI services' : 'creative picks'}{category ? ` · ${category}` : ''}</p>
              </div>
              {tab === 'ai' ? <p className="text-xs text-slate-500">Independent directory · provider details may change</p> : null}
              {tab === 'creative' ? <Link to="/ai-creative-tools" className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 hover:text-indigo-900 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">Open full directory <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link> : null}
            </div>

            {tab === 'habari' ? (
              habariTools.length ? <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{habariTools.map((tool) => <li key={tool.slug}><ToolCard tool={tool} /></li>)}</ul> : <EmptyState onClear={clearFilters} />
            ) : null}

            {tab === 'ai' ? (
              aiTools.length ? <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{aiTools.map((tool) => <li key={tool.slug}><AiDirectoryCard tool={tool} /></li>)}</ul> : <EmptyState onClear={clearFilters} />
            ) : null}

            {tab === 'creative' ? (
              creativeLoadError ? <EmptyState title="Creative tools couldn’t load" message="Please try again in a moment, or open the full Creative AI directory." onClear={clearFilters} />
                : creativeTools.length === 0 ? <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500" role="status">Loading creative AI picks…</div>
                  : creativeResults.length ? <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{creativeResults.map((tool) => <li key={tool.slug}><CreativeDirectoryCard tool={tool} /></li>)}</ul>
                    : <EmptyState onClear={clearFilters} />
            ) : null}
          </section>
        </section>

        <aside className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600 shadow-sm sm:p-6">
          <p className="font-extrabold text-slate-900">A quick note about AI services</p>
          <p className="mt-1">AI products may offer free access with usage limits, paid plans, or both. Features, availability and pricing can change, so check official provider pages before signing up or paying. HABARI is an independent directory.</p>
        </aside>
      </main>
    </div>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return <div className="min-w-[5.5rem] rounded-2xl border border-white/10 bg-white/[0.07] px-3 py-3 text-center backdrop-blur sm:min-w-24 sm:px-4"><p className="text-xl font-black text-white sm:text-2xl">{value}+</p><p className="mt-1 text-[10px] font-semibold leading-4 text-slate-300 sm:text-xs">{label}</p></div>;
}

function CreativeFeature({ counts, total }: { counts: { name: string; count: number; value: string }[]; total: number }) {
  const icons = [Layers3, Image, Video, WandSparkles];
  return (
    <section className="relative mt-6 overflow-hidden rounded-3xl bg-[#0b1020] p-6 text-white shadow-xl shadow-indigo-950/10 sm:p-8 lg:p-9" aria-labelledby="creative-feature-title">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_92%_15%,rgba(34,211,238,0.2),transparent_34%),radial-gradient(ellipse_at_4%_100%,rgba(139,92,246,0.3),transparent_38%)]" />
      <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan-100/20 bg-cyan-200/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-100"><WandSparkles className="h-4 w-4" aria-hidden="true" /> Creative AI spotlight</p>
          <h2 id="creative-feature-title" className="mt-4 max-w-xl text-2xl font-black tracking-tight sm:text-3xl">Make ideas visible. Bring stories to life.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">Explore a curated collection of image and video models, creative apps and practical helpers. Compare what each tool does and review access notes before you choose.</p>
          <Link to="/ai-creative-tools" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-indigo-300 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200">Explore all {total} creative picks <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {counts.map((item, index) => {
            const Icon = icons[index] ?? Sparkles;
            return <div key={item.value} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur sm:p-5"><div className="flex items-center justify-between gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-cyan-100"><Icon className="h-4 w-4" aria-hidden="true" /></span><span className="text-xl font-black text-white">{item.count}</span></div><p className="mt-3 text-xs font-semibold leading-5 text-slate-300 sm:text-sm">{item.name}</p></div>;
          })}
        </div>
      </div>
    </section>
  );
}

function AiIntro() {
  return <div className="mb-6 rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-cyan-50 p-5 sm:p-6"><div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700"><Bot className="h-5 w-5" aria-hidden="true" /></span><div><p className="font-extrabold text-slate-900">Start with the task, then compare the tools</p><p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">Browse practical guides for research, writing, design, video, audio, coding and productivity. Check current provider terms and usage limits before you rely on any service.</p></div></div></div>;
}

function AiDirectoryCard({ tool }: { tool: AIToolDirectoryItem }) {
  return <DirectoryCard name={tool.name} category={tool.category} description={tool.description} detailLabel="Best for" detail={tool.bestFor} icon={iconForCategory(tool.category)} href={tool.guideUrl} action={`Read ${tool.name} guide`} />;
}

function CreativeDirectoryCard({ tool }: { tool: AICreativeTool }) {
  return <DirectoryCard name={tool.name} category={tool.category} description={tool.description} detailLabel="Access" detail={tool.free} icon={CREATIVE_CATEGORY_ICONS[tool.category]} href={tool.url} action={tool.linkLabel} external />;
}

function DirectoryCard({ name, category, description, detailLabel, detail, icon: Icon, href, action, external = false }: DirectoryCardProps) {
  const content = (
    <>
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" aria-hidden="true" />
      <div className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 to-cyan-100 text-indigo-700 transition group-hover:scale-105"><Icon className="h-5 w-5" aria-hidden="true" /></span><div className="min-w-0"><p className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">{category}</p><h3 className="mt-1 text-lg font-extrabold text-slate-900">{name}</h3></div></div>
      <p className="mt-4 flex-1 text-sm leading-6 text-slate-600">{description}</p>
      <div className="mt-4 rounded-xl bg-slate-50 p-3.5"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{detailLabel}</p><p className="mt-1 line-clamp-3 text-xs leading-5 text-slate-600">{detail}</p></div>
      <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-indigo-700">{action}{external ? <ExternalLink className="h-4 w-4" aria-hidden="true" /> : <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />}</span>
    </>
  );
  const className = 'group relative flex h-full min-h-[290px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 sm:p-6';
  return external
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>
    : <Link to={href} className={className}>{content}</Link>;
}

function iconForCategory(category: string): LucideIcon {
  const value = category.toLowerCase();
  if (value.includes('image') || value.includes('design')) return Image;
  if (value.includes('video')) return Video;
  if (value.includes('voice') || value.includes('music')) return AudioLines;
  if (value.includes('coding')) return Code2;
  if (value.includes('research')) return Search;
  if (value.includes('assistant')) return Bot;
  return Sparkles;
}

function CategoryChip({ label, count, active, onClick }: { label: string; count: number; active: boolean; onClick: () => void }) {
  return <button type="button" aria-pressed={active} onClick={onClick} className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-100 ${active ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-800'}`}><span>{label}</span><span className={`rounded-full px-1.5 py-0.5 text-[10px] ${active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>{count}</span></button>;
}

function EmptyState({ title = 'No tools match those filters', message = 'Try a different search or category, or clear your filters to see everything.', onClear }: { title?: string; message?: string; onClear: () => void }) {
  return <div className="mt-5 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500"><Search className="h-5 w-5" aria-hidden="true" /></span><h3 className="mt-4 text-lg font-extrabold text-slate-900">{title}</h3><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{message}</p><button type="button" onClick={onClear} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200"><Check className="h-4 w-4" aria-hidden="true" />Clear search and filters</button></div>;
}
