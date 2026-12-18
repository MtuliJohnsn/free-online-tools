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
    <div className="habari-directory min-h-screen text-slate-900">
      <header className="habari-home-hero habari-directory-hero relative overflow-hidden border-b habari-border">

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_.75fr]">
            <div>
              <h1 className="max-w-4xl text-4xl font-black leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                Discover tools.<br /><span className="habari-accent-text">Create what’s next.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">Use HABARI’s browser-based calculators, text and developer utilities. Play our <Link to="/games" className="font-semibold habari-accent-text underline">free browser games</Link> or explore <Link to="/guides" className="font-semibold habari-accent-text underline">practical guides</Link>. The AI guides and creative directories describe separate third-party services.</p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <Stat value={FREE_TOOL_COUNT} label="Free tools" />
              <Stat value={AI_TOOL_DIRECTORY.length} label="AI guides" />
              <Stat value={creativeTools.length || 98} label="Creative listings" />
            </div>
          </div>
        </div>
      </header>

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">

        <section aria-label="Browse directories" className="relative">
          <div className="rounded-[28px] border habari-border bg-white p-2 transition duration-300 sm:p-3">
            <div className="grid gap-2 sm:grid-cols-3" role="tablist" aria-label="Choose a tools directory">
              {TABS.map(({ id, label, icon: Icon, note }) => {
                const selected = tab === id;
                const itemCount = id === 'habari' ? FREE_TOOL_COUNT : id === 'ai' ? AI_TOOL_DIRECTORY.length : creativeTools.length || 98;
                return (
                  <button key={id} type="button" role="tab" aria-selected={selected} onClick={() => selectTab(id)} className={`group relative flex min-h-20 cursor-pointer overflow-hidden rounded-2xl border px-4 py-4 text-left transition-all duration-300  focus-visible:outline-none focus-visible:ring-2  sm:px-5 ${selected ? 'habari-border habari-wash    ' : 'habari-border bg-white  habari-hover-wash '}`}>
                    
                    <span className={`mr-3 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300   ${selected ? 'habari-border habari-wash habari-accent-text ' : 'habari-border bg-white text-slate-600  habari-hover-wash '}`}><Icon className="h-5 w-5 transition-transform duration-300" aria-hidden="true" /></span>
                    <span className="min-w-0 flex-1"><span className="flex items-center justify-between gap-2 font-black text-slate-900 transition-colors">{label}<span className={`rounded-full border px-2 py-0.5 text-xs transition ${selected ? 'habari-border habari-wash habari-accent-text' : 'habari-border text-slate-600  '}`}>{itemCount}</span></span><span className="mt-1.5 block text-xs text-slate-600 transition-colors">{note}</span></span>
                  </button>
                );
              })}
            </div>
          </div>

          {tab==='habari'&&<section aria-labelledby="task-collections" className="mt-6 rounded-3xl border habari-border bg-white p-4 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-2"><h2 id="task-collections" className="text-lg font-bold text-slate-900">Browse by task</h2>{workflow&&<Link to="/tools" scroll={false} className="text-sm font-semibold habari-accent-text hover:underline">All collections</Link>}</div><div className="mt-3 grid gap-2 min-[400px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">{TOOL_WORKFLOWS.map(group=><Link key={group.id} to={'/tools?workflow='+group.id} scroll={false} aria-current={group.id===workflow?.id?'true':undefined} className={`flex items-center gap-2 rounded-xl border p-3 text-sm font-semibold transition-colors ${group.id===workflow?.id?'habari-border habari-wash text-slate-900':'habari-border bg-white text-slate-600 '}`}><span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{background:group.accent}} aria-hidden="true"/><span className="flex-1">{group.label}</span><span className="text-xs text-slate-600">{group.slugs.length}</span></Link>)}</div></section>}

          {tab === 'creative' ? <CreativeFeature counts={categories} total={total} /> : null}

          <section className="mt-7">
            {tab === 'ai' ? <div className="mb-5 rounded-2xl border habari-border habari-wash p-5 transition duration-300"><p className="font-extrabold">Choose the tool that fits the job.</p><p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">Compare research, writing, design, video, coding and productivity services. Provider features and usage limits can change.</p></div> : null}

            <div className="relative rounded-[28px] border habari-border bg-white p-4 transition duration-300 sm:p-6">
              <div className="grid gap-5 lg:grid-cols-[minmax(260px,.75fr)_1.25fr] lg:items-end">
                <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-slate-600">Search the collection</span><span className="relative block"><Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500 transition-colors duration-300" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={tab === 'habari' ? 'Try percentage, clock, JSON…' : tab === 'ai' ? 'Try writing, research, video…' : 'Try ComfyUI, Flux, upscaler…'} className="peer w-full cursor-text rounded-2xl border habari-border bg-white py-4 pl-12 pr-4 text-sm text-slate-900 outline-none transition duration-300 placeholder:text-slate-500" /></span></label>
                <div><div className="mb-2 flex items-center justify-between"><p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-600">Filter by category</p>{(query || category || workflow) ? <button type="button" onClick={clearFilters} className="cursor-pointer rounded-lg px-2 py-1 text-xs font-bold habari-accent-text transition habari-hover-wash focus-visible:outline-none focus-visible:ring-2">Clear filters</button> : null}</div><div className="flex flex-wrap gap-2 pb-1"><button type="button" aria-pressed={!category} onClick={() => setCategory(null)} className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-all duration-300  ${!category ? 'habari-border habari-wash habari-accent-text ' : 'habari-border bg-white text-slate-600  habari-hover-wash '}`}>All <span className="ml-1 text-slate-500">{total}</span></button>{categories.map((item) => <CategoryChip key={item.value} label={item.name} count={item.count} active={category === item.value} onClick={() => setCategory(category === item.value ? null : item.value)} />)}</div></div>
              </div>
            </div>

            <div className="mt-8 flex items-end justify-between gap-4"><div><p className="text-2xl font-black tracking-tight transition-colors duration-300">{tab === 'habari' ? (workflow?.label??'Essential tools') : tab === 'ai' ? 'AI selection' : 'Creative universe'}</p><p className="mt-1 text-sm text-slate-500">Showing <span aria-live="polite" className="font-bold habari-accent-text">{count}</span> of {total}</p></div>{tab === 'creative' ? <Link to="/ai-creative-tools" className="hidden items-center gap-2 text-sm font-bold habari-accent-text transition duration-300 sm:inline-flex">Full experience <ArrowRight className="h-4 w-4 transition-transform" /></Link> : null}</div>

            {tab==='creative'&&!creativeTools.length?<div role="status" className="mt-6 rounded-2xl border habari-border p-5 text-sm text-slate-600">{creativeFailed?<>Creative listings could not load. <Link to="/ai-creative-tools" className="underline">Open the full creative directory</Link>.</>:'Loading creative listings…'}</div>:count===0?<div role="status" className="mt-6 rounded-2xl border habari-border p-5 text-sm text-slate-600">No matching tools. <button type="button" onClick={clearFilters} className="font-semibold habari-accent-text underline">Clear filters</button> or <Link to="/tool-finder" className="habari-accent-text underline">try Tool Finder</Link>.</div>:null}
            {tab === 'habari' && <DirectoryGrid>{habariTools.map((tool) => <li key={tool.slug}><HabariCard tool={tool} /></li>)}</DirectoryGrid>}
            {tab === 'ai' && <DirectoryGrid>{aiTools.map((tool) => <li key={tool.slug}><AiCard tool={tool} /></li>)}</DirectoryGrid>}
            {tab === 'creative' && <DirectoryGrid>{creativeResults.map((tool) => <li key={tool.slug}><CreativeCard tool={tool} /></li>)}</DirectoryGrid>}
          </section>
        </section>

        <aside className="mt-10 cursor-default rounded-3xl border habari-border habari-wash p-5 text-sm leading-6 text-slate-600 transition duration-300 sm:p-6"><strong className="text-slate-900">About these services:</strong> Availability, free limits and pricing can change. Always review the provider’s official terms before signing up or relying on a tool.</aside>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return <div className="cursor-default rounded-2xl border habari-border bg-white p-2 text-center transition-all duration-300 habari-hover-wash sm:p-5"><p className="text-2xl font-black text-slate-900 transition-transform duration-300 sm:text-3xl">{value}</p><p className="mt-1 text-xs uppercase tracking-wider text-slate-600 transition-colors sm:text-xs">{label}</p></div>;
}

