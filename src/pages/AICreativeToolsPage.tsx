import { useEffect, useMemo, useState } from 'react';
import { ArrowDownUp, ArrowRight, ExternalLink, Image, Layers3, Search, Sparkles, Video, X } from 'lucide-react';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { loadAICreativeTools, type AICreativeTool } from '@/data/aiCreativeTools';

type Category = 'All picks' | AICreativeTool['category'];

const CATEGORIES: { name: Category; count: number; description: string }[] = [
  { name: 'All picks', count: 98, description: 'Browse the complete collection of local creative AI apps, image models, video models and helpers.' },
  { name: 'Apps & interfaces', count: 22, description: 'Desktop apps and interfaces for running, organizing and connecting creative AI workflows on your own hardware.' },
  { name: 'Image models', count: 40, description: 'Open image-generation models you can explore, download or run through a compatible interface.' },
  { name: 'Video models', count: 19, description: 'Open video-generation models for creating clips, animation and motion from prompts or images.' },
  { name: 'Image & video helpers', count: 17, description: 'Utilities for upscaling, restoring, converting and improving creative media.' },
];

const CATEGORY_ICONS = {
  'All picks': Layers3,
  'Apps & interfaces': Sparkles,
  'Image models': Image,
  'Video models': Video,
  'Image & video helpers': ArrowDownUp,
};

