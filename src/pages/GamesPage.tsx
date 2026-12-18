import { ArrowRight, BookOpen, Gamepad2 } from 'lucide-react';
import { GAME_GROUPS, GAME_GUIDES } from '@/data/gameGuides';
import { findTool } from '@/data/tools';
import { Link } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

export function GamesPage() {
  useDocumentMeta({
    title: 'Free Online Games',
    description: 'Play ten free browser games, including chess, Sudoku, Crystal Chase, HABARI Snake, logic puzzles and reaction games. Explore rules, strategies and practice examples.',
  });

  return (
    <div className="habari-content-page mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="habari-masthead relative overflow-hidden rounded-3xl p-6 text-white sm:p-10">
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-200"><Gamepad2 aria-hidden="true" className="h-5 w-5" /> HABARI Games</div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">Free Online Games</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-200">Play ten free games in your browser. Challenge a computer opponent, share a board with someone beside you, or solve a puzzle on your own. No account, download or payment required.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#game-library" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-300 px-5 py-3 font-semibold text-slate-900 hover:bg-amber-200">Choose a game <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          <Link to="/guides#game-guides" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-semibold text-white hover:bg-white/10"><BookOpen className="h-4 w-4" aria-hidden="true" /> Game strategies and guides</Link>
        </div>
      </header>

      <section id="game-library" className="mt-9 scroll-mt-24" aria-labelledby="game-library-title">
        <h2 id="game-library-title" className="text-2xl font-bold text-navy-900">Choose a game</h2>
        <p className="mt-2 leading-7 text-slate-600">Choose a turn-based game for planning at your own pace, a logic puzzle for solving step by step, or an arcade game for quick decisions.</p>
        {GAME_GROUPS.map(group => (
          <section key={group} className="mt-8">
            <h3 className="text-xl font-bold text-navy-900">{group}</h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GAME_GUIDES.filter(game => game.group === group).map(game => {
                const tool = findTool(game.slug);
                const Icon = tool?.icon ?? Gamepad2;
                return (
                  <li key={game.slug} data-game-card={game.slug} className="habari-card flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-start gap-3">
                      <span className="shrink-0 rounded-xl bg-amber-100 p-3 text-amber-800"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                      <div className="min-w-0"><h4 className="text-lg font-bold text-navy-900">{game.name}</h4><p className="mt-1 text-sm text-slate-600">{game.mode}</p></div>
                    </div>
                    <p className="mt-4 flex-1 leading-6 text-slate-700">{game.summary}</p>
                    <Link to={'/tools/' + game.slug} className="mt-5 inline-flex min-h-11 items-center justify-between gap-2 rounded-xl habari-primary-action px-4 py-3 font-semibold text-white">Play {game.name} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link>
                    <Link to={'/guides#game-guide-' + game.slug} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-indigo-700 hover:underline"><BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" /> {game.name} strategy</Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </section>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7" aria-labelledby="game-tips-title">
        <h2 id="game-tips-title" className="text-xl font-bold text-navy-900">How to choose and play</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div><h3 className="font-semibold text-navy-900">Playing together</h3><p className="mt-2 leading-7 text-slate-700">Chess, Tic-Tac-Toe and Four in a Row offer two-player modes on the same device. Choose that mode before starting, pass the device or take turns at the board, and agree whether to use Undo where available. These games do not connect you to online opponents.</p></div>
          <div><h3 className="font-semibold text-navy-900">Playing on a phone</h3><p className="mt-2 leading-7 text-slate-700">Tap board cells, columns or the on-screen arrows as directed by the game. Crystal Chase is turn-based, so decide on your next move without a timer; HABARI Snake (Trail Garden) runs in real time and has swipe, difficulty and pause controls. Read the controls and start a new round when needed.</p></div>
          <div><h3 className="font-semibold text-navy-900">Practicing at your own pace</h3><p className="mt-2 leading-7 text-slate-700">For Sudoku, Minefield and Sliding Tile, explain one deduction or legal move before making it. Measure your own progress by keeping a small note with the game, selected difficulty, completed rounds and any hints used. Randomly generated boards can vary in difficulty.</p></div>
          <div><h3 className="font-semibold text-navy-900">Comparing results fairly</h3><p className="mt-2 leading-7 text-slate-700">Compare similar rounds, not different games or device types. A reaction-game time measures an interaction on your device, not a professional assessment. There are no cash prizes or wagering. Game progress should not be assumed to persist after leaving a page.</p></div>
        </div>
        <Link to="/guides#game-guides" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-indigo-700 hover:underline">Read the worked game examples <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </section>
      <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7" aria-labelledby="game-extras-title">
        <h2 id="game-extras-title" className="text-xl font-bold text-navy-900">Random picks and other tools</h2>
        <p className="mt-2 leading-7 text-slate-700">Assign a casual game challenge with the <Link to="/tools/random-number-generator" className="font-semibold text-indigo-700 underline">Random Number Generator</Link>, or choose what to play next with the <Link to="/tools/choice-wheel" className="font-semibold text-indigo-700 underline">Random Choice Wheel</Link>. Both remain in the <Link to="/tools?workflow=games" className="font-semibold text-indigo-700 underline">original games and random picks collection</Link>.</p>
        <Link to="/tools" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-indigo-700 hover:underline">Browse all tools <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