function CreativeFeature({ counts, total }: { counts: { name: string; count: number; value: string }[]; total: number }) {
  const icons = [Layers3, Image, Video, WandSparkles];
  return <section className="relative mt-5 overflow-hidden rounded-[32px] border habari-border habari-surface p-6 transition duration-500 sm:p-8 lg:p-10"><div className="relative grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-center"><div><p className="text-xs font-black uppercase tracking-[0.2em] habari-accent-text">Creative spotlight</p><h2 className="mt-3 text-3xl font-black tracking-tight transition-colors duration-300 sm:text-4xl">Bring imagination into focus.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">Explore open creative apps, image models, video engines and image-and-video helpers from one cinematic interface.</p><Link to="/ai-creative-tools" className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border habari-border habari-primary-action px-5 py-3 text-sm font-black text-white transition-all duration-300 hover:brightness-110">Explore {total} picks <ArrowRight className="h-4 w-4 transition-transform duration-300" /></Link></div><div className="grid grid-cols-2 gap-3">{counts.map((item, index) => { const Icon = icons[index] ?? Sparkles; return <div key={item.value} className="cursor-default rounded-2xl border habari-border bg-white p-4 transition-all duration-300 habari-hover-wash"><div className="flex items-center justify-between"><Icon className="h-5 w-5 habari-accent-text transition-transform duration-300" /><span className="text-2xl font-black">{item.count}</span></div><p className="mt-3 text-xs font-bold text-slate-600 transition-colors">{item.name}</p></div>; })}</div></div></section>;
}

