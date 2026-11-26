import { useEffect, useMemo, useState } from 'react';
import { ArrowDownUp, ArrowRight, ExternalLink, Image, Layers3, Search, Sparkles, Video, X } from 'lucide-react';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { loadAICreativeTools, type AICreativeTool } from '@/data/aiCreativeTools';
import { PageHeader } from '@/components/PageHeader';

type Category = 'All picks' | AICreativeTool['category'];

const CATEGORIES: { name: Category; count: number; description: string }[] = [
  { name: 'All picks', count: 98, description: 'Browse the complete collection of creative AI apps, image models, video models and helpers.' },
  { name: 'Apps & interfaces', count: 22, description: 'Desktop apps and interfaces for running, organizing and connecting creative AI workflows.' },
  { name: 'Image models', count: 40, description: 'Open image-generation models to explore, download or run through a compatible interface.' },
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

const CATEGORY_COLORS: Record<AICreativeTool['category'], { icon: string; label: string; border: string }> = {
  'Apps & interfaces': { icon: 'from-violet-500 to-fuchsia-600', label: 'bg-violet-50 text-violet-700', border: 'hover:border-violet-300' },
  'Image models': { icon: 'from-pink-500 to-rose-500', label: 'bg-pink-50 text-pink-700', border: 'hover:border-pink-300' },
  'Video models': { icon: 'from-sky-500 to-cyan-500', label: 'bg-sky-50 text-sky-700', border: 'hover:border-sky-300' },
  'Image & video helpers': { icon: 'from-emerald-500 to-teal-500', label: 'bg-emerald-50 text-emerald-700', border: 'hover:border-emerald-300' },
};


type CreativeGuidance = {
  purpose: string;
  workflow: string[];
  features: string[];
  testLabel: string;
  testExample: string;
  qualityCheck: string;
  setupQuestion: string;
  setupAnswer: string;
};

function getCreativeGuidance(tool: AICreativeTool): CreativeGuidance {
  switch (tool.category) {
    case 'Apps & interfaces':
      return {
        purpose: 'Use this project when you need a workspace to install, connect or manage creative models and repeatable generation steps. The main decision is whether your computer and the app ecosystem support the models and extensions you plan to use.',
        workflow: [
          'Read the official installation instructions and confirm your operating system, storage, memory and graphics requirements before downloading.',
          'Install from the official project source, then add one compatible model or extension at a time so problems are easier to identify.',
          'Build a small workflow with a low-resolution test file. Save the working settings before adding more nodes, models or plugins.'
        ],
        features: ['Local setup can give you more control over files and workflow settings', 'Node or extension support can connect multiple processing steps', 'Model compatibility and hardware requirements vary by project', 'Updates can affect custom nodes, dependencies and saved workflows'],
        testLabel: 'A useful first test',
        testExample: 'Import a small, non-sensitive image and run one simple operation from start to finish. Record the model version, settings and output so you can repeat the result.',
        qualityCheck: 'Check the official release notes, supported model versions, dependency instructions and project license. Back up working workflows before updating.',
        setupQuestion: 'What should I check before installing it?',
        setupAnswer: 'Confirm the official download source, operating-system support, required runtimes, disk space, memory and graphics compatibility. Avoid unofficial installers and extensions you cannot verify.'
      };
    case 'Image models':
      return {
        purpose: 'Choose an image model by the kind of image you need, the visual style, the hardware or hosted interface available to you, and the model license. A model file is not always a complete, ready-to-use application.',
        workflow: [
          'Read the model card and license. Check the intended use, restrictions, supported resolution and any required base model or text encoder.',
          'Choose a compatible interface or hosted service, then load the model and start with the recommended settings.',
          'Use the same prompt and settings for a few test generations. Compare composition, detail, text rendering and consistency before refining.'
        ],
        features: ['Model architecture and training focus influence the kinds of images it handles well', 'Prompt adherence and text rendering can differ substantially', 'Some models require separate encoders, VAEs or base checkpoints', 'License terms may distinguish personal, research and commercial use'],
        testLabel: 'A comparison prompt',
        testExample: 'Try: “A ceramic coffee cup on a wooden desk beside a sunlit window, editorial product photography, clean background, natural shadows.” Keep the prompt and aspect ratio the same when comparing models.',
        qualityCheck: 'Inspect hands, faces, small text, object edges and repeated details at full size. Check the exact model license and any restrictions before publishing or selling the result.',
        setupQuestion: 'Can every image model be used commercially?',
        setupAnswer: 'No. Usage rights depend on the exact model license, its source materials, the interface and the provider’s terms. Read the license for the specific model version rather than assuming all models share the same rules.'
      };
    case 'Video models':
      return {
        purpose: 'Compare video models by input type, motion quality, clip length, resolution, generation speed and hardware or credit limits. A convincing still frame does not guarantee a coherent moving sequence.',
        workflow: [
          'Check whether the model supports text-to-video, image-to-video or video-to-video and note its maximum duration and output dimensions.',
          'Start with a short, simple scene and describe one clear camera movement or subject action rather than several competing events.',
          'Review the whole clip for motion consistency, object changes, flicker and continuity. Adjust one prompt or setting at a time.'
        ],
        features: ['Input modes may include text, still images or source video', 'Clip duration, frame rate and resolution affect render time and cost', 'Motion consistency is different from single-frame image quality', 'Some workflows require a compatible GPU or paid hosted credits'],
        testLabel: 'A motion test prompt',
        testExample: 'Try: “A red bicycle rolls slowly along a quiet tree-lined path; fixed side-view camera, steady afternoon light, continuous motion.” Use the same short prompt and duration for each model.',
        qualityCheck: 'Watch the clip from beginning to end. Look for changing object shapes, flickering details, unnatural movement, unwanted camera cuts and audio or watermark restrictions.',
        setupQuestion: 'Why does video generation need more resources?',
        setupAnswer: 'Video models process multiple frames and temporal information, so resolution, duration and frame rate can increase memory use, render time or hosted-service credits. Check the current model requirements before starting a large job.'
      };
    case 'Image & video helpers':
      return {
        purpose: 'Use a helper for a specific finishing task such as enlarging, restoring, converting or preparing an image or clip. The best result depends on the source file and the amount of detail the tool is asked to reconstruct.',
        workflow: [
          'Identify the problem first: low resolution, compression artifacts, noise, damaged detail or an unsupported file format.',
          'Keep an unchanged copy of the source, then test the helper on a small crop or duplicate before processing the full file.',
          'Compare source and output at the same display size. Check sharpness, color, artifacts, dimensions, format and file size.'
        ],
        features: ['Different helpers solve different problems and are not interchangeable', 'Upscaling can invent detail rather than recover the original scene', 'Conversion may change compression, metadata, color or transparency', 'Large files and high-resolution outputs can take longer to process'],
        testLabel: 'A safe quality test',
        testExample: 'Choose a crop containing fine text, hair, fabric or a textured edge. Process a copy and compare it side by side with the original before applying the same settings to the full file.',
        qualityCheck: 'Look for halos, plastic-looking textures, oversharpening, color shifts and lost metadata. Keep the original because enhancement and conversion may be irreversible.',
        setupQuestion: 'Will an upscaler restore details that were never in the original?',
        setupAnswer: 'Not reliably. Upscalers estimate plausible detail and can create convincing but inaccurate texture. Treat the result as an enhancement, not proof of what the original image contained.'
      };
  }
}

export function AICreativeToolsPage() {
  useDocumentMeta({
    title: '98 Creative AI Tools for Images & Video | HABARI',
    description: 'Explore 98 creative AI apps, open image and video models, upscalers and creative helpers. Compare features, free-use notes and official links.',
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

  const guidance = selected ? getCreativeGuidance(selected) : null;

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8faff_0%,#f3f5fb_48%,#ffffff_100%)] text-slate-900">
      <PageHeader
        eyebrow="HABARI CREATIVE AI DIRECTORY"
        title="Create something extraordinary with AI."
        description="From striking images to cinematic video, find the creative AI tools that bring your ideas to life. Explore 98 curated picks, compare what is free and discover the right tool for your next project."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#creative-directory" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-indigo-950/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:brightness-110">
            Browse creative tools <ArrowRight className="h-4 w-4" />
          </a>
          <span className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3 text-sm font-semibold text-slate-200">98 curated picks · 4 categories</span>
        </div>
        <div className="mt-9 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
          {CATEGORIES.slice(1).map(({ name, count }) => {
            const Icon = CATEGORY_ICONS[name];
            return (
              <div key={name} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                <Icon className="h-5 w-5 text-cyan-200" />
                <p className="mt-3 text-2xl font-extrabold text-white">{count}</p>
                <p className="mt-1 text-xs font-medium leading-5 text-slate-300">{name}</p>
              </div>
            );
          })}
        </div>
      </PageHeader>

      <section id="creative-directory" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-700">Find your next creative tool</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900">Explore the directory</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Search by name or capability, filter by category, and select any tool to read its details without leaving this page.</p>
          </div>
          <p className="text-sm font-semibold text-slate-500" aria-live="polite">Showing {filtered.length} of {tools.length || 98} tools</p>
        </div>

        <div className="mt-7 rounded-3xl border border-white bg-white/85 p-3 shadow-xl shadow-indigo-950/[0.06] ring-1 ring-slate-200/70 backdrop-blur sm:p-4 md:grid md:grid-cols-[1fr_220px] md:gap-3">
          <label className="relative block">
            <span className="sr-only">Search creative AI tools</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search tools, models or features..." className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm shadow-sm outline-none transition placeholder:text-slate-400 focus:border-primary-400 focus:ring-4 focus:ring-primary-100" />
          </label>
          <label className="relative block">
            <span className="sr-only">Sort tools</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-700 shadow-sm outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-100">
              <option value="recommended">Recommended order</option>
              <option value="az">Name: A to Z</option>
              <option value="za">Name: Z to A</option>
            </select>
          </label>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2" aria-label="Filter creative AI tools">
          {CATEGORIES.map(({ name, count }) => {
            const Icon = CATEGORY_ICONS[name];
            return (
              <button key={name} type="button" onClick={() => setCategory(name)} aria-pressed={category === name} className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${category === name ? 'bg-primary-700 text-white shadow-md' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'}`}>
                <Icon className="h-4 w-4" /> {name} <span className={category === name ? 'text-white/70' : 'text-slate-400'}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 rounded-2xl border border-indigo-100/80 bg-gradient-to-r from-white via-indigo-50/60 to-cyan-50/60 px-5 py-4 text-sm leading-6 text-slate-700 shadow-sm">
          {CATEGORIES.find((item) => item.name === category)?.description}
        </div>

        {loadError && <p role="alert" className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">The directory could not load. Please refresh the page to try again.</p>}
        {!tools.length && !loadError && <p className="mt-8 text-sm text-slate-500">Loading the 98 creative AI picks…</p>}

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => {
            const colors = CATEGORY_COLORS[tool.category] ?? {
              icon: 'from-indigo-500 to-blue-600',
              label: 'bg-indigo-50 text-indigo-700',
              border: 'hover:border-indigo-300',
            };
            return (
              <article key={tool.slug} className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.22)] transition-all duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-[0_24px_55px_-24px_rgba(79,70,229,0.35)] ${colors.border}`}>
                <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${colors.icon}`} aria-hidden="true" />
                <div className="flex items-start justify-between gap-3">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${colors.icon} text-lg font-extrabold text-white shadow-md transition-transform duration-300 group-hover:scale-110`} aria-hidden="true">{tool.name.slice(0, 1).toUpperCase()}</span>
                  <span className={`w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${colors.label}`}>{tool.category}</span>
                </div>
                <h3 className="mt-5 text-xl font-extrabold tracking-tight text-navy-900 transition-colors group-hover:text-primary-700">{tool.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{tool.description}</p>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Free-use notes</p>
                  <p className="mt-1 line-clamp-3 text-xs leading-5 text-slate-600">{tool.free}</p>
                  <button type="button" onClick={() => setSelected(tool)} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-2.5 text-sm font-bold text-primary-700 transition-all hover:bg-primary-700 hover:text-white">
                    View tool details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {tools.length > 0 && filtered.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <Search className="mx-auto h-8 w-8 text-slate-400" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">No matching tools found</h3>
            <p className="mt-1 text-sm text-slate-600">Try a different search term or clear your filters.</p>
            <button type="button" onClick={() => { setQuery(''); setCategory('All picks'); }} className="mt-4 rounded-xl bg-primary-700 px-4 py-2.5 text-sm font-bold text-white">Clear filters</button>
          </div>
        )}
      </section>

      <section aria-labelledby="creative-workflow-guide" className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-700">A practical selection guide</p>
          <h2 id="creative-workflow-guide" className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900">Choose a tool by the job you need to finish</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">Creative AI products are not interchangeable. A model creates an output, an interface helps you run a workflow, and a helper changes or prepares existing media. Start with the job, then compare the requirements that affect the final result.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-950">Apps & interfaces</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Best when you need to organize models, connect processing steps or repeat a workflow. Compare operating-system support, setup complexity, extension compatibility, hardware needs and how easily you can save or share a workflow.</p>
              <p className="mt-3 text-sm font-semibold text-violet-800">Test: build one small workflow and repeat it after closing and reopening the app.</p>
            </article>
            <article className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-950">Image models</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Best when you want to generate a still image or visual concept. Compare prompt accuracy, composition, detail, text rendering, required companion files, generation speed and the exact model license.</p>
              <p className="mt-3 text-sm font-semibold text-pink-800">Test: use the same prompt, aspect ratio and settings, then inspect the outputs at full size.</p>
            </article>
            <article className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-950">Video models</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Best when you need motion from a prompt, still image or source clip. Compare supported input modes, clip duration, resolution, motion consistency, render time, credit limits and whether audio is included.</p>
              <p className="mt-3 text-sm font-semibold text-sky-800">Test: generate the same short scene and watch the whole clip for flicker, shape changes and unnatural motion.</p>
            </article>
            <article className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-950">Image & video helpers</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Best when you already have media and need to upscale, restore, convert or prepare it. Compare supported formats, batch limits, output dimensions, processing time and whether the result preserves color or metadata.</p>
              <p className="mt-3 text-sm font-semibold text-emerald-800">Test: process a copy of a small sample and compare it with the original before changing the full file.</p>
            </article>
          </div>
          <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="font-bold text-amber-950">Before you publish or pay</h3>
            <p className="mt-2 text-sm leading-7 text-amber-900">Check the current official documentation for model and asset licenses, privacy and data retention, commercial-use restrictions, watermarks, export formats and recurring costs. “Free” may refer only to an open-source download or a limited tier; it does not automatically grant unrestricted rights or remove hardware and hosting costs.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-9 text-sm leading-6 text-slate-500 sm:px-6">
          <p><strong className="text-slate-700">A note about “free”:</strong> Some entries are open-source projects or can be run locally, but may require capable computer hardware, model downloads or acceptance of separate model licenses. Free access does not automatically mean unrestricted commercial use. Review the official project and model terms before using them in paid work.</p>
          <p className="mt-3">HABARI is an independent directory and is not affiliated with the listed projects. Names and trademarks belong to their respective owners. Information can change; confirm current requirements on each official website.</p>
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-5" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="creative-tool-dialog-title" className="relative max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-[#fbfcff] shadow-2xl">
            <div className="relative overflow-hidden bg-[#090d20] px-6 py-9 text-white sm:px-9">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_10%,rgba(124,58,237,0.48),transparent_48%),radial-gradient(ellipse_at_90%_90%,rgba(6,182,212,0.28),transparent_45%)]" />
              <button type="button" onClick={() => setSelected(null)} aria-label="Close tool details" className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-white/10 p-2 text-white transition hover:bg-white/20"><X className="h-5 w-5" /></button>
              <div className="relative">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-200">HABARI AI GUIDE · {selected.category}</p>
                <h2 id="creative-tool-dialog-title" className="mt-3 max-w-2xl pr-8 text-3xl font-black tracking-tight sm:text-4xl">{selected.name}</h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300">{selected.description}</p>
              </div>
            </div>

            <div className="space-y-8 px-6 py-7 sm:px-9 sm:py-9">
              <section>
                <div className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-violet-700" /><h3 className="text-xl font-extrabold text-slate-950">About this AI tool</h3></div>
                <p className="mt-3 leading-7 text-slate-600">{guidance?.purpose}</p>
              </section>

              <section className="rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-cyan-50 p-5">
                <h3 className="font-extrabold text-slate-950">What is {selected.name} best for?</h3>
                <p className="mt-2 leading-7 text-slate-700">{selected.description}</p>
              </section>

              <section>
                <h3 className="text-xl font-extrabold text-slate-950">How to use {selected.name}</h3>
                <ol className="mt-4 space-y-4">
                  {guidance?.workflow.map((step, index) => (
                    <li key={step} className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-black text-violet-800">{index + 1}</span><p className="pt-1 leading-7 text-slate-600">{step}</p></li>
                  ))}
                </ol>
              </section>

              <section>
                <h3 className="text-xl font-extrabold text-slate-950">Key features and uses</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {guidance?.features.map((feature) => <li key={feature} className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700">{feature}</li>)}
                </ul>
              </section>


              <section className="rounded-2xl border border-cyan-100 bg-cyan-50/60 p-5">
                <h3 className="font-extrabold text-slate-950">{guidance?.testLabel}</h3>
                <p className="mt-2 leading-7 text-slate-700">{guidance?.testExample}</p>
              </section>

              <section>
                <div className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-violet-700" /><h3 className="text-xl font-extrabold text-slate-950">What is free?</h3></div>
                <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5"><p className="leading-7 text-slate-700">{selected.free}</p></div>
              </section>

              <section>
                <h3 className="text-xl font-extrabold text-slate-950">Questions and answers about {selected.name}</h3>
                <div className="mt-4 space-y-3">
                  <details className="group rounded-xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-slate-900">Is {selected.name} free to use?</summary><p className="mt-3 leading-7 text-slate-600">{selected.free} Free access, features and usage limits may change, so confirm the current terms on the provider's website.</p></details>
                  <details className="group rounded-xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-slate-900">What should I check before using the result?</summary><p className="mt-3 leading-7 text-slate-600">{guidance?.qualityCheck}</p></details>
                  <details className="group rounded-xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-slate-900">{guidance?.setupQuestion}</summary><p className="mt-3 leading-7 text-slate-600">{guidance?.setupAnswer}</p></details>
                </div>
              </section>

              <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <h3 className="font-extrabold text-amber-950">Check AI-generated results</h3>
                <p className="mt-2 text-sm leading-7 text-amber-900">AI outputs can contain visual errors, artifacts or misleading details. Review generated media carefully, respect people’s rights and check the provider’s privacy, safety and licensing terms before publishing.</p>
              </aside>

              <div className="flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div><h3 className="font-extrabold text-slate-950">Ready to try {selected.name}?</h3><p className="mt-1 text-sm text-slate-600">Open the provider's official website to explore the latest features and requirements.</p></div>
                <a href={selected.url} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 font-bold text-white transition hover:bg-violet-800">{selected.linkLabel} <ExternalLink className="h-4 w-4" /></a>
              </div>

              <nav aria-label="More HABARI resources" className="flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-sm font-semibold text-violet-700">
                <button type="button" onClick={() => setSelected(null)} className="hover:underline">Browse all creative AI tools</button>
                <a href="/ai-tools" className="hover:underline">Browse all AI tools</a>
                <a href="/tools" className="hover:underline">Explore all online tools</a>
              </nav>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
