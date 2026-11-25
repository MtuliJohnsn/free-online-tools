import { useMemo, useState } from 'react';
import { ArrowRight, Bot, Code2, Image, MessageSquareText, Search, Sparkles, Video, AudioLines } from 'lucide-react';
import { findCategory, searchTools, CATEGORIES, type CategoryId } from '@/data/tools';
import { Link, useLocation } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { PageHeader } from '@/components/PageHeader';
import { ToolCard } from '@/components/ToolCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/FormControls';

type DirectoryTab = 'habari' | 'ai' | 'creative';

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
  { name: 'Microsoft Copilot', description: 'An AI assistant for answering questions, creating content and working across Microsoft services.', purpose: 'General assistance and Microsoft workflows', category: 'AI Assistants', url: '/tools/microsoft-copilot', icon: Bot },
  { name: 'Meta AI', description: 'A conversational AI assistant for questions, brainstorming and everyday creative tasks.', purpose: 'Everyday questions and ideas', category: 'AI Assistants', url: '/tools/meta-ai', icon: Bot },
  { name: 'Grok', description: 'A conversational AI assistant with search and information features.', purpose: 'General assistance and current-topic exploration', category: 'AI Assistants', url: '/tools/grok', icon: Bot },
  { name: 'Mistral Le Chat', description: 'An AI assistant for research, writing, coding and document-based tasks.', purpose: 'General assistance and analysis', category: 'AI Assistants', url: '/tools/mistral-le-chat', icon: Bot },
  { name: 'DeepSeek', description: 'An AI assistant offering conversational, reasoning and coding capabilities.', purpose: 'Reasoning and coding tasks', category: 'AI Assistants', url: '/tools/deepseek', icon: Bot },
  { name: 'Poe', description: 'A platform for exploring and chatting with AI assistants and bots from different providers.', purpose: 'Trying different AI assistants', category: 'AI Assistants', url: '/tools/poe', icon: Bot },
  { name: 'Elicit', description: 'A research assistant designed to help find and synthesize academic papers.', purpose: 'Literature reviews and academic research', category: 'Research', url: '/tools/elicit', icon: Search },
  { name: 'Consensus', description: 'A research search engine that helps explore findings from scientific papers.', purpose: 'Evidence discovery from research papers', category: 'Research', url: '/tools/consensus', icon: Search },
  { name: 'Scite', description: 'A research platform that helps inspect how scholarly publications are cited.', purpose: 'Checking research context and citations', category: 'Research', url: '/tools/scite', icon: Search },
  { name: 'ResearchRabbit', description: 'A research discovery tool for exploring connected academic papers and authors.', purpose: 'Finding related academic literature', category: 'Research', url: '/tools/researchrabbit', icon: Search },
  { name: 'Semantic Scholar', description: 'An academic search platform with AI-supported discovery features.', purpose: 'Searching scholarly literature', category: 'Research', url: '/tools/semantic-scholar', icon: Search },
  { name: 'Ideogram', description: 'An image-generation platform known for creating visuals that can include readable text.', purpose: 'Posters, graphics and text-led images', category: 'Images & Design', url: '/tools/ideogram', icon: Image },
  { name: 'Midjourney', description: 'An AI image-generation service for creating stylized visual concepts from prompts.', purpose: 'Art direction and image generation', category: 'Images & Design', url: '/tools/midjourney', icon: Image },
  { name: 'Recraft', description: 'A visual-generation platform for creating illustrations, icons and design assets.', purpose: 'Brand graphics and vector-style assets', category: 'Images & Design', url: '/tools/recraft', icon: Image },
  { name: 'Krea', description: 'A creative platform for generating, editing and enhancing visual content with AI.', purpose: 'Visual exploration and image enhancement', category: 'Images & Design', url: '/tools/krea', icon: Image },
  { name: 'Playground', description: 'An AI-assisted creative platform for generating and editing images and designs.', purpose: 'Image creation and design experiments', category: 'Images & Design', url: '/tools/playground', icon: Image },
  { name: 'Pika', description: 'An AI video creation platform for turning prompts and images into short clips.', purpose: 'Short-form generative video', category: 'Video & Animation', url: '/tools/pika', icon: Video },
  { name: 'Luma Dream Machine', description: 'A generative video tool for creating and developing visual scenes from prompts and images.', purpose: 'Generative video and scene concepts', category: 'Video & Animation', url: '/tools/luma-dream-machine', icon: Video },
  { name: 'Kling AI', description: 'An AI creative platform with tools for generating video and images.', purpose: 'AI-generated video and visuals', category: 'Video & Animation', url: '/tools/kling-ai', icon: Video },
  { name: 'Descript', description: 'An audio and video editor with transcript-based editing and AI production features.', purpose: 'Podcast and video editing', category: 'Video & Animation', url: '/tools/descript', icon: Video },
  { name: 'VEED', description: 'An online video editor with tools for subtitles, cleanup and AI-assisted production.', purpose: 'Browser-based video editing', category: 'Video & Animation', url: '/tools/veed', icon: Video },
  { name: 'Synthesia', description: 'A platform for creating presenter-style videos with AI avatars and voiceovers.', purpose: 'Training and explainer videos', category: 'Video & Animation', url: '/tools/synthesia', icon: Video },
  { name: 'HeyGen', description: 'An AI video platform for avatar-led videos, translation and localization workflows.', purpose: 'Avatar videos and video translation', category: 'Video & Animation', url: '/tools/heygen', icon: Video },
  { name: 'Jasper', description: 'An AI writing platform focused on marketing content and brand-oriented workflows.', purpose: 'Marketing content production', category: 'Writing & Language', url: '/tools/jasper', icon: MessageSquareText },
  { name: 'Copy.ai', description: 'An AI platform for drafting marketing copy and supporting go-to-market workflows.', purpose: 'Marketing copy and sales content', category: 'Writing & Language', url: '/tools/copy-ai', icon: MessageSquareText },
  { name: 'QuillBot', description: 'A writing toolkit with paraphrasing, summarizing and grammar-support features.', purpose: 'Rewriting and summarizing text', category: 'Writing & Language', url: '/tools/quillbot', icon: MessageSquareText },
  { name: 'Wordtune', description: 'A writing assistant for rewriting sentences and adjusting tone and clarity.', purpose: 'Sentence-level rewriting', category: 'Writing & Language', url: '/tools/wordtune', icon: MessageSquareText },
  { name: 'LanguageTool', description: 'A grammar and style checker for reviewing writing in multiple languages.', purpose: 'Grammar and style checking', category: 'Writing & Language', url: '/tools/languagetool', icon: MessageSquareText },
  { name: 'Writesonic', description: 'An AI writing and search-visibility platform for creating and improving online content.', purpose: 'Content drafting and optimization', category: 'Writing & Language', url: '/tools/writesonic', icon: MessageSquareText },
  { name: 'Murf AI', description: 'A voice-generation platform for producing narration and voiceovers from text.', purpose: 'Voiceovers for presentations and videos', category: 'Voice & Audio', url: '/tools/murf-ai', icon: AudioLines },
  { name: 'PlayHT', description: 'A text-to-speech platform for generating natural-sounding voice content.', purpose: 'Text-to-speech and audio narration', category: 'Voice & Audio', url: '/tools/playht', icon: AudioLines },
  { name: 'AIVA', description: 'An AI music composition platform for creating instrumental music and soundtrack ideas.', purpose: 'Instrumental music composition', category: 'Voice & Audio', url: '/tools/aiva', icon: AudioLines },
  { name: 'Udio', description: 'An AI music-generation service for exploring and creating music from prompts.', purpose: 'Music generation and song ideas', category: 'Voice & Audio', url: '/tools/udio', icon: AudioLines },
  { name: 'Replit', description: 'A browser-based development environment with AI features for building and debugging apps.', purpose: 'Building and deploying software projects', category: 'Coding & Development', url: '/tools/replit', icon: Code2 },
  { name: 'Bolt.new', description: 'An AI-powered development tool for creating and iterating on web applications from prompts.', purpose: 'Rapid web app prototyping', category: 'Coding & Development', url: '/tools/bolt-new', icon: Code2 },
  { name: 'Lovable', description: 'An AI app-building platform for turning product ideas into working web applications.', purpose: 'Building full-stack app prototypes', category: 'Coding & Development', url: '/tools/lovable', icon: Code2 },
  { name: 'v0', description: 'An AI interface-generation tool for creating and refining web UI concepts and code.', purpose: 'Generating frontend interfaces', category: 'Coding & Development', url: '/tools/v0', icon: Code2 },
  { name: 'Tabnine', description: 'An AI coding assistant that provides code completion and development support.', purpose: 'Code completion in developer workflows', category: 'Coding & Development', url: '/tools/tabnine', icon: Code2 },
  { name: 'ClickUp AI', description: 'AI features inside a work-management platform for tasks, documents and team workflows.', purpose: 'Project and task management', category: 'Productivity', url: '/tools/clickup-ai', icon: Sparkles },
  { name: 'Make', description: 'A visual automation platform for connecting apps and designing multi-step workflows.', purpose: 'No-code workflow automation', category: 'Productivity', url: '/tools/make', icon: Sparkles },
  { name: 'n8n', description: 'A workflow automation platform for connecting services and building custom automations.', purpose: 'Flexible workflow automation', category: 'Productivity', url: '/tools/n8n', icon: Sparkles },
  { name: 'Otter.ai', description: 'An AI meeting assistant that creates transcripts and summaries from conversations.', purpose: 'Meeting notes and transcription', category: 'Productivity', url: '/tools/otter-ai', icon: Sparkles },
  { name: 'Fireflies.ai', description: 'An AI meeting assistant for recording, transcribing and summarizing conversations.', purpose: 'Meeting transcription and searchable notes', category: 'Productivity', url: '/tools/fireflies-ai', icon: Sparkles },
  { name: 'Gamma', description: 'Turns prompts and source material into visual slides and shareable pages.', purpose: 'Creating first-draft presentations', category: 'Presentations', url: '/tools/gamma', icon: Sparkles },
  { name: 'Beautiful.ai', description: 'A presentation platform with guided layouts and design automation for business slides.', purpose: 'Polished business presentations', category: 'Presentations', url: '/tools/beautiful-ai', icon: Sparkles },
  { name: 'Pitch', description: 'A collaborative platform for creating, sharing and reviewing slide decks.', purpose: 'Team slide collaboration', category: 'Presentations', url: '/tools/pitch', icon: Sparkles },
  { name: 'SlidesAI', description: 'Turns written content into presentation slide drafts for supported slide workflows.', purpose: 'Turning notes into slide drafts', category: 'Presentations', url: '/tools/slidesai', icon: Sparkles },
  { name: 'Prezi AI', description: 'AI-assisted tools for developing visual storytelling and presentation drafts.', purpose: 'Visual storytelling', category: 'Presentations', url: '/tools/prezi-ai', icon: Sparkles },
  { name: 'Figma AI', description: 'AI-assisted features for interface design, prototyping and design workflows.', purpose: 'UI design and prototyping', category: 'Design', url: '/tools/figma-ai', icon: Image },
  { name: 'Framer AI', description: 'AI-assisted tools for generating and refining website layouts and copy.', purpose: 'Website prototypes and landing pages', category: 'Design', url: '/tools/framer-ai', icon: Image },
  { name: 'Uizard', description: 'Turns text prompts and sketches into interface mockups and prototypes.', purpose: 'App and website wireframes', category: 'Design', url: '/tools/uizard', icon: Image },
  { name: 'Napkin AI', description: 'Turns written ideas into diagrams and visual graphics.', purpose: 'Diagrams from written explanations', category: 'Design', url: '/tools/napkin-ai', icon: Image },
  { name: 'Microsoft Designer', description: 'AI-assisted image and layout creation for everyday visual content.', purpose: 'Social graphics and visual assets', category: 'Design', url: '/tools/microsoft-designer', icon: Image },
  { name: 'Surfer SEO', description: 'SEO content platform with tools for researching and optimizing web pages and articles.', purpose: 'Content optimization', category: 'Marketing & SEO', url: '/tools/surfer-seo', icon: Sparkles },
  { name: 'Semrush', description: 'Digital marketing platform for search visibility, keyword research and competitive analysis.', purpose: 'SEO research and marketing analysis', category: 'Marketing & SEO', url: '/tools/semrush', icon: Search },
  { name: 'AdCreative.ai', description: 'Generates and evaluates advertising visuals and copy concepts.', purpose: 'Ad creative concepts', category: 'Marketing & SEO', url: '/tools/adcreative-ai', icon: Image },
  { name: 'Ocoya', description: 'Marketing content platform for creating and managing social media posts and assets.', purpose: 'Social media content', category: 'Marketing & SEO', url: '/tools/ocoya', icon: Sparkles },
  { name: 'Rytr', description: 'AI writing assistant for drafting emails, product descriptions and social copy.', purpose: 'Short-form writing', category: 'Writing & Language', url: '/tools/rytr', icon: MessageSquareText },
  { name: 'Ollama', description: 'Runs supported language models locally on a computer.', purpose: 'Local language models', category: 'Local AI', url: '/tools/ollama', icon: Code2 },
  { name: 'LM Studio', description: 'Desktop app for discovering, downloading and running compatible local language models.', purpose: 'Testing local AI models', category: 'Local AI', url: '/tools/lm-studio', icon: Code2 },
  { name: 'Jan', description: 'Open-source desktop AI assistant designed to run supported models locally.', purpose: 'Local-first AI experimentation', category: 'Local AI', url: '/tools/jan', icon: Code2 },
  { name: 'AnythingLLM', description: 'AI assistant platform for documents and knowledge bases using local or hosted models.', purpose: 'Document knowledge bases', category: 'Local AI', url: '/tools/anythingllm', icon: Code2 },
  { name: 'Open WebUI', description: 'Self-hostable interface for interacting with supported language models and AI services.', purpose: 'Self-hosted AI chat', category: 'Local AI', url: '/tools/open-webui', icon: Code2 },
  { name: 'Hugging Face', description: 'Platform for discovering machine-learning models, datasets, demos and developer resources.', purpose: 'Open models and ML resources', category: 'AI Models & Platforms', url: '/tools/hugging-face', icon: Code2 },
  { name: 'ChatPDF', description: 'Document question-answering service for asking questions about uploaded PDFs.', purpose: 'PDF research', category: 'Research', url: '/tools/chatpdf', icon: Search },
  { name: 'Humata AI', description: 'Document assistant for asking questions about files and extracting information.', purpose: 'Document review', category: 'Research', url: '/tools/humata-ai', icon: Search },
  { name: 'SciSpace', description: 'Research platform for discovering, reading and understanding scientific literature.', purpose: 'Academic papers', category: 'Research', url: '/tools/scispace', icon: Search },
  { name: 'You.com', description: 'AI search and assistant platform for exploring topics and web information.', purpose: 'AI web search', category: 'Research', url: '/tools/you-com', icon: Search },
  { name: 'Genspark', description: 'AI research and agent platform for exploring topics and compiling information.', purpose: 'Multi-step research', category: 'Research', url: '/tools/genspark', icon: Search },
  { name: 'Opus Clip', description: 'Video repurposing platform for turning longer videos into shorter social clips.', purpose: 'Short-form video clips', category: 'Video & Animation', url: '/tools/opus-clip', icon: Video },
  { name: 'Captions', description: 'Video creation and editing app with tools for captions and creator workflows.', purpose: 'Creator video editing', category: 'Video & Animation', url: '/tools/captions', icon: Video },
  { name: 'InVideo AI', description: 'Video creation platform that turns scripts and prompts into editable video drafts.', purpose: 'Marketing and explainer videos', category: 'Video & Animation', url: '/tools/invideo-ai', icon: Video },
  { name: 'Fliki', description: 'Text-to-video and text-to-speech platform for narrated visual content.', purpose: 'Narrated videos', category: 'Video & Animation', url: '/tools/fliki', icon: Video },
  { name: 'D-ID', description: 'Creates talking-avatar videos and visual communication content.', purpose: 'Avatar explainers', category: 'Video & Animation', url: '/tools/d-id', icon: Video },
  { name: 'Adobe Podcast', description: 'Audio platform with tools for enhancing speech recordings and podcast content.', purpose: 'Speech cleanup', category: 'Voice & Audio', url: '/tools/adobe-podcast', icon: AudioLines },
  { name: 'LALAL.AI', description: 'Audio processing service for separating vocals and instruments into stems.', purpose: 'Audio stem separation', category: 'Voice & Audio', url: '/tools/lalal-ai', icon: AudioLines },
  { name: 'Soundraw', description: 'AI music platform for generating and customizing music for creative projects.', purpose: 'Background music', category: 'Voice & Audio', url: '/tools/soundraw', icon: AudioLines },
  { name: 'Beatoven.ai', description: 'Generates background scores for videos, podcasts and other media.', purpose: 'Podcast and video scores', category: 'Voice & Audio', url: '/tools/beatoven-ai', icon: AudioLines },
  { name: 'Julius AI', description: 'AI data assistant for exploring datasets, analytical questions and visualizations.', purpose: 'Spreadsheet analysis', category: 'Data & Analytics', url: '/tools/julius-ai', icon: Sparkles },
  { name: 'Chatbase', description: 'Builds AI chat assistants using business content and connected knowledge sources.', purpose: 'Website support bots', category: 'Customer Support', url: '/tools/chatbase', icon: Sparkles },
  { name: 'Tidio AI', description: 'Customer service platform with AI-assisted chat and support automation.', purpose: 'Customer support chat', category: 'Customer Support', url: '/tools/tidio-ai', icon: Sparkles },
  { name: 'Photoroom', description: 'Image editing platform with AI tools for product photos, backgrounds and marketing visuals.', purpose: 'Product photography', category: 'Design', url: '/tools/photoroom', icon: Image }
];

