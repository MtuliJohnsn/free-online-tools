import { useState } from 'react';
import {
  ArrowRight, BookOpen, Briefcase, Calculator, CalendarClock,
  Code2, FileText, Gamepad2, GraduationCap, History, House, LockKeyhole,
  QrCode, Search, Sparkles, Type, X, Zap, type LucideIcon,
} from 'lucide-react';
import { CATEGORIES, findTool, searchTools, type CategoryId, type ToolDefinition } from '@/data/tools';
import { TOOL_WORKFLOWS } from '@/data/toolWorkflows';
import { AI_TOOL_DIRECTORY } from '@/data/aiTools';
import { LEARNING_GUIDE_INDEX } from '@/data/learningGuideIndex';
import { Link } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { RECENT_TOOLS_KEY, parseRecentTools } from '@/lib/sitePreferences';

const FREE_COUNT = searchTools('').filter(tool => tool.category !== 'ai').length;
const FEATURED_SLUGS = ['qr-code-generator','english-vocabulary-quiz','word-to-pdf-converter','pdf-to-image-converter','discount-calculator','image-compressor','word-counter','focus-timer'];
const HERO_SLUGS = ['math-practice','live-digital-clock','flashcard-study'];
const QUICK_LINKS = [
  { slug:'qr-code-generator', label:'QR code' }, { slug:'pdf-tools',label:'PDF tools' },
  { slug:'math-practice',label:'Math quiz' }, { slug:'live-digital-clock',label:'World clock' },
];
const GUIDE_SLUGS = ['build-a-vocabulary-flashcard-system','compare-sale-prices-with-shipping-and-fees','evaluate-ai-answers-against-source-material'];
const LEAD_GUIDE = LEARNING_GUIDE_INDEX.find(guide=>guide.slug==='qr-codes-that-scan')!;
const FEATURED_AI_TOOLS = AI_TOOL_DIRECTORY.filter(tool => tool.featured).slice(0,6);
const WORKFLOW_ICONS: Record<string, LucideIcon> = {
  study: GraduationCap, documents: FileText, visual: QrCode, writing: Type, money: Calculator,
  property: House, business: Briefcase, daily: CalendarClock, games: Gamepad2, code: Code2, 'ai-prep': Sparkles,
};
const CATEGORY_COLORS: Record<CategoryId, { accent:string; wash:string }> = {
  calculators: {accent:'#047857',wash:'#ecfdf5'}, text:{accent:'#be185d',wash:'#fce7f3'},
  datetime:{accent:'#0369a1',wash:'#e0f2fe'}, productivity:{accent:'#4338ca',wash:'#eef2ff'},
  developer:{accent:'#6d28d9',wash:'#f3e8ff'}, ai:{accent:'#7e22ce',wash:'#faf5ff'},
};
const isUtility = (slug: string) => Boolean(findTool(slug) && findTool(slug)?.category !== 'ai');
function initialRecent() {
  try { return parseRecentTools(window.localStorage.getItem(RECENT_TOOLS_KEY), isUtility); }
  catch { return []; }
}

const textLink = 'inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--habari-accent)] hover:underline';
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--habari-accent)] px-4 py-3 text-sm font-bold text-white hover:bg-[var(--habari-deep)] focus-visible:ring-[var(--habari-accent)]';
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:border-[var(--habari-accent)] hover:text-[var(--habari-accent)]';
const wrap = 'mx-auto max-w-7xl px-4 sm:px-6';
const surface = 'habari-paper rounded-2xl border';

function ToolIcon({ tool }: { tool: ToolDefinition }) {
  const colors = CATEGORY_COLORS[tool.category];
  return <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{backgroundColor:colors.wash,color:colors.accent}}><tool.icon size={21} aria-hidden="true"/></span>;
}

