import { useMemo, useState } from 'react';
import {
  ArrowRight, Bot, BookOpen, BriefcaseBusiness, Code2, Image, Mic2, Search,
  Sparkles, Video, WandSparkles, PenLine, LayoutGrid, Check, Star,
} from 'lucide-react';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { Link } from '@/lib/router';

type Category =
  | 'All tools'
  | 'AI assistants'
  | 'Research & learning'
  | 'Images & design'
  | 'Video'
  | 'Writing'
  | 'Voice & music'
  | 'Coding'
  | 'Productivity';

type AITool = {
  name: string;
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
};

const TOOLS: AITool[] = [
  { name: 'ChatGPT', guideUrl: '/tools/chatgpt', category: 'AI assistants', description: 'Ask questions, write, brainstorm, analyze files and create images with an all-purpose AI assistant.', bestFor: 'Everyday AI help', access: 'Free plan available', url: 'https://chatgpt.com', featured: true },
  { name: 'Google Gemini', guideUrl: '/tools/google-gemini', category: 'AI assistants', description: 'Get help with ideas, questions, writing and tasks across Google services.', bestFor: 'Google users', access: 'Free plan available', url: 'https://gemini.google.com', featured: true },
  { name: 'Claude', guideUrl: '/tools/claude', category: 'AI assistants', description: 'Work through complex questions, long documents, thoughtful writing and coding tasks.', bestFor: 'Writing & analysis', access: 'Free plan available', url: 'https://claude.ai' },
  { name: 'Perplexity', guideUrl: '/tools/perplexity', category: 'Research & learning', description: 'Research topics with answers that include links to the sources used.', bestFor: 'Web research', access: 'Free plan available', url: 'https://www.perplexity.ai', featured: true },
  { name: 'NotebookLM', guideUrl: '/tools/notebooklm', category: 'Research & learning', description: 'Ask questions about your own documents and organize research around your sources.', bestFor: 'Your documents', access: 'Free access available', url: 'https://notebooklm.google.com' },
  { name: 'Canva', guideUrl: '/tools/canva', category: 'Images & design', description: 'Create social posts, presentations, posters and designs with helpful AI features.', bestFor: 'Easy graphic design', access: 'Free plan available', url: 'https://www.canva.com' },
  { name: 'Adobe Firefly', guideUrl: '/tools/adobe-firefly', category: 'Images & design', description: 'Generate and edit images and creative assets using Adobe’s generative AI tools.', bestFor: 'Creative image generation', access: 'Free credits available', url: 'https://firefly.adobe.com' },
  { name: 'Leonardo AI', guideUrl: '/tools/leonardo-ai', category: 'Images & design', description: 'Create AI images and visual concepts from text prompts.', bestFor: 'AI artwork', access: 'Free plan available', url: 'https://leonardo.ai' },
  { name: 'CapCut', guideUrl: '/tools/capcut', category: 'Video', description: 'Edit videos for social media with templates, captions and AI-assisted features.', bestFor: 'Social video editing', access: 'Free features available', url: 'https://www.capcut.com' },
  { name: 'Runway', guideUrl: '/tools/runway', category: 'Video', description: 'Explore AI tools for generating and editing video clips and visual effects.', bestFor: 'AI video creation', access: 'Limited free credits', url: 'https://runwayml.com' },
  { name: 'Grammarly', guideUrl: '/tools/grammarly', category: 'Writing', description: 'Improve clarity, tone, grammar and readability in everyday writing.', bestFor: 'Polishing writing', access: 'Free plan available', url: 'https://www.grammarly.com' },
  { name: 'DeepL Write', guideUrl: '/tools/deepl-write', category: 'Writing', description: 'Rewrite sentences and improve wording, tone and fluency.', bestFor: 'Rewriting & editing', access: 'Free use available', url: 'https://www.deepl.com/write' },
  { name: 'ElevenLabs', guideUrl: '/tools/elevenlabs', category: 'Voice & music', description: 'Create natural-sounding AI voices and convert text into speech.', bestFor: 'AI voiceovers', access: 'Free plan available', url: 'https://elevenlabs.io' },
  { name: 'Suno', guideUrl: '/tools/suno', category: 'Voice & music', description: 'Create songs and music from written prompts and ideas.', bestFor: 'AI music creation', access: 'Free plan available', url: 'https://suno.com' },
  { name: 'GitHub Copilot', guideUrl: '/tools/github-copilot', category: 'Coding', description: 'Get coding suggestions and AI help directly inside supported code editors.', bestFor: 'Code suggestions', access: 'Free plan available', url: 'https://github.com/features/copilot' },
  { name: 'Cursor', guideUrl: '/tools/cursor', category: 'Coding', description: 'Use an AI-powered code editor to understand, write and update software.', bestFor: 'AI-assisted coding', access: 'Free tier available', url: 'https://cursor.com' },
  { name: 'Notion AI', guideUrl: '/tools/notion-ai', category: 'Productivity', description: 'Summarize notes, organize information and help move work forward in Notion.', bestFor: 'Notes & workspaces', access: 'AI features may require a paid plan', url: 'https://www.notion.com/product/ai' },
  { name: 'Zapier', guideUrl: '/tools/zapier', category: 'Productivity', description: 'Connect apps and automate repetitive workflows, with AI features available.', bestFor: 'Workflow automation', access: 'Free plan available', url: 'https://zapier.com' },
];