export function AICreativeToolsPage() {
  useDocumentMeta({
    title: '98 Free Local AI Image & Video Tools | HABARI',
    description: 'Explore 98 local AI apps, open image and video models, upscalers and creative helpers. Compare descriptions, free-use notes and official links.',
  });

  const [tools, setTools] = useState<AICreativeTool[]>([]);
  const [loadError, setLoadError] = useState(false);
  const [category, setCategory] = useState<Category>('All picks');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'recommended' | 'az' | 'za'>('recommended');
  const [selected, setSelected] = useState<AICreativeTool | null>(null);

  useEffect(() => {
    let active = true;
    loadAICreativeTools().then((data) => {
      if (active) setTools(data);
    }).catch(() => {
      if (active) setLoadError(true);
    });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const results = tools.filter((tool) => {
      const matchesCategory = category === 'All picks' || tool.category === category;
      const matchesSearch = !term || [tool.name, tool.category, tool.description, tool.free].join(' ').toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
    if (sort === 'az') results.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'za') results.sort((a, b) => b.name.localeCompare(a.name));
    return results;
  }, [tools, category, query, sort]);

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-900">
      <section className="relative isolate overflow-hidden bg-[#080d1e] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_18%,rgba(124,58,237,0.48),transparent_38%),radial-gradient(ellipse_at_88%_75%,rgba(6,182,212,0.28),transparent_35%)]" />
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-100">
            <Sparkles className="h-4 w-4" /> HABARI CREATIVE AI DIRECTORY
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">
            Explore open AI tools for <span className="bg-gradient-to-r from-fuchsia-300 to-cyan-200 bg-clip-text text-transparent">images and video.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            A practical directory of local apps, image models, video models and creative helpers. Compare what each project does, understand its free-use terms and open the official source.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#creative-directory" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-500 px-5 py-3 font-bold text-white shadow-lg shadow-violet-950/40">
              Browse the directory <ArrowRight className="h-4 w-4" />
            </a>
            <span className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200">98 curated picks · 4 categories</span>
          </div>
          <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {CATEGORIES.slice(1).map(({ name, count }) => {
              const Icon = CATEGORY_ICONS[name];
              return <div key={name} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                <Icon className="h-5 w-5 text-cyan-200" />
                <p className="mt-3 text-2xl font-black">{count}</p>
                <p className="mt-1 text-xs font-medium leading-5 text-slate-300">{name}</p>
              </div>;
            })}
          </div>
        </div>
      </section>

      <section id="creative-directory" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-700">Find your next creative tool</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">The directory</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Search names, capabilities or free-use notes. Select any listing to open its full details without leaving this page.</p>
          </div>
          <p className="text-sm font-semibold text-slate-500" aria-live="polite">Showing {filtered.length} of {tools.length || 98} picks</p>
        </div>

        <div className="mt-7 grid gap-3 md:grid-cols-[1fr_220px]">
          <label className="relative block">
            <span className="sr-only">Search creative AI tools</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search tools, models, upscaling..." className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm shadow-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100" />
          </label>
          <label className="relative block">
            <span className="sr-only">Sort tools</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)} className="w-full appearance-none rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-700 shadow-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100">
              <option value="recommended">Recommended order</option>
              <option value="az">Name: A to Z</option>
              <option value="za">Name: Z to A</option>
            </select>
          </label>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2" aria-label="Filter creative AI tools">
          {CATEGORIES.map(({ name, count }) => {
            const Icon = CATEGORY_ICONS[name];
            return <button key={name} type="button" onClick={() => setCategory(name)} aria-pressed={category === name} className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${category === name ? 'bg-slate-950 text-white shadow-md' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'}`}>
              <Icon className="h-4 w-4" /> {name} <span className={category === name ? 'text-slate-300' : 'text-slate-400'}>{count}</span>
            </button>;
          })}
        </div>

        <div className="mt-3 rounded-2xl border border-violet-100 bg-white px-4 py-3 text-sm leading-6 text-slate-600">
          {CATEGORIES.find((item) => item.name === category)?.description}
        </div>

        {loadError && <p role="alert" className="mt-6 rounded-xl bg-rose-50 p-4 text-sm text-rose-700">The directory could not load. Please refresh the page to try again.</p>}
        {!tools.length && !loadError && <p className="mt-8 text-sm text-slate-500">Loading the 98 creative AI picks…</p>}

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <article key={tool.slug} className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/70">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-cyan-100 text-lg font-black text-violet-800">{tool.name.slice(0, 1)}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">{tool.category}</span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-slate-950">{tool.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{tool.description}</p>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Free-use notes</p>
                <p className="mt-1 line-clamp-3 text-xs leading-5 text-slate-600">{tool.free}</p>
                <button type="button" onClick={() => setSelected(tool)} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-800 focus:outline-none focus:ring-4 focus:ring-violet-200">
                  View tool details <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {tools.length > 0 && filtered.length === 0 && <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <Search className="mx-auto h-8 w-8 text-slate-400" />
          <h3 className="mt-3 text-lg font-bold text-slate-900">No matching tools found</h3>
          <p className="mt-1 text-sm text-slate-600">Try a different search term or clear your filters.</p>
          <button type="button" onClick={() => { setQuery(''); setCategory('All picks'); }} className="mt-4 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-bold text-white">Clear filters</button>
        </div>}
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-9 text-sm leading-6 text-slate-500 sm:px-6">
          <p><strong className="text-slate-700">A note about “free”:</strong> Many entries are open-source projects or can be run locally, but some require capable computer hardware, model downloads or acceptance of separate model licenses. Free access does not automatically mean unrestricted commercial use. Review the official project and model terms before using them in paid work.</p>
          <p className="mt-3">HABARI is an independent directory and is not affiliated with the listed projects. Names and trademarks belong to their respective owners. Information can change; confirm current requirements on each official website.</p>
        </div>
      </section>

      {selected && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="creative-tool-dialog-title" className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
          <button type="button" onClick={() => setSelected(null)} aria-label="Close tool details" className="absolute right-4 top-4 rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200"><X className="h-5 w-5" /></button>
          <p className="pr-12 text-xs font-bold uppercase tracking-[0.16em] text-violet-700">{selected.category}</p>
          <h2 id="creative-tool-dialog-title" className="mt-3 pr-10 text-3xl font-black tracking-tight text-slate-950">{selected.name}</h2>
          <div className="mt-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">What it does</h3>
            <p className="mt-2 text-base leading-7 text-slate-700">{selected.description}</p>
          </div>
          <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-800">What is free</h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">{selected.free}</p>
          </div>
          <div className="mt-5 rounded-2xl bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-slate-800">Before you install or use it</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">Check the official documentation for hardware requirements, model downloads, license terms and usage restrictions. These can differ between the app and the model you choose.</p>
          </div>
          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
            <button type="button" onClick={() => setSelected(null)} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">Back to directory</button>
            <a href={selected.url} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 hover:brightness-110">
              {selected.linkLabel} <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>}
    </main>
  );
}