function ToolTile({tool}: {tool:ToolDefinition}) {
  return <Link to={'/tools/'+tool.slug} className="habari-home-tile group flex h-full min-w-0 flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
    <div className="flex min-w-0 items-start justify-between gap-2"><ToolIcon tool={tool}/><ArrowRight size={17} className="mt-2 shrink-0 text-slate-400 group-hover:text-[var(--habari-accent)]" aria-hidden="true"/></div>
    <h3 className="min-w-0 break-words text-sm font-bold leading-5 text-slate-950 sm:text-base">{tool.name}</h3>
    <p className="text-sm leading-6 text-slate-600">{tool.summary}</p>
    {tool.category==='ai'&&<span className="mt-auto text-xs font-semibold text-[var(--habari-accent)]">Independent AI guide</span>}
  </Link>;
}

function SectionHeading({id,title,description,to,label}:{id:string;title:string;description?:string;to?:string;label?:string}) {
  return <div className="mb-5 flex flex-wrap items-end justify-between gap-x-5 gap-y-2">
    <div className="min-w-0"><h2 id={id} className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{title}</h2>{description&&<p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>}</div>
    {to&&label&&<Link to={to} className={textLink}>{label}<ArrowRight size={16} aria-hidden="true"/></Link>}
  </div>;
}

