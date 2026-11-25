import { useMemo, useState } from 'react';
import { ArrowRight, Bot, Code2, Image, MessageSquareText, Search, Sparkles, Video, AudioLines } from 'lucide-react';
import { findCategory, searchTools, CATEGORIES, type CategoryId } from '@/data/tools';
import { Link, useLocation } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { PageHeader } from '@/components/PageHeader';
import { ToolCard } from '@/components/ToolCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/FormControls';

type DirectoryTab = 'habari' | 'ai';

type AiTool = {
  name: string;
  description: string;
  purpose: string;
  category: string;
  url: string;
  icon: typeof Bot;
  hasGuide?: boolean;
};

const AI_TOOLS: AiTool[] = [
  { name: 'ChatGPT', description: 'An AI assistant for questions, writing, brainstorming, coding, file analysis and image creation.', purpose: 'Everyday AI assistance', category: 'AI Assistants', url: '/tools/chatgpt', icon: Bot },
  { name: 'Google Gemini', description: 'An AI assistant for questions, learning, writing, planning and creative work.', purpose: 'General AI assistance', category: 'AI Assistants', url: '/tools/google-gemini', icon: Bot },
  { name: 'Claude', description: 'An AI assistant for long-form writing, document review, analysis and coding.', purpose: 'Writing and analysis', category: 'AI Assistants', url: '/tools/claude', icon: MessageSquareText },
  { name: 'Perplexity', description: 'An AI-powered research service that provides answers with links to sources.', purpose: 'Research and source discovery', category: 'Research', url: '/tools/perplexity', icon: Search },
  { name: 'NotebookLM', description: 'A research assistant for asking questions about documents and selected sources.', purpose: 'Document research and learning', category: 'Research', url: '/tools/notebooklm', icon: Bot },
  { name: 'Canva', description: 'A visual-design platform with AI-assisted features for graphics and presentations.', purpose: 'Design and graphics', category: 'Images & Design', url: '/tools/canva', icon: Image },
  { name: 'Adobe Firefly', description: 'Generative AI tools for creating and editing images and creative assets.', purpose: 'Image generation', category: 'Images & Design', url: '/tools/adobe-firefly', icon: Image },
  { name: 'Leonardo AI', description: 'A generative visual platform for creating images and concepts from prompts.', purpose: 'AI artwork', category: 'Images & Design', url: '/tools/leonardo-ai', icon: Image },
  { name: 'CapCut', description: 'A video-editing platform with templates, captions and AI-assisted features.', purpose: 'Video editing', category: 'Video & Animation', url: '/tools/capcut', icon: Video },
  { name: 'Runway', description: 'AI tools for generating and editing video and visual media.', purpose: 'AI video creation', category: 'Video & Animation', url: '/tools/runway', icon: Video },
  { name: 'Grammarly', description: 'A writing assistant for grammar, clarity, tone and style improvements.', purpose: 'Writing improvement', category: 'Writing & Language', url: '/tools/grammarly', icon: MessageSquareText },
  { name: 'DeepL Write', description: 'A writing assistant for improving phrasing, fluency and tone.', purpose: 'Rewriting and editing', category: 'Writing & Language', url: '/tools/deepl-write', icon: MessageSquareText },
  { name: 'ElevenLabs', description: 'AI audio tools for text-to-speech and voice-generation workflows.', purpose: 'Voice and narration', category: 'Voice & Audio', url: '/tools/elevenlabs', icon: AudioLines },
  { name: 'Suno', description: 'An AI music-generation service for exploring song ideas and audio drafts.', purpose: 'Music creation', category: 'Voice & Audio', url: '/tools/suno', icon: AudioLines },
  { name: 'GitHub Copilot', description: 'An AI coding assistant for code suggestions and development support.', purpose: 'Coding assistance', category: 'Coding & Development', url: '/tools/github-copilot', icon: Code2 },
  { name: 'Cursor', description: 'An AI-powered code editor for understanding and updating software projects.', purpose: 'AI-assisted coding', category: 'Coding & Development', url: '/tools/cursor', icon: Code2 },
  { name: 'Notion AI', description: 'AI features for summarizing, drafting and organizing work in Notion.', purpose: 'Notes and productivity', category: 'Productivity', url: '/tools/notion-ai', icon: Sparkles },
  { name: 'Zapier', description: 'An automation platform that connects apps and supports AI-assisted workflows.', purpose: 'Workflow automation', category: 'Productivity', url: '/tools/zapier', icon: Sparkles },
  { name: 'Microsoft Copilot', description: 'An AI assistant for answering questions, creating content and working across Microsoft services.', purpose: 'General assistance and Microsoft workflows', category: 'AI Assistants', url: 'https://copilot.microsoft.com', icon: Bot, hasGuide: false },
  { name: 'Meta AI', description: 'A conversational AI assistant for questions, brainstorming and everyday creative tasks.', purpose: 'Everyday questions and ideas', category: 'AI Assistants', url: 'https://www.meta.ai', icon: Bot, hasGuide: false },
  { name: 'Grok', description: 'A conversational AI assistant with search and information features.', purpose: 'General assistance and current-topic exploration', category: 'AI Assistants', url: 'https://grok.com', icon: Bot, hasGuide: false },
  { name: 'Mistral Le Chat', description: 'An AI assistant for research, writing, coding and document-based tasks.', purpose: 'General assistance and analysis', category: 'AI Assistants', url: 'https://chat.mistral.ai', icon: Bot, hasGuide: false },
  { name: 'DeepSeek', description: 'An AI assistant offering conversational, reasoning and coding capabilities.', purpose: 'Reasoning and coding tasks', category: 'AI Assistants', url: 'https://chat.deepseek.com', icon: Bot, hasGuide: false },
  { name: 'Poe', description: 'A platform for exploring and chatting with AI assistants and bots from different providers.', purpose: 'Trying different AI assistants', category: 'AI Assistants', url: 'https://poe.com', icon: Bot, hasGuide: false },
  { name: 'Elicit', description: 'A research assistant designed to help find and synthesize academic papers.', purpose: 'Literature reviews and academic research', category: 'Research', url: 'https://elicit.com', icon: Search, hasGuide: false },
  { name: 'Consensus', description: 'A research search engine that helps explore findings from scientific papers.', purpose: 'Evidence discovery from research papers', category: 'Research', url: 'https://consensus.app', icon: Search, hasGuide: false },
  { name: 'Scite', description: 'A research platform that helps inspect how scholarly publications are cited.', purpose: 'Checking research context and citations', category: 'Research', url: 'https://scite.ai', icon: Search, hasGuide: false },
  { name: 'ResearchRabbit', description: 'A research discovery tool for exploring connected academic papers and authors.', purpose: 'Finding related academic literature', category: 'Research', url: 'https://www.researchrabbit.ai', icon: Search, hasGuide: false },
  { name: 'Semantic Scholar', description: 'An academic search platform with AI-supported discovery features.', purpose: 'Searching scholarly literature', category: 'Research', url: 'https://www.semanticscholar.org', icon: Search, hasGuide: false },
  { name: 'Ideogram', description: 'An image-generation platform known for creating visuals that can include readable text.', purpose: 'Posters, graphics and text-led images', category: 'Images & Design', url: 'https://ideogram.ai', icon: Image, hasGuide: false },
  { name: 'Midjourney', description: 'An AI image-generation service for creating stylized visual concepts from prompts.', purpose: 'Art direction and image generation', category: 'Images & Design', url: 'https://www.midjourney.com', icon: Image, hasGuide: false },
  { name: 'Recraft', description: 'A visual-generation platform for creating illustrations, icons and design assets.', purpose: 'Brand graphics and vector-style assets', category: 'Images & Design', url: 'https://www.recraft.ai', icon: Image, hasGuide: false },
  { name: 'Krea', description: 'A creative platform for generating, editing and enhancing visual content with AI.', purpose: 'Visual exploration and image enhancement', category: 'Images & Design', url: 'https://www.krea.ai', icon: Image, hasGuide: false },
  { name: 'Playground', description: 'An AI-assisted creative platform for generating and editing images and designs.', purpose: 'Image creation and design experiments', category: 'Images & Design', url: 'https://playground.com', icon: Image, hasGuide: false },
  { name: 'Pika', description: 'An AI video creation platform for turning prompts and images into short clips.', purpose: 'Short-form generative video', category: 'Video & Animation', url: 'https://pika.art', icon: Video, hasGuide: false },
  { name: 'Luma Dream Machine', description: 'A generative video tool for creating and developing visual scenes from prompts and images.', purpose: 'Generative video and scene concepts', category: 'Video & Animation', url: 'https://lumalabs.ai/dream-machine', icon: Video, hasGuide: false },
  { name: 'Kling AI', description: 'An AI creative platform with tools for generating video and images.', purpose: 'AI-generated video and visuals', category: 'Video & Animation', url: 'https://klingai.com', icon: Video, hasGuide: false },
  { name: 'Descript', description: 'An audio and video editor with transcript-based editing and AI production features.', purpose: 'Podcast and video editing', category: 'Video & Animation', url: 'https://www.descript.com', icon: Video, hasGuide: false },
  { name: 'VEED', description: 'An online video editor with tools for subtitles, cleanup and AI-assisted production.', purpose: 'Browser-based video editing', category: 'Video & Animation', url: 'https://www.veed.io', icon: Video, hasGuide: false },
  { name: 'Synthesia', description: 'A platform for creating presenter-style videos with AI avatars and voiceovers.', purpose: 'Training and explainer videos', category: 'Video & Animation', url: 'https://www.synthesia.io', icon: Video, hasGuide: false },
  { name: 'HeyGen', description: 'An AI video platform for avatar-led videos, translation and localization workflows.', purpose: 'Avatar videos and video translation', category: 'Video & Animation', url: 'https://www.heygen.com', icon: Video, hasGuide: false },
  { name: 'Jasper', description: 'An AI writing platform focused on marketing content and brand-oriented workflows.', purpose: 'Marketing content production', category: 'Writing & Language', url: 'https://www.jasper.ai', icon: MessageSquareText, hasGuide: false },
  { name: 'Copy.ai', description: 'An AI platform for drafting marketing copy and supporting go-to-market workflows.', purpose: 'Marketing copy and sales content', category: 'Writing & Language', url: 'https://www.copy.ai', icon: MessageSquareText, hasGuide: false },
  { name: 'QuillBot', description: 'A writing toolkit with paraphrasing, summarizing and grammar-support features.', purpose: 'Rewriting and summarizing text', category: 'Writing & Language', url: 'https://quillbot.com', icon: MessageSquareText, hasGuide: false },
  { name: 'Wordtune', description: 'A writing assistant for rewriting sentences and adjusting tone and clarity.', purpose: 'Sentence-level rewriting', category: 'Writing & Language', url: 'https://www.wordtune.com', icon: MessageSquareText, hasGuide: false },
  { name: 'LanguageTool', description: 'A grammar and style checker for reviewing writing in multiple languages.', purpose: 'Grammar and style checking', category: 'Writing & Language', url: 'https://languagetool.org', icon: MessageSquareText, hasGuide: false },
  { name: 'Writesonic', description: 'An AI writing and search-visibility platform for creating and improving online content.', purpose: 'Content drafting and optimization', category: 'Writing & Language', url: 'https://writesonic.com', icon: MessageSquareText, hasGuide: false },
  { name: 'Murf AI', description: 'A voice-generation platform for producing narration and voiceovers from text.', purpose: 'Voiceovers for presentations and videos', category: 'Voice & Audio', url: 'https://murf.ai', icon: AudioLines, hasGuide: false },
  { name: 'PlayHT', description: 'A text-to-speech platform for generating natural-sounding voice content.', purpose: 'Text-to-speech and audio narration', category: 'Voice & Audio', url: 'https://play.ht', icon: AudioLines, hasGuide: false },
  { name: 'AIVA', description: 'An AI music composition platform for creating instrumental music and soundtrack ideas.', purpose: 'Instrumental music composition', category: 'Voice & Audio', url: 'https://www.aiva.ai', icon: AudioLines, hasGuide: false },
  { name: 'Udio', description: 'An AI music-generation service for exploring and creating music from prompts.', purpose: 'Music generation and song ideas', category: 'Voice & Audio', url: 'https://www.udio.com', icon: AudioLines, hasGuide: false },
  { name: 'Replit', description: 'A browser-based development environment with AI features for building and debugging apps.', purpose: 'Building and deploying software projects', category: 'Coding & Development', url: 'https://replit.com', icon: Code2, hasGuide: false },
  { name: 'Bolt.new', description: 'An AI-powered development tool for creating and iterating on web applications from prompts.', purpose: 'Rapid web app prototyping', category: 'Coding & Development', url: 'https://bolt.new', icon: Code2, hasGuide: false },
  { name: 'Lovable', description: 'An AI app-building platform for turning product ideas into working web applications.', purpose: 'Building full-stack app prototypes', category: 'Coding & Development', url: 'https://lovable.dev', icon: Code2, hasGuide: false },
  { name: 'v0', description: 'An AI interface-generation tool for creating and refining web UI concepts and code.', purpose: 'Generating frontend interfaces', category: 'Coding & Development', url: 'https://v0.app', icon: Code2, hasGuide: false },
  { name: 'Tabnine', description: 'An AI coding assistant that provides code completion and development support.', purpose: 'Code completion in developer workflows', category: 'Coding & Development', url: 'https://www.tabnine.com', icon: Code2, hasGuide: false },
  { name: 'ClickUp AI', description: 'AI features inside a work-management platform for tasks, documents and team workflows.', purpose: 'Project and task management', category: 'Productivity', url: 'https://clickup.com/ai', icon: Sparkles, hasGuide: false },
  { name: 'Make', description: 'A visual automation platform for connecting apps and designing multi-step workflows.', purpose: 'No-code workflow automation', category: 'Productivity', url: 'https://www.make.com', icon: Sparkles, hasGuide: false },
  { name: 'n8n', description: 'A workflow automation platform for connecting services and building custom automations.', purpose: 'Flexible workflow automation', category: 'Productivity', url: 'https://n8n.io', icon: Sparkles, hasGuide: false },
  { name: 'Otter.ai', description: 'An AI meeting assistant that creates transcripts and summaries from conversations.', purpose: 'Meeting notes and transcription', category: 'Productivity', url: 'https://otter.ai', icon: Sparkles, hasGuide: false },
  { name: 'Fireflies.ai', description: 'An AI meeting assistant for recording, transcribing and summarizing conversations.', purpose: 'Meeting transcription and searchable notes', category: 'Productivity', url: 'https://fireflies.ai', icon: Sparkles, hasGuide: false },
];