function DirectoryGrid({ children }: { children: ReactNode }) {
  return <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</ul>;
}

function CardShell({ name, category, description, icon: Icon, href, action, external = false }: { name: string; category: string; description: string; icon: LucideIcon; href: string; action: string; external?: boolean }) {
  const content = <><div className="flex items-start justify-between gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-2xl border habari-border habari-wash habari-accent-text transition-all duration-300"><Icon className="h-5 w-5 transition-transform duration-300" /></span><span className="rounded-full border habari-border px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-600 transition-all duration-300 habari-hover-wash">{category}</span></div><h3 className="mt-5 text-xl font-black text-slate-900 transition-colors duration-300">{name}</h3><p className="mt-3 flex-1 text-sm leading-6 text-slate-600 transition-colors duration-300">{description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black habari-accent-text">{action}{external ? <ExternalLink className="h-4 w-4 transition-transform duration-300" /> : <ArrowRight className="h-4 w-4 transition-transform duration-300" />}</span></>;
  const className = 'habari-directory-card group relative flex h-full min-h-[220px] cursor-pointer flex-col overflow-hidden rounded-3xl border habari-border bg-white p-5  transition-all duration-300    habari-hover-wash  focus-visible:outline-none focus-visible:ring-2 ';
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
  return <button type="button" aria-pressed={active} onClick={onClick} className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-all duration-300   focus-visible:outline-none focus-visible:ring-2  ${active ? 'habari-border habari-wash habari-accent-text   ' : 'habari-border bg-white text-slate-600  habari-hover-wash '}`}>
    {label}<span className="ml-1 text-slate-500 transition-colors">{count}</span>
  </button>;
}
