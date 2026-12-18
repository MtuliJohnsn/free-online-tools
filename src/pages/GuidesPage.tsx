import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { GAME_GUIDES } from '@/data/gameGuides';
import { LEARNING_GUIDES, type LearningGuide } from '@/data/learningGuides';
import { NotFoundPage } from '@/pages/NotFoundPage';

function wordCount(guide: LearningGuide) {
  return [guide.intro, ...guide.sections.flatMap(section => [section.heading, ...section.paragraphs])].join(' ').trim().split(/\s+/).length;
}
const anchor = (index: number) => 'chapter-' + (index + 1);

function GuideLibrary() {
  useDocumentMeta({
    title: 'Practical Digital Skills Guides | HABARI',
    description: 'Learn practical digital skills through original worked examples, source-linked explanations and exercises using HABARI’s free browser tools.',
  });
  return (
    <div className="habari-content-page mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="habari-masthead relative overflow-hidden rounded-3xl p-6 text-white sm:p-10">
        <div className="flex items-center gap-2 text-sm font-semibold text-cyan-200"><BookOpen aria-hidden="true" className="h-5 w-5" /> HABARI learning guides</div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">Learn by doing.</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">Practical digital skills you can try with our free tools. Follow an original worked example, check your results and learn what can go wrong before applying the workflow to your own data. Explore game strategies and puzzles in the same library.</p>
        <div className="mt-5 flex flex-wrap gap-3"><a href="#guide-library-title" className="inline-flex min-h-11 items-center rounded-xl bg-white px-4 py-3 font-semibold text-indigo-900 hover:bg-indigo-50">Practical tool guides</a><a href="#game-guides" className="inline-flex min-h-11 items-center rounded-xl border border-white/30 px-4 py-3 font-semibold text-white hover:bg-white/10">Game guides</a></div>
      </header>
      <section className="mt-9" aria-labelledby="guide-library-title">
        <h2 id="guide-library-title" className="scroll-mt-24 text-2xl font-bold text-navy-900">Step-by-step guides</h2>
        <ul className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {LEARNING_GUIDES.map(guide => (
            <li key={guide.slug} className="habari-card flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-indigo-700">{guide.category}</p>
              <h3 className="mt-3 text-xl font-bold text-navy-900"><Link to={'/guides/' + guide.slug} className="hover:underline">{guide.title}</Link></h3>
              <p className="mt-3 flex-1 leading-7 text-slate-600">{guide.description}</p>
              <p className="mt-4 text-sm text-slate-500">About {Math.ceil(wordCount(guide) / 220)} min read · {guide.sources.length} source{guide.sources.length === 1 ? '' : 's'}</p>
              <Link to={'/guides/' + guide.slug} className="mt-5 inline-flex items-center gap-2 font-semibold text-primary-700 hover:underline">Read the guide <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </li>
          ))}
        </ul>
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
        <p className="mt-5 text-sm text-indigo-100">By <Link to="/about" className="font-semibold underline">HABARI Editorial Team</Link> · About {Math.ceil(wordCount(guide) / 220)} min read · Documentation consulted December 17, 2026</p>
      </header>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <article className="habari-reading-paper habari-paper min-w-0 rounded-3xl p-5 leading-8 text-slate-700 sm:p-9">
          <p className="text-lg leading-8 text-slate-800">{guide.intro}</p>
          <nav aria-label="Article contents" className="habari-wash habari-border mt-6 rounded-xl border p-4 sm:p-5">
            <h2 className="text-lg font-bold text-navy-900">In this guide</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5">{guide.sections.map((section, index) => <li key={section.heading}><a className="text-indigo-700 underline underline-offset-2" href={'#' + anchor(index)}>{section.heading}</a></li>)}</ol>
          </nav>
          {guide.sections.map((section, index) => (
            <section key={section.heading} aria-labelledby={anchor(index)} className="mt-9 space-y-4">
              <h2 id={anchor(index)} className="scroll-mt-24 text-2xl font-bold leading-tight text-navy-900">{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => <p key={i} className="break-words">{paragraph}</p>)}
            </section>
          ))}
          <section className="mt-9 border-t border-slate-200 pt-6" aria-labelledby="source-title">
            <h2 id="source-title" className="text-xl font-bold text-navy-900">Sources and further reading</h2>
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
            <ul className="mt-3 space-y-3">{LEARNING_GUIDES.filter(item => item.slug !== guide.slug).map(item => <li key={item.slug}><Link to={'/guides/' + item.slug} className="font-semibold text-indigo-700 underline">{item.title}</Link></li>)}</ul>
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