export function AllToolsPage() {
  useDocumentMeta({
    title: 'All Tools — Free Online Tools & AI Tools | HABARI',
    description: 'Explore HABARI online tools and a curated directory of external AI tools for writing, research, design, video, voice and coding.',
  });

  const { search } = useLocation();
  const [tab, setTab] = useState<DirectoryTab>('habari');
  const [category, setCategory] = useState<CategoryId | null>(() => findCategory(new URLSearchParams(search).get('category'))?.id ?? null);
  const [query, setQuery] = useState('');
  const results = searchTools(query, category);
  const aiResults = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return AI_TOOLS;
    return AI_TOOLS.filter((tool) => [tool.name, tool.description, tool.purpose, tool.category].join(' ').toLowerCase().includes(term));
  }, [query]);
  const hasFilters = Boolean(query.trim() || category);

  return (
    <div>
      <PageHeader
        eyebrow="Explore useful resources"
        title="All Tools"
        description="Find practical HABARI tools for everyday tasks, or explore AI services from other providers."
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Choose a tools directory">
          <button type="button" role="tab" aria-selected={tab === 'habari'} onClick={() => { setTab('habari'); setCategory(null); }} className={`rounded-full border px-5 py-2.5 text-sm font-bold transition-colors ${tab === 'habari' ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-300 bg-white text-navy-800 hover:border-primary-300'}`}>
            HABARI Tools ({searchTools('').length})
          </button>
          <button type="button" role="tab" aria-selected={tab === 'ai'} onClick={() => { setTab('ai'); setCategory(null); }} className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-bold transition-colors ${tab === 'ai' ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-300 bg-white text-navy-800 hover:border-primary-300'}`}>
            <Sparkles className="h-4 w-4" aria-hidden="true" /> AI Tools ({AI_TOOLS.length})
          </button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <Input
            id="all-tools-search"
            label={tab === 'ai' ? 'Search AI tools' : 'Search tools'}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tab === 'ai' ? "Try 'writing', 'images', 'research' or 'coding'" : "Try 'percentage' or 'time zone'"}
          />
          {tab === 'habari' ? (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              <CategoryChip label="All" active={category === null} onClick={() => setCategory(null)} />
              {CATEGORIES.map((item) => (
                <CategoryChip key={item.id} label={item.name} active={category === item.id} onClick={() => setCategory(item.id)} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">Search by task or AI tool category.</p>
          )}
        </div>

        {tab === 'ai' ? (
          <section className="mt-8 rounded-2xl border border-violet-100 bg-violet-50/70 p-6 sm:p-7" aria-labelledby="ai-tool-selection-title">
            <p className="text-xs font-bold uppercase tracking-wider text-violet-700">A practical starting point</p>
            <h2 id="ai-tool-selection-title" className="mt-2 text-xl font-bold text-navy-900">Choose an AI tool by the job you need to do</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Different AI services solve different problems. Start with the task, then compare the workflow, output quality and limits before choosing a service.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl border border-violet-100 bg-white p-4"><h3 className="font-bold text-navy-900">Research and learning</h3><p className="mt-2 text-sm leading-6 text-slate-600">Look for source links, document-grounded answers and clear ways to check where information came from. Open original sources before relying on a summary.</p><p className="mt-3 text-xs font-semibold text-violet-700">Explore: Perplexity, NotebookLM, Gemini</p></div>
              <div className="rounded-xl border border-violet-100 bg-white p-4"><h3 className="font-bold text-navy-900">Writing and editing</h3><p className="mt-2 text-sm leading-6 text-slate-600">Decide whether you need a first draft, a rewrite or proofreading. Compare edits with your original so important details and your intended meaning remain intact.</p><p className="mt-3 text-xs font-semibold text-violet-700">Explore: ChatGPT, Claude, Grammarly, DeepL Write</p></div>
              <div className="rounded-xl border border-violet-100 bg-white p-4"><h3 className="font-bold text-navy-900">Images and design</h3><p className="mt-2 text-sm leading-6 text-slate-600">Check control over layout, style and revisions. Review image artifacts, asset permissions and commercial-use terms before publishing.</p><p className="mt-3 text-xs font-semibold text-violet-700">Explore: Canva, Adobe Firefly, Leonardo AI</p></div>
              <div className="rounded-xl border border-violet-100 bg-white p-4"><h3 className="font-bold text-navy-900">Video and audio</h3><p className="mt-2 text-sm leading-6 text-slate-600">Check export quality, generation limits, caption accuracy and rights for music, footage and voices. Preview the finished result before sharing it.</p><p className="mt-3 text-xs font-semibold text-violet-700">Explore: CapCut, Runway, ElevenLabs, Suno</p></div>
              <div className="rounded-xl border border-violet-100 bg-white p-4"><h3 className="font-bold text-navy-900">Coding and software</h3><p className="mt-2 text-sm leading-6 text-slate-600">Prefer tools that fit your editor and project workflow. Review every proposed change, protect secrets and run tests before accepting generated code.</p><p className="mt-3 text-xs font-semibold text-violet-700">Explore: GitHub Copilot, Cursor</p></div>
              <div className="rounded-xl border border-violet-100 bg-white p-4"><h3 className="font-bold text-navy-900">Productivity and automation</h3><p className="mt-2 text-sm leading-6 text-slate-600">Map the steps you want to automate, check app permissions and test with sample data before connecting a workflow to real records.</p><p className="mt-3 text-xs font-semibold text-violet-700">Explore: Notion AI, Zapier</p></div>
            </div>
            <div className="mt-5 border-t border-violet-200 pt-4"><h3 className="font-bold text-navy-900">Before you sign up</h3><ul className="mt-2 grid gap-2 text-sm leading-6 text-slate-600 sm:grid-cols-3"><li>• Confirm the current free limits and paid features on the provider’s own site.</li><li>• Read the privacy and data-retention terms before uploading private material.</li><li>• Test one real task and judge the result, not just the marketing claims.</li></ul></div>
          </section>
        ) : null}

        {tab === 'habari' ? (
          <>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4" aria-live="polite">
              <p className="text-sm font-medium text-slate-600">Showing {results.length} of {searchTools('').length} HABARI tools</p>
              {hasFilters ? <Button variant="ghost" onClick={() => { setQuery(''); setCategory(null); }}>Clear filters</Button> : null}
            </div>
            {results.length > 0 ? (
              <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((tool) => <li key={tool.slug}><ToolCard tool={tool} /></li>)}
              </ul>
            ) : (
              <EmptyState onClear={() => { setQuery(''); setCategory(null); }} />
            )}
          </>
        ) : (
          <>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4" aria-live="polite">
              <div>
                <p className="text-sm font-medium text-slate-600">Showing {aiResults.length} of {AI_TOOLS.length} AI services</p>
                <p className="mt-1 text-xs text-slate-500">These are external services, not tools built or operated by HABARI.</p>
              </div>
              {query ? <Button variant="ghost" onClick={() => setQuery('')}>Clear search</Button> : null}
            </div>
            {aiResults.length > 0 ? (
              <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {aiResults.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <li key={tool.name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                        <div><p className="text-xs font-semibold uppercase tracking-wide text-primary-700">{tool.category}</p><h2 className="mt-1 text-lg font-bold text-navy-900">{tool.name}</h2></div>
                      </div>
                      <p className="mt-4 flex-1 text-sm leading-6 text-slate-600">{tool.description}</p>
                      <p className="mt-3 text-xs font-semibold text-slate-500">Useful for: {tool.purpose}</p>
                      {tool.hasGuide === false ? (
                        <a href={tool.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-primary-700">
                          Visit official website <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link to={tool.url} className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-primary-700">
                          Read {tool.name} guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <EmptyState onClear={() => setQuery('')} />
            )}
          </>
        )}

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-600">
          <strong className="text-navy-900">A note about AI services:</strong> AI products may offer free access with usage limits, paid plans, or both. Features, availability and prices can change. Check each provider’s website before signing up, and avoid entering private, financial or sensitive information unless you understand the provider’s data policies. HABARI is not affiliated with or responsible for third-party services listed here.
        </div>
      </section>
    </div>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
      <p className="text-lg font-semibold text-navy-900">No tools match your search</p>
      <p className="mt-2 text-slate-600">Try a different search term.</p>
      <Button variant="ghost" onClick={onClear}>Clear search</Button>
    </div>
  );
}

interface CategoryChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function CategoryChip({ label, active, onClick }: CategoryChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
        active ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-300 bg-white text-navy-800 hover:border-primary-300 hover:text-primary-700'
      }`}
    >
      {label}
    </button>
  );
}
