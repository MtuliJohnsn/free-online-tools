import { useMemo, useState } from 'react';
import { Bot, Code2, ExternalLink, Image, MessageSquareText, Search, Sparkles, Video, AudioLines, Languages } from 'lucide-react';
import { findCategory, searchTools, CATEGORIES, type CategoryId } from '@/data/tools';
import { useLocation } from '@/lib/router';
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
};

const AI_TOOLS: AiTool[] = [
  { name: 'ChatGPT', description: 'An AI assistant for questions, writing, learning, brainstorming, analysis and more.', purpose: 'General AI assistant', category: 'AI Assistants', url: 'https://chatgpt.com/', icon: Bot },
  { name: 'Claude', description: 'An AI assistant useful for writing, working with documents, analysis and coding help.', purpose: 'Writing and analysis', category: 'AI Assistants', url: 'https://claude.ai/', icon: MessageSquareText },
  { name: 'Google Gemini', description: 'Google’s AI assistant for asking questions, exploring ideas and working across supported Google experiences.', purpose: 'General AI assistant', category: 'AI Assistants', url: 'https://gemini.google.com/', icon: Bot },
  { name: 'Microsoft Copilot', description: 'An AI assistant for questions, writing, research and supported Microsoft experiences.', purpose: 'General AI assistant', category: 'AI Assistants', url: 'https://copilot.microsoft.com/', icon: Bot },
  { name: 'Perplexity', description: 'An AI-powered search and answer service designed to help explore topics and find cited sources.', purpose: 'Research and search', category: 'Research', url: 'https://www.perplexity.ai/', icon: Search },
  { name: 'Grammarly', description: 'Writing assistance for checking grammar, clarity, tone and other writing improvements.', purpose: 'Writing improvement', category: 'Writing & Language', url: 'https://www.grammarly.com/', icon: MessageSquareText },
  { name: 'DeepL Translator', description: 'Translate text and supported documents between languages.', purpose: 'Translation', category: 'Writing & Language', url: 'https://www.deepl.com/translator', icon: Languages },
  { name: 'Canva', description: 'A visual design platform with AI-assisted features for creating graphics, presentations and other content.', purpose: 'Design and graphics', category: 'Images & Design', url: 'https://www.canva.com/', icon: Image },
  { name: 'Adobe Firefly', description: 'Adobe’s generative AI tools for creating and editing images and other creative content.', purpose: 'Image generation', category: 'Images & Design', url: 'https://firefly.adobe.com/', icon: Image },
  { name: 'Runway', description: 'AI-powered creative tools for generating and editing video and visual media.', purpose: 'Video creation', category: 'Video & Animation', url: 'https://runwayml.com/', icon: Video },
  { name: 'ElevenLabs', description: 'AI voice tools for text-to-speech, speech generation and other audio workflows.', purpose: 'Voice and audio', category: 'Voice & Audio', url: 'https://elevenlabs.io/', icon: AudioLines },
  { name: 'GitHub Copilot', description: 'An AI coding assistant that helps developers understand and write code.', purpose: 'Coding assistant', category: 'Coding & Development', url: 'https://github.com/features/copilot', icon: Code2 },
  { name: 'Notion AI', description: 'AI features inside Notion that help summarize, draft, organize and work with notes and documents.', purpose: 'Notes and productivity', category: 'Productivity', url: 'https://www.notion.com/product/ai', icon: Sparkles },
  { name: 'Hugging Face', description: 'A platform for exploring and trying a wide range of community-built AI models and demos.', purpose: 'Explore AI models', category: 'AI Models', url: 'https://huggingface.co/', icon: Bot },
  { name: 'Ideogram', description: 'An AI image-generation service for creating visuals from text prompts.', purpose: 'Image generation', category: 'Images & Design', url: 'https://ideogram.ai/', icon: Image },
  { name: 'Pika', description: 'An AI creative platform for generating and editing video from prompts and visual inputs.', purpose: 'Video creation', category: 'Video & Animation', url: 'https://pika.art/', icon: Video },
  { name: 'Descript', description: 'An audio and video editor with AI features for transcription, editing and content production.', purpose: 'Audio and video editing', category: 'Voice & Audio', url: 'https://www.descript.com/', icon: AudioLines },
  { name: 'Suno', description: 'An AI music creation service that generates songs from text descriptions.', purpose: 'Music creation', category: 'Voice & Audio', url: 'https://suno.com/', icon: AudioLines },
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
          <button type="button" onClick={() => { setTab('ai'); setCategory(null); }} aria-pressed={tab === 'ai'} className={`mt-2 inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition-colors ${tab === 'ai' ? 'border-primary-600 bg-primary-600 text-white' : 'border-primary-200 bg-primary-50 text-primary-700 hover:border-primary-400'}`}>
            <Sparkles className="h-4 w-4" aria-hidden="true" /> AI Tools
          </button>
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
                      <a href={tool.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-primary-700">
                        Visit {tool.name} <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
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
