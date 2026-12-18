import { useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { GuidePracticeLab } from '@/components/GuidePracticeLab';
import { hasGuidePracticeLab } from '@/lib/guidePractice';
import { Link } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { GAME_GUIDES } from '@/data/gameGuides';
import { LEARNING_GUIDES, type LearningGuide } from '@/data/learningGuides';
import { NotFoundPage } from '@/pages/NotFoundPage';

function wordCount(guide: LearningGuide) {
  return [guide.intro, ...guide.sections.flatMap(section => [section.heading, ...section.paragraphs])].join(' ').trim().split(/\s+/).length;
}
const anchor = (index: number) => 'chapter-' + (index + 1);
const CATEGORY_ORDER = ['Digital files & visuals', 'Digital workflows', 'Study & learning', 'Everyday calculations', 'Everyday productivity'];
const FEATURED = ['qr-codes-that-scan','evaluate-ai-answers-against-source-material','compare-sale-prices-with-shipping-and-fees'];
const normalize = (value: string) => value.toLocaleLowerCase('en').normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
function matchesGuide(guide: LearningGuide, query: string) {
  const haystack=normalize([guide.title,guide.description,guide.category,...guide.tools.map(([,label])=>label)].join(' '));
  return normalize(query).trim().split(/\s+/).filter(Boolean).every(term=>haystack.includes(term));
}
function relatedGuides(guide: LearningGuide) {
  const tools=new Set(guide.tools.map(([slug])=>slug));
  const rank=(item: LearningGuide)=>(item.category===guide.category?4:0)+item.tools.filter(([slug])=>tools.has(slug)).length;
  return LEARNING_GUIDES.filter(item=>item.slug!==guide.slug).sort((a,b)=>rank(b)-rank(a)).slice(0,4);
}

function GuideLibrary() {
  useDocumentMeta({
    title: 'Practical Digital Skills Guides | HABARI',
    description: 'Learn practical digital skills through original worked examples, source-linked explanations and exercises using HABARI’s free browser tools.',
  });
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('All guides');
  const [withLab,setWithLab]=useState(false);
  const results=LEARNING_GUIDES.filter(guide=>(category==='All guides'||guide.category===category)&&(!withLab||hasGuidePracticeLab(guide.slug))&&matchesGuide(guide,query));
  const filtering=Boolean(query.trim())||category!=='All guides'||withLab;
  function reset(){setQuery('');setCategory('All guides');setWithLab(false);}
  return (
    <div className="habari-content-page mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="habari-masthead relative overflow-hidden rounded-3xl p-6 text-white sm:p-10">
        <div className="flex items-center gap-2 text-sm font-semibold text-cyan-200"><BookOpen aria-hidden="true" className="h-5 w-5" /> HABARI learning guides</div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">Learn by doing.</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">Learn practical digital skills with original examples and free browser tools. Find a guide by topic, follow the steps, and test your understanding with a worked exercise.</p>
        <div className="mt-5 flex flex-wrap gap-3"><a href="#guide-library-title" className="inline-flex min-h-11 items-center rounded-xl bg-white px-4 py-3 font-semibold text-indigo-900 hover:bg-indigo-50">Practical tool guides</a><a href="#game-guides" className="inline-flex min-h-11 items-center rounded-xl border border-white/30 px-4 py-3 font-semibold text-white hover:bg-white/10">Game guides</a></div>
      </header>
      <section className="mt-8 rounded-3xl p-5 habari-paper sm:p-7" aria-labelledby="library-search-title">
        <h2 id="library-search-title" className="text-xl font-bold text-navy-900">Find a guide</h2>
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-3 focus-within:ring-2 focus-within:ring-[var(--habari-accent)]">
          <Search size={20} aria-hidden="true" className="shrink-0 text-slate-500"/>
          <label htmlFor="guide-search" className="sr-only">Search learning guides</label>
          <input id="guide-search" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search by skill, topic or tool…" className="min-h-12 min-w-0 flex-1 bg-transparent text-base text-slate-950 outline-none focus-visible:!ring-0"/>
          {query&&<button type="button" onClick={()=>setQuery('')} aria-label="Clear guide search" className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-slate-700 hover:bg-slate-100"><X size={19} aria-hidden="true"/></button>}
        </div>
        <div role="group" aria-label="Filter learning guides by category" className="mt-4 flex flex-wrap gap-2">
          {['All guides',...CATEGORY_ORDER].map(topic=><button key={topic} type="button" aria-pressed={category===topic} onClick={()=>setCategory(topic)} className={'min-h-11 rounded-full border px-4 py-2 text-sm font-semibold '+(category===topic?'bg-[var(--habari-accent)] text-white border-[var(--habari-accent)]':'border-slate-300 bg-white text-slate-800 hover:border-[var(--habari-accent)]')}>{topic}</button>)}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <label className="flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-800"><input type="checkbox" checked={withLab} onChange={event=>setWithLab(event.target.checked)} className="h-5 w-5 accent-[var(--habari-accent)]"/> Interactive practice only</label>
          <a href="#game-guides" className="text-sm font-semibold text-indigo-700 underline">Game strategies and guides</a>
        </div>
      </section>
      {!filtering&&<section className="mt-8" aria-labelledby="recommended-guide-title">
        <h2 id="recommended-guide-title" className="text-xl font-bold text-navy-900">Start with a practical exercise</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {FEATURED.map(slug=>{const guide=LEARNING_GUIDES.find(item=>item.slug===slug);return guide?<Link key={slug} to={'/guides/'+slug} className="habari-paper flex min-w-0 flex-col rounded-2xl border border-[var(--habari-line)] p-4 hover:border-[var(--habari-accent)]"><p className="text-xs font-semibold text-[var(--habari-accent)]">{guide.category}</p><h3 className="mt-2 break-words font-bold leading-6 text-navy-900">{guide.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{guide.description}</p></Link>:null;})}
        </div>
      </section>}
      <section className="mt-9" aria-labelledby="guide-library-title">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="guide-library-title" className="scroll-mt-24 text-2xl font-bold text-navy-900">Step-by-step guides</h2>
          {filtering&&<button type="button" onClick={reset} className="min-h-11 text-sm font-semibold text-indigo-700 underline">Reset filters</button>}
        </div>
        <p role="status" data-testid="guide-result-count" className="mt-2 text-sm text-slate-600">{results.length} of {LEARNING_GUIDES.length} guides</p>
        {results.length===0?<div className="mt-4 rounded-2xl border border-slate-200 habari-paper p-6"><h3 className="font-bold text-navy-900">No matching guides</h3><p className="mt-2 text-sm leading-6 text-slate-600">Try a shorter search or choose another topic.</p><button type="button" onClick={reset} className="mt-3 min-h-11 rounded-xl bg-[var(--habari-accent)] px-4 py-2 font-semibold text-white">Show all guides</button></div>:
        <ul className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3" data-testid="guide-results">
          {results.map(guide => (
            <li key={guide.slug} data-guide-card={guide.slug} data-guide-category={guide.category} className="habari-card flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-indigo-700">{guide.category}</p>
              <h3 className="mt-2 break-words text-xl font-bold text-navy-900"><Link to={'/guides/' + guide.slug} className="hover:underline">{guide.title}</Link></h3>
              <p className="mt-3 flex-1 leading-7 text-slate-600">{guide.description}</p>
              <p className="mt-4 text-sm text-slate-500">About {Math.ceil(wordCount(guide) / 220)} min read · {guide.sources.length} source{guide.sources.length === 1 ? '' : 's'}</p>
              {hasGuidePracticeLab(guide.slug)&&<p className="mt-2 text-xs font-semibold text-[var(--habari-accent)]">Interactive practice &amp; downloadable worksheet</p>}
              <Link to={'/guides/' + guide.slug} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary-700 hover:underline">Read the guide <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </li>
          ))}
        </ul>}
      </section>
      <section id="game-guides" className="mt-12 scroll-mt-24" aria-labelledby="game-guides-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><h2 id="game-guides-title" className="text-2xl font-bold text-navy-900">Games: practical guides</h2><p className="mt-2 max-w-3xl leading-7 text-slate-600">Learn the rules, test one strategy, and compare the outcome with the worked example. These practice positions and scores are illustrative exercises, not preloaded game levels or claims about player performance.</p></div>
          <Link to="/games" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-indigo-700 px-4 py-3 font-semibold text-white hover:bg-indigo-800">Explore free games <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {GAME_GUIDES.map(game => (
            <article key={game.slug} id={'game-guide-' + game.slug} className="habari-card scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-sm font-semibold text-indigo-700">{game.group} · {game.mode}</p>
              <h3 className="mt-2 text-xl font-bold text-navy-900">{game.name}</h3>
              <p className="mt-3 leading-7 text-slate-700">{game.strategy}</p>
              <h4 className="mt-4 font-semibold text-navy-900">Worked example</h4><p className="mt-2 leading-7 text-slate-700">{game.exercise}</p>
              <details className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4"><summary className="cursor-pointer font-semibold text-navy-900">Check your reasoning</summary><p className="mt-3 leading-7 text-slate-700">{game.check}</p></details>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                <Link to={'/tools/' + game.slug} className="inline-flex min-h-11 items-center gap-2 font-semibold text-indigo-700 hover:underline">Play {game.name} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                <Link to={'/tools/' + game.slug + '#tool-guide-title'} className="inline-flex min-h-11 items-center font-semibold text-indigo-700 hover:underline">Full instructions</Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm leading-6 text-slate-600">By <Link to="/about" className="font-semibold text-indigo-700 underline">HABARI Editorial Team</Link>. Exercises are based on the rules and controls of HABARI’s games. They are intended for recreation and practice; no formal assessment or performance outcome is implied.</p>
      </section>
      <p className="mt-9 max-w-3xl leading-7 text-slate-600">Examples are fictional or clearly identified as calculated results. Provider documentation is not a claim of hands-on testing. Read our <Link to="/about" className="font-semibold text-indigo-700 underline">editorial and correction standards</Link> or <Link to="/contact" className="font-semibold text-indigo-700 underline">report a correction</Link>.</p>
    </div>
  );
}
function GuideArticle({ guide }: { guide: LearningGuide }) {
  useDocumentMeta({ title: guide.title, description: guide.description });
  return (
    <div className="habari-content-page mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="habari-masthead relative overflow-hidden rounded-3xl p-6 text-white sm:p-10">
        <nav aria-label="Guide breadcrumb" className="text-sm text-indigo-100"><Link to="/guides" className="underline">Learning guides</Link><span aria-hidden="true"> / </span>{guide.category}</nav>
        <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight sm:text-5xl">{guide.title}</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-200">{guide.description}</p>
        <p className="mt-5 text-sm text-indigo-100">By <Link to="/about" className="font-semibold underline">HABARI Editorial Team</Link> · About {Math.ceil(wordCount(guide) / 220)} min read · Documentation consulted December 17, 2026</p><div className="mt-4 flex flex-wrap gap-3"><a href="#article-contents" className="inline-flex min-h-11 items-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-indigo-900">Contents</a>{hasGuidePracticeLab(guide.slug)&&<a href="#guide-practice-lab" className="inline-flex min-h-11 items-center rounded-xl border border-white/40 px-4 py-2 text-sm font-semibold text-white">Try the exercise</a>}<a href="#source-title" className="inline-flex min-h-11 items-center rounded-xl border border-white/40 px-4 py-2 text-sm font-semibold text-white">Sources</a></div>
      </header>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <article className="habari-reading-paper habari-paper min-w-0 rounded-3xl p-5 leading-8 text-slate-700 sm:p-9">
          <p className="text-lg leading-8 text-slate-800">{guide.intro}</p>
          <nav id="article-contents" aria-label="Article contents" className="habari-wash habari-border mt-6 scroll-mt-24 rounded-xl border p-4 sm:p-5">
            <h2 className="text-lg font-bold text-navy-900">In this guide</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5">{guide.sections.map((section, index) => <li key={section.heading}><a className="text-indigo-700 underline underline-offset-2" href={'#' + anchor(index)}>{section.heading}</a></li>)}</ol>
          </nav>
          {hasGuidePracticeLab(guide.slug)&&<GuidePracticeLab key={guide.slug} slug={guide.slug}/>}
          {guide.sections.map((section, index) => (
            <section key={section.heading} aria-labelledby={anchor(index)} className="mt-9 space-y-4">
              <h2 id={anchor(index)} className="scroll-mt-24 text-2xl font-bold leading-tight text-navy-900">{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => <p key={i} className="break-words">{paragraph}</p>)}
            </section>
          ))}
          <section className="mt-9 border-t border-slate-200 pt-6" aria-labelledby="source-title">
            <h2 id="source-title" className="scroll-mt-24 text-xl font-bold text-navy-900">Sources and further reading</h2>
            <ul className="mt-3 space-y-2">{guide.sources.map(([label, url]) => <li key={url}><a className="break-words text-indigo-700 underline" href={url}>{label}</a></li>)}</ul>
            <p className="mt-5 text-sm leading-6 text-slate-600">Prepared by the HABARI Editorial Team. Examples are for practice and have not been presented as personal experience or measured performance. To suggest a correction, <Link to="/contact" className="text-indigo-700 underline">contact HABARI</Link> with this guide’s title and the relevant detail.</p>
          </section>
        </article>
        <aside className="space-y-5">
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-bold text-navy-900">Try the free tools</h2>
            <ul className="mt-2 space-y-2">{guide.tools.map(([slug, label]) => <li key={slug}><Link to={'/tools/' + slug} className="block min-h-11 rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-indigo-700 hover:border-indigo-400 hover:bg-indigo-50">{label}</Link></li>)}</ul>
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-bold text-navy-900">Keep learning</h2>
            <ul className="mt-3 space-y-3">{relatedGuides(guide).map(item => <li key={item.slug}><Link to={'/guides/' + item.slug} className="font-semibold text-indigo-700 underline">{item.title}</Link></li>)}</ul>
            <Link to="/guides" className="mt-4 inline-block text-sm font-semibold text-indigo-700 hover:underline">All learning guides</Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
export function GuidesPage({ slug }: { slug?: string }) {
  if (!slug) return <GuideLibrary />;
  const guide = LEARNING_GUIDES.find(item => item.slug === slug);
  return guide ? <GuideArticle guide={guide} /> : <NotFoundPage />;
}