export function AIToolsPage() {
  useDocumentMeta({
    title: 'Best AI Tools Directory',
    description: 'Discover useful AI tools for chat, research, images, video, writing, voice, coding and productivity. Browse by category on HABARI.',
  });

  const [category, setCategory] = useState<Category>('All tools');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchesCategory = category === 'All tools' || tool.category === category;
      const matchesSearch = !term || [tool.name, tool.category, tool.description, tool.bestFor].join(' ').toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [category, query]);

  return (
    <div className="min-h-screen bg-[#f5f6ff]">
      <section className="relative isolate overflow-hidden bg-[#090d20] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_18%,rgba(124,58,237,0.55),transparent_38%),radial-gradient(ellipse_at_88%_75%,rgba(6,182,212,0.34),transparent_35%),radial-gradient(ellipse_at_50%_110%,rgba(236,72,153,0.18),transparent_45%)]" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-indigo-100">
              <Sparkles className="h-4 w-4" /> THE HABARI AI EDITION
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your next great idea starts <span className="bg-gradient-to-r from-fuchsia-300 via-violet-300 to-cyan-200 bg-clip-text text-transparent">with the right AI.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              A handpicked collection of brilliant AI tools to help you create, discover, work smarter and bring your ideas to life. Find your next favourite tool.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#browse-ai-tools" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-indigo-500 px-5 py-3 font-bold text-white shadow-xl shadow-violet-950/40 transition hover:-translate-y-0.5 hover:brightness-110">
                Explore AI tools <ArrowRight className="h-4 w-4" />
              </a>
              <span className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 backdrop-blur">
                {TOOLS.length} hand-picked tools
              </span>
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
            <p className="mt-2 max-w-2xl text-slate-600">Search the collection or explore a category. Each listing opens a detailed HABARI guide with practical instructions, features and answers to common questions.</p>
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
            <p className="mt-1 text-sm leading-6 text-slate-600">Check the tool’s main purpose, free-plan limits, supported features and whether it fits your workflow.</p>
          </div>
          <div className="rounded-2xl border border-violet-100 bg-white p-4 shadow-sm">
            <p className="font-bold text-slate-900">3. Review before relying on it</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">AI can make mistakes. Verify important facts and avoid sharing passwords or sensitive personal information.</p>
          </div>
        </div>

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

        <div className="mt-7 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-slate-600" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'tool' : 'tools'} found</p>
          {(query || category !== 'All tools') && <button type="button" onClick={() => { setQuery(''); setCategory('All tools'); }} className="text-sm font-bold text-primary-700 hover:text-primary-900">Clear filters</button>}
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
            <p className="mt-1 text-sm text-slate-600">Try another search or choose a different category.</p>
          </div>
        )}
      </section>

      <section className="border-t border-violet-100 bg-[#fafaff]">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-16">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary-700">AI tools explained</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Frequently asked questions</h2>
          <p className="mt-3 text-slate-600">Use these answers to choose an AI service carefully and understand what to check before you start.</p>
          <div className="mt-7 space-y-3">
            <details className="group rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
              <summary className="cursor-pointer list-none font-bold text-slate-900">How do I choose the right AI tool?</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">Start with the task you need to complete. Choose a research assistant for finding and understanding information, a writing tool for editing text, an image tool for visual ideas, or a coding assistant for software work. Compare the guide, supported features, limits and privacy terms before creating an account.</p>
            </details>
            <details className="group rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
              <summary className="cursor-pointer list-none font-bold text-slate-900">Are the AI tools listed on HABARI free?</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">Some providers offer free plans, free trials or limited credits, while others reserve important features for paid subscriptions. Free access can have usage caps and may change. Check the provider’s current pricing and plan details before relying on a feature or entering payment information.</p>
            </details>
            <details className="group rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
              <summary className="cursor-pointer list-none font-bold text-slate-900">Do I need to install software to use these AI tools?</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">Many services work in a web browser, but some also provide desktop or mobile apps, browser extensions or integrations. Check the official provider page for supported devices and system requirements. Avoid downloading installers from unofficial websites.</p>
            </details>
            <details className="group rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
              <summary className="cursor-pointer list-none font-bold text-slate-900">Can I trust everything an AI tool tells me?</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">No. AI systems can produce incorrect, outdated or incomplete information and may misunderstand instructions. Verify important claims with reliable sources, review generated work before publishing it, and do not use an AI response as the only basis for medical, legal or financial decisions.</p>
            </details>
            <details className="group rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
              <summary className="cursor-pointer list-none font-bold text-slate-900">Is it safe to upload personal or business documents?</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">Read each provider’s privacy policy and data controls first. Do not upload passwords, payment details, confidential business records or sensitive personal information unless you understand how the service stores and uses that data and have permission to share it.</p>
            </details>
            <details className="group rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
              <summary className="cursor-pointer list-none font-bold text-slate-900">What is the difference between an AI tool listing and a HABARI guide?</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">The directory helps you discover and compare services by category and purpose. Each HABARI guide focuses on one service and explains what it does, common uses, how to get started, points to consider and answers to tool-specific questions. The provider’s official website remains the place to create an account or use the service.</p>
            </details>
          </div>
        </div>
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
