import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowRight, AudioLines, Bot, Code2, ExternalLink, Image, Layers3, Search, Sparkles, Video, WandSparkles, type LucideIcon } from 'lucide-react';
import { CATEGORIES, searchTools, type CategoryId, type ToolDefinition } from '@/data/tools';
import { AI_TOOL_DIRECTORY, type AIToolDirectoryItem } from '@/data/aiTools';
import { loadAICreativeTools, type AICreativeTool } from '@/data/aiCreativeTools';
import { Link, navigate, useLocation } from '@/lib/router';
import { TOOL_WORKFLOWS, workflowById, workflowFor } from '@/data/toolWorkflows';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

const FREE_TOOL_COUNT=searchTools('').filter(tool=>tool.category!=='ai').length;

type DirectoryTab = 'habari' | 'ai' | 'creative';

const TABS: { id: DirectoryTab; label: string; icon: LucideIcon; note: string }[] = [
  { id: 'habari', label: 'HABARI Tools', icon: Layers3, note: 'Everyday essentials' },
  { id: 'ai', label: 'AI Tools', icon: Sparkles, note: 'Guides & providers' },
  { id: 'creative', label: 'Creative AI', icon: Image, note: 'Images & video' },
];

const CREATIVE_ICONS: Record<AICreativeTool['category'], LucideIcon> = {
  'Apps & interfaces': Layers3,
  'Image models': Image,
  'Video models': Video,
  'Image & video helpers': WandSparkles,
};