export function HomePage() {
  useDocumentMeta({
    title: 'Practical Digital Skills, AI Guides & Free Tools',
    description: 'Learn practical digital skills with original step-by-step tutorials, worked examples and independent AI guides, then practice with free browser tools and games.',
  });

  const [searchQuery,setSearchQuery] = useState('');
  const [selectedCategory,setSelectedCategory] = useState<'all'|CategoryId>('all');
  const [showAll,setShowAll] = useState(false);
  const [recent,setRecent] = useState(initialRecent);
  const searching = Boolean(searchQuery.trim()) || selectedCategory !== 'all';
  const term=searchQuery.trim().toLowerCase();
  const relevance=(tool:ToolDefinition)=> (tool.name.toLowerCase()===term ? 10 : tool.name.toLowerCase().includes(term)&&term ? 5 : 0)+(tool.category!=='ai'?1:0);
  const matching = searchTools(searchQuery,selectedCategory==='all'?undefined:selectedCategory).sort((a,b)=>relevance(b)-relevance(a));
  const results=showAll?matching:matching.slice(0,12);
  function clearSearch(){setSearchQuery('');setSelectedCategory('all');setShowAll(false);}
  function clearRecent(){
    try { window.localStorage.removeItem(RECENT_TOOLS_KEY); } catch { /* Clear the visible list even if storage is unavailable. */ }
    setRecent([]);
  }

  const [price,setPrice] = useState('80');
  const [discount,setDiscount] = useState('25');
  const [shipping,setShipping] = useState('5');
  const validBudget=[price,discount,shipping].every(value=>value.trim()!==''&&Number.isFinite(Number(value))&&Number(value)>=0)&&Number(discount)<=100;
  const total=Number(price)*(1-Number(discount)/100)+Number(shipping);
  const money=(value:number)=>value.toLocaleString('en-US',{style:'currency',currency:'USD'});

  return <div className="habari-home min-w-0 pb-16 text-slate-900">
    <section className={wrap+' pt-5 sm:pt-8'} aria-labelledby="home-heading">
      <div className={'habari-home-hero relative isolate rounded-[1.6rem] border border-[var(--habari-line)] p-5 sm:rounded-[2rem] sm:p-10 lg:p-12 '+(!searching?'grid gap-7 lg:grid-cols-[1.1fr_.9fr] lg:items-center':'')}>
        <div className="min-w-0">
          <h1 id="home-heading" className="max-w-3xl text-[2.4rem] font-extrabold leading-[1.07] tracking-[-.045em] text-slate-950 sm:text-5xl lg:text-[3.9rem]">Learn. Create. <span className="block text-[var(--habari-accent)]">Solve.</span></h1>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-700 sm:text-lg">Build practical digital skills with {LEARNING_GUIDE_INDEX.length} in-depth tutorials, original worked examples and free interactive tools.</p>
          <div className="mt-5 flex flex-wrap gap-2"><Link to="/guides" className={primary}>Explore practical guides <ArrowRight size={17} aria-hidden="true"/></Link><Link to="/tools" className={outline}>Browse free tools</Link></div>
          <div className="mt-6 max-w-2xl">
            <label htmlFor="home-tool-search" className="sr-only">Search tools</label>
            <div className="group flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_10px_35px_rgba(30,41,59,.08)] focus-within:border-[var(--habari-accent)] focus-within:ring-2 focus-within:ring-[var(--habari-line)]">
              <Search size={23} className="ml-2 shrink-0 text-[var(--habari-accent)]" aria-hidden="true"/>
              <input id="home-tool-search" type="search" value={searchQuery} onChange={e=>{setSearchQuery(e.target.value);setShowAll(false);}} onKeyDown={e=>{if(e.key==='Escape')clearSearch();}} placeholder="Find a tool..." className="min-h-12 min-w-0 flex-1 border-0 bg-transparent px-0 text-base font-medium text-slate-950 outline-none ring-0 placeholder:text-slate-500 focus-visible:!ring-0"/>
              {searching?<button type="button" aria-label="Clear tool search" onClick={clearSearch} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--habari-wash)] text-[var(--habari-accent)]"><X size={21} aria-hidden="true"/></button>:<Link to="/tools" className="hidden min-h-11 shrink-0 items-center justify-center rounded-xl bg-[var(--habari-accent)] px-4 text-sm font-bold text-white hover:bg-[var(--habari-deep)] sm:inline-flex">Browse all</Link>}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Quick tool links">{QUICK_LINKS.map(link=><Link key={link.slug} to={'/tools/'+link.slug} className="inline-flex min-h-9 items-center rounded-lg border border-[var(--habari-line)] bg-white/80 px-3 text-xs font-semibold text-[var(--habari-deep)] hover:bg-white hover:underline">{link.label}</Link>)}</div>
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700" aria-label="HABARI tool benefits">
            <li className="flex items-center gap-2"><Zap size={15} className="text-[var(--habari-accent)]" aria-hidden="true"/> Free to use</li>
            <li className="flex items-center gap-2"><LockKeyhole size={15} className="text-[var(--habari-accent)]" aria-hidden="true"/> No account needed</li>
          </ul>
        </div>
        {!searching&&<article className="habari-home-tile min-w-0 rounded-2xl border border-[var(--habari-line)] p-5 shadow-[0_16px_42px_rgba(30,41,59,.10)] sm:p-7" aria-labelledby="featured-guide-heading">
          <p className="flex items-center gap-2 text-sm font-semibold text-[var(--habari-accent)]"><BookOpen size={19} aria-hidden="true"/> Featured tutorial · {LEAD_GUIDE.category}</p>
          <h2 id="featured-guide-heading" className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{LEAD_GUIDE.title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">{LEAD_GUIDE.description}</p>
          <div className="mt-5 rounded-xl border border-[var(--habari-line)] bg-[var(--habari-wash)] p-4">
            <h3 className="font-semibold text-slate-950">A print test you can repeat</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">Print an unmodified QR code at two sizes, then compare a version with a centered name. Test in normal lighting with two devices. Record whether each scan reaches the intended address before sharing the final design.</p>
          </div>
          <p className="mt-4 text-xs font-medium text-slate-600">HABARI Editorial Team</p>
          <Link to={'/guides/'+LEAD_GUIDE.slug} className={primary+' mt-4'}>Read the QR code guide <ArrowRight size={17} aria-hidden="true"/></Link>
        </article>}
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter tools by category">
        {[{id:'all' as const,name:'All tools'},...CATEGORIES].map(category=><button type="button" key={category.id} aria-pressed={selectedCategory===category.id} onClick={()=>{setSelectedCategory(category.id);setShowAll(false);}} className={'min-h-10 rounded-full border px-3.5 py-2 text-xs font-semibold sm:text-sm '+(selectedCategory===category.id?'border-[var(--habari-accent)] bg-[var(--habari-accent)] text-white':'border-slate-200 bg-white text-slate-700 hover:border-[var(--habari-accent)] hover:text-[var(--habari-accent)]')}>{category.name}</button>)}
      </div>
    </section>

    {searching&&<section className={wrap+' pt-7'} aria-labelledby="search-results-title" data-testid="home-search-results">
      <SectionHeading id="search-results-title" title="Search results" to="/tools" label="Full directory"/>
      <p role="status" className="mb-4 text-sm font-medium text-slate-700">{matching.length} matching tools and guides</p>
      {matching.length>0?<ul className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-4">{results.map(tool=><li key={tool.slug} className="min-w-0"><ToolTile tool={tool}/></li>)}</ul>:<div className={surface+' p-6 text-center'}><h3 className="font-bold text-slate-950">No matching tools</h3><p className="mt-2 text-sm text-slate-600">Try another word or clear the category filter.</p><button type="button" onClick={clearSearch} className={outline+' mt-4'}>Clear search</button></div>}
      {matching.length>12&&<button type="button" onClick={()=>setShowAll(!showAll)} className={outline+' mt-4'}>{showAll?'Show fewer results':'Show all '+matching.length+' results'}</button>}
    </section>}

    <section className={wrap+' pt-9 sm:pt-12'} aria-labelledby="home-guides-heading">
      <SectionHeading id="home-guides-heading" title="Learn by doing" description="Original examples and step-by-step practical guides from the HABARI Editorial Team." to="/guides" label={'View all '+LEARNING_GUIDE_INDEX.length+' guides'}/>
      <div className="grid gap-3 sm:grid-cols-3">{GUIDE_SLUGS.map(slug=>{const guide=LEARNING_GUIDE_INDEX.find(item=>item.slug===slug);if(!guide)return null;return <article key={slug} className={surface+' flex min-w-0 flex-col p-5'}><div className="flex items-center gap-2 text-xs font-bold text-[var(--habari-accent)]"><BookOpen size={17} aria-hidden="true"/>{guide.category}</div><h3 className="mt-3 text-lg font-bold leading-snug text-slate-950">{guide.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{guide.description}</p><Link to={'/guides/'+guide.slug} className={textLink+' mt-3'}>Read guide <ArrowRight size={16} aria-hidden="true"/></Link></article>;})}</div>
      <Link to="/guides#game-guides" className={textLink+' mt-3'}>Game strategies and guides <ArrowRight size={16} aria-hidden="true"/></Link>
    </section>


    {!searching&&recent.length>0&&<section className={wrap+' pt-8'} aria-labelledby="home-recent-heading">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 id="home-recent-heading" className="flex items-center gap-2 text-lg font-bold text-slate-950"><History size={19} className="text-[var(--habari-accent)]" aria-hidden="true"/> Recently used</h2><button type="button" onClick={clearRecent} className="min-h-10 text-sm font-semibold text-slate-600 underline-offset-4 hover:underline">Clear recent tools</button></div>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">{recent.map(slug=>{const tool=findTool(slug);return tool?<li key={slug} className="min-w-0"><Link to={'/tools/'+slug} className="habari-home-tile flex min-h-16 h-full items-center gap-2 rounded-xl border border-slate-200 bg-white p-3"><tool.icon size={19} className="shrink-0 text-[var(--habari-accent)]" aria-hidden="true"/><span className="min-w-0 break-words text-xs font-bold text-slate-800 sm:text-sm">{tool.name}</span></Link></li>:null;})}</ul>
    </section>}

    <section className={wrap+' pt-9 sm:pt-12'} aria-labelledby="featured-tools-heading">
      <SectionHeading id="featured-tools-heading" title="Featured tools" description="Put your new skills into practice." to="/tools" label="Browse all tools"/>
        <div className="min-w-0">
          <div className="grid gap-3 sm:grid-cols-3">{HERO_SLUGS.map(slug=>{const tool=findTool(slug);if(!tool)return null;return <Link key={slug} to={'/tools/'+slug} className="habari-home-tile group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
            <ToolIcon tool={tool}/><div className="min-w-0 flex-1"><h3 className="break-words text-sm font-bold text-slate-950">{tool.name}</h3><p className="mt-0.5 text-xs leading-5 text-slate-600">{slug==='math-practice'?'Seven adaptive difficulty levels':slug==='live-digital-clock'?'Digital and analog world time':'Build and study your own deck'}</p></div><ArrowRight size={17} className="shrink-0 text-slate-400 group-hover:text-[var(--habari-accent)]" aria-hidden="true"/>
          </Link>;})}</div>
          <Link to="/tool-finder" className="mt-3 flex min-h-11 items-center justify-between gap-2 rounded-xl bg-[var(--habari-ink)] px-4 py-3 text-sm font-bold text-white hover:bg-[var(--habari-deep)]">Find the right tool <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
    </section>

    <section className={wrap+' pt-9 sm:pt-12'} aria-labelledby="task-collections-home">
      <SectionHeading id="task-collections-home" title="Explore HABARI" description="Find tools by what you want to do." to="/tools" label="All tools"/>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">{TOOL_WORKFLOWS.map(group=>{
        const Icon=WORKFLOW_ICONS[group.id]??Sparkles;
        return <Link key={group.id} to={'/tools?workflow='+group.id} className="habari-home-tile group flex min-w-0 flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
          <div className="flex items-center justify-between gap-1"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{background:group.wash,color:group.accent}}><Icon size={21} aria-hidden="true"/></span><span className="text-[11px] font-medium text-slate-500">{group.slugs.length} tools</span></div>
          <h3 className="break-words text-sm font-bold leading-5 text-slate-950 sm:text-base">{group.label}</h3><p className="text-xs leading-5 text-slate-600">{group.description}</p>
        </Link>;
      })}
        <Link to="/ai-tools" className="habari-home-tile flex min-w-0 flex-col gap-2 rounded-2xl border border-[var(--habari-line)] bg-[var(--habari-wash)] p-3 sm:p-4"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[var(--habari-accent)]"><Sparkles size={21} aria-hidden="true"/></span><h3 className="text-sm font-bold text-slate-950 sm:text-base">AI directory</h3><p className="text-xs leading-5 text-slate-700">{AI_TOOL_DIRECTORY.length} independent guides to AI services.</p></Link>
      </div>
    </section>

    <section id="tools" className={wrap+' scroll-mt-24 pt-9 sm:pt-12'} aria-labelledby="tools-heading">
      <SectionHeading id="tools-heading" title="Everyday essentials" to="/tools" label={'Browse '+FREE_COUNT+' free tools'}/>
      <ul className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-4">{FEATURED_SLUGS.map(slug=>{const tool=findTool(slug);return tool?<li className="min-w-0" key={slug}><ToolTile tool={tool}/></li>:null;})}</ul>
    </section>




    <section className={wrap+' pt-9 sm:pt-12'} aria-labelledby="workflows-heading">
      <SectionHeading id="workflows-heading" title="Try a practical example" description="Compare your results with these worked answers before using your own data."/>
      <div className="grid gap-3 lg:grid-cols-[1.15fr_.85fr]">
        <div className={surface+' p-5 sm:p-6'}>
          <h3 id="quick-budget" className="text-xl font-bold text-slate-950">Is that sale really a better deal?</h3><p className="mt-2 text-sm leading-6 text-slate-600">A $80 item with 25% off costs $60. A $75 item with 15% off costs $63.75. Add $5 shipping to the first and it costs $65, making the second cheaper. Try changing the values below. Results exclude tax and other fees.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">{[{label:'Original price ($)',value:price,change:setPrice},{label:'Discount (%)',value:discount,change:setDiscount},{label:'Shipping ($)',value:shipping,change:setShipping}].map(field=><label key={field.label} className="block text-xs font-semibold text-slate-700">{field.label}<input type="number" min="0" max={field.label==='Discount (%)'?100:undefined} step="any" value={field.value} onChange={e=>field.change(e.target.value)} className="mt-1.5 block min-h-11 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-950 focus:border-[var(--habari-accent)] focus:ring-[var(--habari-accent)]"/></label>)}</div>
          <div className="mt-4 rounded-xl bg-[var(--habari-wash)] p-4 text-[var(--habari-deep)]" role="status">{validBudget&&Number.isFinite(total)?<><p className="text-sm font-semibold">Estimated total before tax</p><p className="mt-1 break-words text-3xl font-extrabold tabular-nums" data-testid="home-budget-total">{money(total)}</p><p className="mt-1 text-xs leading-5">Item discount: {money(Number(price)*Number(discount)/100)}. Shipping is added after the discount.</p></>:<p className="text-sm">Enter nonnegative amounts and a discount from 0 to 100%.</p>}</div>
          <Link to="/tools/discount-calculator" className={textLink+' mt-3'}>Full discount calculator <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <article className={surface+' p-5'}><h3 className="font-bold text-slate-950">Prepare a short presentation</h3><p className="mt-2 text-sm leading-6 text-slate-600">At 130 words per minute, three minutes gives 390 words. Reserve 30 seconds for pauses: about 325 spoken words remain. Check your draft length and rehearse aloud with a timer; estimates cannot account for every pause or audience question.</p><Link to="/tools/word-counter" className={textLink+' mt-2'}>Check your draft length <ArrowRight size={16} aria-hidden="true"/></Link></article>
          <article className={surface+' p-5'}><h3 className="font-bold text-slate-950">Inspect structured data</h3><p className="mt-2 text-sm leading-6 text-slate-600">In JSON, 2 is a number and "2" is a string. Formatting should not change their types; a trailing comma after the final property is invalid. Try a sample product record and check that the receiving application accepts the types. Never paste credentials.</p><Link to="/tools/json-formatter" className={textLink+' mt-2'}>Try the JSON formatter <ArrowRight size={16} aria-hidden="true"/></Link></article>
        </div>
      </div>
    </section>

    <section id="ai-tools" className={wrap+' scroll-mt-24 pt-9 sm:pt-12'} aria-labelledby="ai-edition-heading">
      <SectionHeading id="ai-edition-heading" title="Explore AI tools" description="Independent guides explain practical uses, workflows and access considerations. Check provider terms and pricing before using a service." to="/ai-tools" label={'Browse '+AI_TOOL_DIRECTORY.length+' AI guides'}/>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{FEATURED_AI_TOOLS.map(tool=><article className={surface+' flex min-w-0 flex-col p-5'} key={tool.slug}><p className="text-xs font-semibold text-[var(--habari-accent)]">{tool.category}</p><h3 className="mt-2 text-lg font-bold text-slate-950">{tool.name}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{tool.description}</p><p className="mt-2 flex-1 text-xs leading-5 text-slate-600"><strong>Useful for:</strong> {tool.bestFor}</p><div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1"><Link to={tool.guideUrl} className={textLink}>Read guide <ArrowRight size={16} aria-hidden="true"/></Link><a href={tool.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-slate-600 underline-offset-4 hover:underline">Official website</a></div></article>)}</div>
      <div className="mt-7"><SectionHeading id="ai-workbench-title" title="AI workflow utilities" description="Prepare prompts, estimate API costs, review text for common private details and validate JSONL datasets. These utilities run locally without sending requests to an AI model."/>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{['ai-prompt-builder','ai-token-cost-estimator','ai-text-redactor','ai-jsonl-validator'].map(slug=>{const tool=findTool(slug);return tool?<li key={slug} className="min-w-0"><ToolTile tool={tool}/></li>:null;})}</ul>
      </div>
    </section>

    <section className={wrap+' pt-9 sm:pt-12'} aria-labelledby="using-tools-heading">
      <SectionHeading id="using-tools-heading" title="Choose a tool that fits the task"/>
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          {title:'Calculations and estimates',text:'Use the percentage calculator for a share or change, the discount calculator to compare a sale price and the loan calculator to explore fixed-rate repayment. Check your inputs, units and assumptions before using a figure in a financial decision.',to:'/tools?category=calculators',label:'Browse calculators'},
          {title:'Writing and text preparation',text:'Check word and character limits before submitting, then use case conversion to adjust headings or labels. A formatting tool changes presentation; it does not proofread facts, spelling or meaning.',to:'/tools?category=text',label:'Browse text tools'},
          {title:'Developer and data utilities',text:'Format JSON to inspect structure, test regular expressions against sample text and convert data between formats. Validate output in the receiving application, especially when data types or encoding matter.',to:'/tools?category=developer',label:'Browse developer tools'},
          {title:'Dates, time and planning',text:'Use the age calculator for calendar comparisons, the live digital and analog world clock to compare current times, and the time converter for a specific date and time. Confirm time zones and daylight-saving changes before scheduling important events.',to:'/tools?category=datetime',label:'Browse date and time tools'},
        ].map(item=><article key={item.title} className={surface+' p-5'}><h3 className="font-bold text-slate-950">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p><Link to={item.to} className={textLink+' mt-2'}>{item.label}<ArrowRight size={16} aria-hidden="true"/></Link></article>)}
      </div>
      <p className="mt-4 text-xs leading-6 text-slate-600">HABARI tools are for general practical use. Results depend on your inputs and each tool’s stated limitations. Verify important financial, legal, security or technical decisions with an appropriate authoritative source.</p>
    </section>

    <section className={wrap+' pt-9 sm:pt-12'} aria-label="Free games">
        <div className="habari-home-feature rounded-2xl border border-[var(--habari-line)] bg-[var(--habari-wash)] p-5 sm:p-6">
          <div className="flex gap-3"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[var(--habari-accent)]"><Gamepad2 size={26} aria-hidden="true"/></span><div className="min-w-0"><h2 id="free-games-home" className="text-xl font-bold text-slate-950 sm:text-2xl">Free Games</h2><p className="mt-1 text-sm leading-6 text-slate-700">Play chess, puzzles and original mini-games directly in your browser.</p></div></div>
          <div className="mt-4 flex flex-wrap gap-2">{['chess','chase-game','four-in-a-row','sudoku','trail-garden'].map(slug=>{const game=findTool(slug);return game?<Link key={slug} to={'/tools/'+slug} className="inline-flex min-h-10 items-center rounded-lg border border-[var(--habari-line)] bg-white px-3 text-xs font-bold text-[var(--habari-deep)] hover:bg-[var(--habari-wash)]">{game.name}</Link>:null;})}</div>
          <Link to="/games" className={primary+' mt-4'}>Browse games <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
    </section>

    <section className={wrap+' pt-9 sm:pt-12'} aria-labelledby="why-heading">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--habari-line)] bg-[var(--habari-wash)] p-5 sm:p-7"><div className="min-w-0 max-w-2xl"><h2 id="why-heading" className="text-xl font-bold text-slate-950">About HABARI</h2><p className="mt-2 text-sm leading-6 text-slate-700">HABARI publishes practical digital skills guides with worked examples and free tools for everyday tasks. The editorial team explains how to reproduce examples and check results. No HABARI account is required to use the browser tools.</p></div><Link to="/about" className={outline}>About us <ArrowRight size={16} aria-hidden="true"/></Link></div>
    </section>
    <section className={wrap+' pt-6'} aria-label="More HABARI resources">
      <p className="text-sm text-slate-600">Looking for entertainment? <Link to="/free-movies" className="font-semibold text-[var(--habari-accent)] underline">Explore the legal Free Movies guide</Link>, with availability by provider and region.</p>
    </section>
  </div>;
}