export function AllToolsPage() {
  useDocumentMeta({
    title: 'Free Online Tools & 100 AI Services | HABARI Directory',
    description: 'Browse practical free online calculators, text and developer tools, plus 100 AI services with task-based guidance and links to detailed HABARI guides.',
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
          <button type="button" role="tab" aria-selected={tab === 'creative'} onClick={() => { setTab('creative'); setCategory(null); setQuery(''); }} className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-bold transition-colors ${tab === 'creative' ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-300 bg-white text-navy-800 hover:border-primary-300'}`}>
            <Image className="h-4 w-4" aria-hidden="true" /> Creative AI (98)
          </button>
        </div>

        {tab !== 'creative' ? <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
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
        </div> : null}

        {tab === 'creative' ? (
          <section className="mt-8 rounded-2xl border border-cyan-200 bg-gradient-to-br from-slate-950 to-indigo-950 p-7 text-white sm:p-9" aria-labelledby="creative-ai-directory-title">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">HABARI Creative AI directory</p>
            <h2 id="creative-ai-directory-title" className="mt-2 text-2xl font-black sm:text-3xl">Explore 98 image and video AI tools</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">Compare creative apps, image models, video models and image-and-video helpers. Browse practical descriptions, access notes and category filters before choosing a tool.</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2">22 apps & interfaces</span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2">40 image models</span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2">19 video models</span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2">17 creative helpers</span>
            </div>
            <Link to="/ai-creative-tools" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-cyan-200">
              Browse all 98 Creative AI tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>
        ) : null}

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