export function UnifiedToolsPage() {
  useDocumentMeta({
    title: 'Premium AI & Free Tools Directory | HABARI',
    description: 'Discover premium-feeling free tools, AI service guides and creative image and video AI directories.',
  });

  const { search: locationSearch } = useLocation();
  const params=new URLSearchParams(locationSearch);
  const requestedCategory=params.get('category');
  const tab:DirectoryTab=params.get('tab')==='creative'?'creative':params.get('tab')==='ai'||requestedCategory==='ai'?'ai':'habari';
  const workflow=tab==='habari'?workflowById(params.get('workflow')):undefined;
  const category=tab==='habari'?(CATEGORIES.some(item=>item.id===requestedCategory&&item.id!=='ai')?requestedCategory:null)
    :tab==='ai'?(AI_TOOL_DIRECTORY.some(item=>item.category===requestedCategory)?requestedCategory:null)
    :Object.keys(CREATIVE_ICONS).includes(requestedCategory??'')?requestedCategory:null;
  const [query,setQuery]=useState('');
  const [creativeTools,setCreativeTools]=useState<AICreativeTool[]>([]);
  const [creativeFailed,setCreativeFailed]=useState(false);
  useEffect(()=>setQuery(''),[tab,workflow?.id]);

  useEffect(() => {
    if(tab!=='creative'||creativeTools.length)return;
    let active=true;
    setCreativeFailed(false);
    loadAICreativeTools().then(items=>{if(active)setCreativeTools(items);}).catch(()=>{if(active)setCreativeFailed(true);});
    return ()=>{active=false;};
  },[tab,creativeTools.length]);

  const collection=useMemo(()=>searchTools('').filter(tool=>tool.category!=='ai'&&(!workflow||workflow.slugs.includes(tool.slug))),[workflow]);
  const habariTools = useMemo(() => tab==='habari'?searchTools(query, (category as CategoryId | null) ?? null).filter(tool => tool.category !== 'ai' && (!workflow || workflow.slugs.includes(tool.slug))):[], [tab,query, category, workflow]);
  const aiTools = useMemo(() => {
    const term = query.trim().toLowerCase();
    return tab==='ai'?AI_TOOL_DIRECTORY.filter(tool=>(!category||tool.category===category)&&term.split(/\s+/).every(word=>[tool.name,tool.category,tool.description,tool.bestFor].join(' ').toLowerCase().includes(word))):[];
  }, [tab, query, category]);
  const creativeResults = useMemo(() => {
    const term = query.trim().toLowerCase();
    return tab==='creative'?creativeTools.filter(tool=>(!category||tool.category===category)&&term.split(/\s+/).every(word=>[tool.name,tool.category,tool.description,tool.free].join(' ').toLowerCase().includes(word))):[];
  }, [tab,creativeTools, query, category]);

  const categories = tab === 'habari'
    ? CATEGORIES.filter(item => item.id !== 'ai').map(item=>({name:item.name,count:collection.filter(tool=>tool.category===item.id).length,value:item.id})).filter(item=>item.count>0||item.value===category)
    : tab === 'ai'
      ? [...new Set(AI_TOOL_DIRECTORY.map((tool) => tool.category))].map((name) => ({ name, count: AI_TOOL_DIRECTORY.filter((tool) => tool.category === name).length, value: name }))
      : [...new Set(creativeTools.map((tool) => tool.category))].map((name) => ({ name, count: creativeTools.filter((tool) => tool.category === name).length, value: name }));

  const total = tab === 'habari' ? collection.length : tab === 'ai' ? AI_TOOL_DIRECTORY.length : creativeTools.length || 98;
  const count = tab === 'habari' ? habariTools.length : tab === 'ai' ? aiTools.length : creativeResults.length;

  function directoryUrl(nextTab:DirectoryTab,nextCategory:string|null=null,nextWorkflow:string|null=null){
    const queryParams=new URLSearchParams();
    if(nextTab!=='habari')queryParams.set('tab',nextTab);
    if(nextCategory)queryParams.set('category',nextCategory);
    if(nextTab==='habari'&&nextWorkflow)queryParams.set('workflow',nextWorkflow);
    return '/tools'+(queryParams.size?'?'+queryParams.toString():'');
  }
  function selectTab(nextTab:DirectoryTab){
    setQuery('');
    navigate(directoryUrl(nextTab),{scroll:false});
  }
  function setCategory(nextCategory:string|null){
    navigate(directoryUrl(tab,nextCategory,workflow?.id??null),{scroll:false});
  }
  function clearFilters(){
    setQuery('');
    navigate(directoryUrl(tab),{scroll:false});
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#11172b] text-white">
      <header className="habari-masthead relative overflow-hidden border-b border-white/[0.10]">

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_.75fr]">
            <div>
              <h1 className="max-w-4xl text-4xl font-black leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Discover tools.<br /><span className="bg-gradient-to-r from-cyan-200 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent transition-[filter] duration-500 hover:brightness-125">Create what’s next.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">Use HABARI’s browser-based calculators, text and developer utilities. Play our <Link to="/games" className="font-semibold text-cyan-200 underline">free browser games</Link> or explore <Link to="/guides" className="font-semibold text-cyan-200 underline">practical guides</Link>. The AI guides and creative directories describe separate third-party services.</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Stat value={FREE_TOOL_COUNT} label="Free tools" />
              <Stat value={AI_TOOL_DIRECTORY.length} label="AI guides" />
              <Stat value={creativeTools.length || 98} label="Creative listings" />
            </div>
          </div>
        </div>
      </header>

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div aria-hidden="true" className="pointer-events-none absolute left-[-18rem] top-40 h-80 w-80 rounded-full bg-violet-600/10 blur-[100px] transition-colors duration-500" />

        <section aria-label="Browse directories" className="relative">
          <div className="rounded-[28px] border border-white/[0.09] bg-white/[0.045] p-2 shadow-[0_24px_80px_rgba(0,0,0,.28)] backdrop-blur-xl transition duration-300 hover:border-white/[0.14] hover:shadow-[0_28px_90px_rgba(76,29,149,.16)] sm:p-3">
            <div className="grid gap-2 sm:grid-cols-3" role="tablist" aria-label="Choose a tools directory">
              {TABS.map(({ id, label, icon: Icon, note }) => {
                const selected = tab === id;
                const itemCount = id === 'habari' ? FREE_TOOL_COUNT : id === 'ai' ? AI_TOOL_DIRECTORY.length : creativeTools.length || 98;
                return (
                  <button key={id} type="button" role="tab" aria-selected={selected} onClick={() => selectTab(id)} className={`group relative flex min-h-20 cursor-pointer overflow-hidden rounded-2xl border px-4 py-4 text-left transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:px-5 ${selected ? 'border-violet-300/40 bg-gradient-to-br from-violet-500/30 via-indigo-500/20 to-cyan-400/10 shadow-[inset_0_1px_rgba(255,255,255,.12),0_16px_40px_rgba(99,102,241,.18)]' : 'border-white/[0.06] bg-white/[0.025] hover:border-cyan-300/20 hover:bg-white/[0.055] hover:shadow-[0_16px_40px_rgba(34,211,238,.08)]'}`}>
                    {selected ? <span aria-hidden="true" className="absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_16px_#67e8f9]" /> : null}
                    <span className={`mr-3 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:rotate-3 group-hover:scale-110 ${selected ? 'border-cyan-200/25 bg-cyan-300/10 text-cyan-200 shadow-[0_0_24px_rgba(34,211,238,.12)]' : 'border-white/10 bg-white/[0.05] text-slate-300 group-hover:border-cyan-300/20 group-hover:bg-cyan-300/10 group-hover:text-cyan-200'}`}><Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" /></span>
                    <span className="min-w-0 flex-1"><span className="flex items-center justify-between gap-2 font-black text-white transition-colors group-hover:text-cyan-100">{label}<span className={`rounded-full border px-2 py-0.5 text-[10px] transition ${selected ? 'border-cyan-200/20 bg-cyan-300/10 text-cyan-100' : 'border-white/10 text-slate-400 group-hover:border-cyan-300/20 group-hover:text-cyan-200'}`}>{itemCount}</span></span><span className="mt-1.5 block text-xs text-slate-400 transition-colors group-hover:text-slate-300">{note}</span></span>
                  </button>
                );
              })}
            </div>
          </div>

          {tab==='habari'&&<section aria-labelledby="task-collections" className="mt-6 rounded-3xl border border-white/10 bg-white/[0.045] p-4 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-2"><h2 id="task-collections" className="text-lg font-bold text-white">Browse by task</h2>{workflow&&<Link to="/tools" scroll={false} className="text-sm font-semibold text-cyan-200 hover:underline">All collections</Link>}</div><div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">{TOOL_WORKFLOWS.map(group=><Link key={group.id} to={'/tools?workflow='+group.id} scroll={false} aria-current={group.id===workflow?.id?'true':undefined} className={`flex items-center gap-2 rounded-xl border p-3 text-sm font-semibold transition-colors ${group.id===workflow?.id?'border-cyan-300 bg-cyan-300/15 text-white':'border-white/10 bg-black/10 text-slate-200 hover:border-cyan-300/40'}`}><span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{background:group.wash}} aria-hidden="true"/><span className="flex-1">{group.label}</span><span className="text-xs text-slate-400">{group.slugs.length}</span></Link>)}</div></section>}

          {tab === 'creative' ? <CreativeFeature counts={categories} total={total} /> : null}

          <section className="mt-7">
            {tab === 'ai' ? <div className="mb-5 rounded-2xl border border-violet-300/10 bg-gradient-to-r from-violet-500/[0.10] to-cyan-400/[0.05] p-5 transition duration-300 hover:border-violet-300/25 hover:from-violet-500/[0.14] hover:to-cyan-400/[0.08]"><p className="font-extrabold">Choose the tool that fits the job.</p><p className="mt-1 max-w-3xl text-sm leading-6 text-slate-400">Compare research, writing, design, video, coding and productivity services. Provider features and usage limits can change.</p></div> : null}

            <div className="relative rounded-[28px] border border-white/[0.13] bg-white/[0.055] p-4 shadow-[0_24px_80px_rgba(0,0,0,.22)] backdrop-blur-xl transition duration-300 hover:border-cyan-300/15 hover:shadow-[0_28px_90px_rgba(34,211,238,.07)] sm:p-6">
              <div className="grid gap-5 lg:grid-cols-[minmax(260px,.75fr)_1.25fr] lg:items-end">
                <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Search the collection</span><span className="relative block"><Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500 transition-colors duration-300 peer-focus:text-cyan-300" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={tab === 'habari' ? 'Try percentage, clock, JSON…' : tab === 'ai' ? 'Try writing, research, video…' : 'Try ComfyUI, Flux, upscaler…'} className="peer w-full cursor-text rounded-2xl border border-white/[0.09] bg-[#0a0c1b] py-4 pl-12 pr-4 text-sm text-white outline-none transition duration-300 placeholder:text-slate-600 hover:border-white/20 focus:border-cyan-300/50 focus:shadow-[0_0_0_4px_rgba(34,211,238,.07),0_0_32px_rgba(34,211,238,.06)]" /></span></label>
                <div><div className="mb-2 flex items-center justify-between"><p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Filter by category</p>{(query || category || workflow) ? <button type="button" onClick={clearFilters} className="cursor-pointer rounded-lg px-2 py-1 text-xs font-bold text-cyan-300 transition hover:bg-cyan-300/10 hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">Clear filters</button> : null}</div><div className="flex flex-wrap gap-2 pb-1"><button type="button" aria-pressed={!category} onClick={() => setCategory(null)} className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-all duration-300 hover:-translate-y-0.5 ${!category ? 'border-violet-300/40 bg-violet-400/15 text-violet-100 shadow-[0_0_24px_rgba(139,92,246,.12)]' : 'border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-cyan-100'}`}>All <span className="ml-1 text-slate-500">{total}</span></button>{categories.map((item) => <CategoryChip key={item.value} label={item.name} count={item.count} active={category === item.value} onClick={() => setCategory(category === item.value ? null : item.value)} />)}</div></div>
              </div>
            </div>

            <div className="mt-8 flex items-end justify-between gap-4"><div><p className="text-2xl font-black tracking-tight transition-colors duration-300 hover:text-cyan-100">{tab === 'habari' ? (workflow?.label??'Essential tools') : tab === 'ai' ? 'AI selection' : 'Creative universe'}</p><p className="mt-1 text-sm text-slate-500">Showing <span aria-live="polite" className="font-bold text-cyan-200">{count}</span> of {total}</p></div>{tab === 'creative' ? <Link to="/ai-creative-tools" className="hidden items-center gap-2 text-sm font-bold text-cyan-300 transition duration-300 hover:-translate-y-0.5 hover:text-cyan-100 sm:inline-flex">Full experience <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link> : null}</div>

            {tab==='creative'&&!creativeTools.length?<div role="status" className="mt-6 rounded-2xl border border-white/10 p-5 text-sm text-slate-200">{creativeFailed?<>Creative listings could not load. <Link to="/ai-creative-tools" className="underline">Open the full creative directory</Link>.</>:'Loading creative listings…'}</div>:count===0?<div role="status" className="mt-6 rounded-2xl border border-white/10 p-5 text-sm text-slate-200">No matching tools. <button type="button" onClick={clearFilters} className="font-semibold text-cyan-200 underline">Clear filters</button> or <Link to="/tool-finder" className="text-cyan-200 underline">try Tool Finder</Link>.</div>:null}
            {tab === 'habari' && <DirectoryGrid>{habariTools.map((tool) => <li key={tool.slug}><HabariCard tool={tool} /></li>)}</DirectoryGrid>}
            {tab === 'ai' && <DirectoryGrid>{aiTools.map((tool) => <li key={tool.slug}><AiCard tool={tool} /></li>)}</DirectoryGrid>}
            {tab === 'creative' && <DirectoryGrid>{creativeResults.map((tool) => <li key={tool.slug}><CreativeCard tool={tool} /></li>)}</DirectoryGrid>}
          </section>
        </section>

        <aside className="mt-10 cursor-default rounded-3xl border border-white/[0.07] bg-gradient-to-r from-white/[0.04] to-violet-400/[0.04] p-5 text-sm leading-6 text-slate-400 backdrop-blur-xl transition duration-300 hover:border-violet-300/20 hover:from-violet-400/[0.07] hover:to-cyan-400/[0.05] hover:text-slate-300 sm:p-6"><strong className="text-white">About these services:</strong> Availability, free limits and pricing can change. Always review the provider’s official terms before signing up or relying on a tool.</aside>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return <div className="cursor-default rounded-2xl border border-white/[0.09] bg-white/[0.055] p-3 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/20 hover:bg-white/[0.08] hover:shadow-[0_12px_36px_rgba(34,211,238,.08)] sm:p-5"><p className="text-2xl font-black text-white transition-transform duration-300 group-hover:scale-105 sm:text-3xl">{value}</p><p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400 transition-colors hover:text-cyan-200 sm:text-xs">{label}</p></div>;
}

function CreativeFeature({ counts, total }: { counts: { name: string; count: number; value: string }[]; total: number }) {
  const icons = [Layers3, Image, Video, WandSparkles];
  return <section className="relative mt-5 overflow-hidden rounded-[32px] border border-violet-300/15 bg-[#080a18] p-6 transition duration-500 hover:border-cyan-300/25 hover:shadow-[0_24px_80px_rgba(76,29,149,.16)] sm:p-8 lg:p-10"><div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(34,211,238,.18),transparent_22%),radial-gradient(circle_at_15%_100%,rgba(168,85,247,.22),transparent_28%)] transition-opacity duration-500 hover:opacity-125" /><div className="relative grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-center"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">Creative spotlight</p><h2 className="mt-3 text-3xl font-black tracking-tight transition-colors duration-300 hover:text-cyan-100 sm:text-4xl">Bring imagination into focus.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">Explore open creative apps, image models, video engines and image-and-video helpers from one cinematic interface.</p><Link to="/ai-creative-tools" className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-cyan-200/30 bg-gradient-to-r from-cyan-300 to-violet-300 px-5 py-3 text-sm font-black text-[#090b18] shadow-[0_12px_40px_rgba(34,211,238,.16)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-white/40 hover:brightness-110 hover:shadow-[0_16px_50px_rgba(139,92,246,.25)]">Explore {total} picks <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></Link></div><div className="grid grid-cols-2 gap-3">{counts.map((item, index) => { const Icon = icons[index] ?? Sparkles; return <div key={item.value} className="cursor-default rounded-2xl border border-white/[0.09] bg-white/[0.055] p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/25 hover:bg-white/[0.09] hover:shadow-[0_12px_36px_rgba(34,211,238,.08)]"><div className="flex items-center justify-between"><Icon className="h-5 w-5 text-cyan-200 transition-transform duration-300 hover:rotate-6 hover:scale-110" /><span className="text-2xl font-black">{item.count}</span></div><p className="mt-3 text-xs font-bold text-slate-400 transition-colors hover:text-cyan-100">{item.name}</p></div>; })}</div></div></section>;
}

function DirectoryGrid({ children }: { children: ReactNode }) {
  return <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</ul>;
}

function CardShell({ name, category, description, icon: Icon, href, action, external = false }: { name: string; category: string; description: string; icon: LucideIcon; href: string; action: string; external?: boolean }) {
  const content = <><span aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent transition-all duration-500 group-hover:via-cyan-200 group-hover:shadow-[0_0_16px_#67e8f9]" /><div className="flex items-start justify-between gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/15 bg-gradient-to-br from-violet-400/15 to-cyan-300/10 text-cyan-200 shadow-[inset_0_1px_rgba(255,255,255,.08)] transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:scale-110 group-hover:border-cyan-300/30 group-hover:shadow-[0_0_28px_rgba(34,211,238,.14)]"><Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" /></span><span className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-400 transition-all duration-300 group-hover:border-cyan-300/20 group-hover:bg-cyan-300/[0.06] group-hover:text-cyan-200">{category}</span></div><h3 className="mt-5 text-xl font-black text-white transition-colors duration-300 group-hover:text-cyan-100">{name}</h3><p className="mt-3 flex-1 text-sm leading-6 text-slate-400 transition-colors duration-300 group-hover:text-slate-300">{description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-cyan-300">{action}{external ? <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:scale-110" /> : <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />}</span></>;
  const className = 'group relative flex h-full min-h-[260px] cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.045] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:border-violet-300/30 hover:bg-white/[0.07] hover:shadow-[0_24px_70px_rgba(76,29,149,.22),0_0_32px_rgba(34,211,238,.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300';
  return external ? <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{content}</a> : <Link to={href} className={className}>{content}</Link>;
}

function HabariCard({ tool }: { tool: ToolDefinition }) {
  const Icon = tool.icon;
  return <CardShell name={tool.name} category={workflowFor(tool.slug)?.label??CATEGORIES.find((item) => item.id === tool.category)?.name??''} description={tool.summary} icon={Icon} href={`/tools/${tool.slug}`} action="Open tool" />;
}

function AiCard({ tool }: { tool: AIToolDirectoryItem }) {
  return <CardShell name={tool.name} category={tool.category} description={tool.description} icon={iconForCategory(tool.category)} href={tool.guideUrl} action="Read guide" />;
}

function CreativeCard({ tool }: { tool: AICreativeTool }) {
  return <CardShell name={tool.name} category={tool.category} description={tool.description} icon={CREATIVE_ICONS[tool.category]} href={tool.url} action={tool.linkLabel} external />;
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
  return <button type="button" aria-pressed={active} onClick={onClick} className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${active ? 'border-violet-300/40 bg-violet-400/15 text-violet-100 shadow-[0_0_24px_rgba(139,92,246,.12)] hover:border-cyan-300/30 hover:shadow-[0_0_28px_rgba(34,211,238,.12)]' : 'border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-cyan-100'}`}>
    {label}<span className="ml-1 text-slate-500 transition-colors group-hover:text-cyan-200">{count}</span>
  </button>;
}
