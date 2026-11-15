import type { ComponentType } from 'react';
import { lazy } from 'react';
import { Briefcase, CalendarClock, Cake, CaseSensitive, Calculator, Clock, FileText, Globe, KeyRound, Landmark, Percent, Dices, Tag, Type, Code2, Binary, Fingerprint, Link2, Regex, FileJson, GitCompare, Timer, Palette, FileCode, Bot, BrainCircuit, Image, Video, Mic, Sparkles, Search } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type CategoryId = 'calculators' | 'text' | 'datetime' | 'productivity' | 'developer' | 'ai';

export interface ToolCategory {
  id: CategoryId;
  name: string;
  description: string;
  icon: LucideIcon;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  summary: string;
  description: string;
  category: CategoryId;
  icon: LucideIcon;
  keywords: string[];
  component: ComponentType;
}

export const CATEGORIES: ToolCategory[] = [
  { id: 'calculators', name: 'Calculators', description: 'Age, percentages, loans and discounts', icon: Calculator },
  { id: 'text', name: 'Text Tools', description: 'Count, format and transform your writing', icon: Type },
  { id: 'datetime', name: 'Date & Time', description: 'Live clocks and world time conversion', icon: CalendarClock },
  { id: 'productivity', name: 'Productivity', description: 'Generators for numbers and passwords', icon: Briefcase },
  { id: 'developer', name: 'Developer Tools', description: 'JSON, Base64, regex, UUIDs and more code utilities', icon: Code2 },
  { id: 'ai', name: 'AI Tools', description: 'AI assistants, research, image, video, writing and coding tools', icon: Sparkles },
];

const TOOLS: ToolDefinition[] = [
  {
    slug: 'word-counter',
    name: 'Word Counter',
    summary: 'Count words, characters, sentences and paragraphs with reading time.',
    description: 'Free word counter. See words, characters, sentences, paragraphs, reading and speaking time as you type.',
    category: 'text',
    icon: FileText,
    keywords: ['words', 'characters', 'count', 'essay', 'reading time'],
    component: lazy(() => import('@/pages/tools/WordCounter').then((m) => ({ default: m.WordCounter }))),
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    summary: 'Convert text to uppercase, lowercase, title case, camelCase, snake_case and more.',
    description: 'Free case converter. Switch text between UPPERCASE, lowercase, Title Case, camelCase, snake_case, kebab-case and more.',
    category: 'text',
    icon: CaseSensitive,
    keywords: ['uppercase', 'lowercase', 'title case', 'camelcase', 'snake case', 'capitalize'],
    component: lazy(() => import('@/pages/tools/CaseConverter').then((m) => ({ default: m.CaseConverter }))),
  },
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    summary: 'Find your exact age in years, months and days, plus your next birthday.',
    description: 'Free age calculator. Get your exact age in years, months and days, total weeks and hours, and days until your next birthday.',
    category: 'calculators',
    icon: Cake,
    keywords: ['age', 'birthday', 'date of birth', 'years old'],
    component: lazy(() => import('@/pages/tools/AgeCalculator').then((m) => ({ default: m.AgeCalculator }))),
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    summary: 'Work out percentages of a number, what percent one number is of another, and percentage change.',
    description: 'Free percentage calculator. Calculate X% of Y, find what percent X is of Y, and measure percentage increase or decrease.',
    category: 'calculators',
    icon: Percent,
    keywords: ['percent', 'percentage', 'percentage change', 'ratio'],
    component: lazy(() => import('@/pages/tools/PercentageCalculator').then((m) => ({ default: m.PercentageCalculator }))),
  },
  {
    slug: 'random-number-generator',
    name: 'Random Number Generator',
    summary: 'Generate random whole numbers in any range, with or without repeats.',
    description: 'Free random number generator. Pick random whole numbers between any minimum and maximum, with optional unique results.',
    category: 'productivity',
    icon: Dices,
    keywords: ['random', 'number', 'dice', 'lottery', 'draw'],
    component: lazy(() => import('@/pages/tools/RandomNumberGenerator').then((m) => ({ default: m.RandomNumberGenerator }))),
  },
  {
    slug: 'live-digital-clock',
    name: 'Live Digital Clock',
    summary: 'A large digital clock that updates every second in your local time zone.',
    description: 'Free live digital clock. See the current time and date in your time zone, updating every second, in 12 or 24-hour format.',
    category: 'datetime',
    icon: Clock,
    keywords: ['clock', 'time', 'digital', 'now', 'live'],
    component: lazy(() => import('@/pages/tools/LiveClock').then((m) => ({ default: m.LiveClock }))),
  },
  {
    slug: 'world-time-converter',
    name: 'World Time Converter',
    summary: 'Convert a date and time between cities and time zones around the world.',
    description: 'Free world time converter. Compare one moment across cities in different time zones, including day differences.',
    category: 'datetime',
    icon: Globe,
    keywords: ['time zone', 'world clock', 'convert time', 'timezone', 'city time'],
    component: lazy(() => import('@/pages/tools/WorldTimeConverter').then((m) => ({ default: m.WorldTimeConverter }))),
  },
  {
    slug: 'loan-calculator',
    name: 'Loan Calculator',
    summary: 'Estimate monthly repayments, total interest and a yearly loan breakdown.',
    description: 'Free loan calculator. Estimate monthly loan payments, total interest and a year-by-year breakdown of principal and balance.',
    category: 'calculators',
    icon: Landmark,
    keywords: ['loan', 'mortgage', 'interest', 'repayment', 'emi', 'monthly payment'],
    component: lazy(() => import('@/pages/tools/LoanCalculator').then((m) => ({ default: m.LoanCalculator }))),
  },
  {
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    summary: 'Find the sale price, your savings and the total with tax, including stacked discounts.',
    description: 'Free discount calculator. Work out the final sale price, how much you save, and the total with sales tax, with optional stacked discounts.',
    category: 'calculators',
    icon: Tag,
    keywords: ['discount', 'sale', 'savings', 'price', 'tax', 'off'],
    component: lazy(() => import('@/pages/tools/DiscountCalculator').then((m) => ({ default: m.DiscountCalculator }))),
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    summary: 'Create strong, random passwords with the characters you choose.',
    description: 'Free password generator. Create strong random passwords with custom length and character types, created privately in your browser.',
    category: 'productivity',
    icon: KeyRound,
    keywords: ['password', 'secure', 'random', 'strong password', 'security'],
    component: lazy(() => import('@/pages/tools/PasswordGenerator').then((m) => ({ default: m.PasswordGenerator }))),
  },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter & Validator',
    summary: 'Format, minify and validate JSON with clear syntax error messages.',
    description: 'Free JSON formatter and validator. Beautify or minify JSON and spot syntax errors instantly.',
    category: 'developer',
    icon: FileJson,
    keywords: ['json', 'format', 'minify', 'validate', 'beautify', 'pretty print'],
    component: lazy(() => import('@/pages/tools/JsonFormatter').then((m) => ({ default: m.JsonFormatter }))),
  },
  {
    slug: 'base64-encoder-decoder',
    name: 'Base64 Encoder & Decoder',
    summary: 'Encode text to Base64 and decode Base64 back to readable text.',
    description: 'Free Base64 encoder and decoder. Convert text to Base64 and back, with clear error handling for invalid input.',
    category: 'developer',
    icon: Binary,
    keywords: ['base64', 'encode', 'decode', 'atob', 'btoa'],
    component: lazy(() => import('@/pages/tools/Base64Encoder').then((m) => ({ default: m.Base64Encoder }))),
  },
  {
    slug: 'uuid-generator',
    name: 'UUID Generator',
    summary: 'Generate version 4 UUIDs instantly, with copy buttons for each.',
    description: 'Free UUID generator. Create one or many version 4 UUIDs in your browser with secure random values.',
    category: 'developer',
    icon: Fingerprint,
    keywords: ['uuid', 'guid', 'v4', 'identifier', 'unique id'],
    component: lazy(() => import('@/pages/tools/UuidGenerator').then((m) => ({ default: m.UuidGenerator }))),
  },
  {
    slug: 'url-encoder-decoder',
    name: 'URL Encoder & Decoder',
    summary: 'Encode and decode URL components safely for query strings.',
    description: 'Free URL encoder and decoder. Safely percent-encode special characters or decode URL-encoded strings.',
    category: 'developer',
    icon: Link2,
    keywords: ['url', 'encode', 'decode', 'percent', 'uri', 'query string'],
    component: lazy(() => import('@/pages/tools/UrlEncoder').then((m) => ({ default: m.UrlEncoder }))),
  },
  {
    slug: 'regex-tester',
    name: 'Regex Tester',
    summary: 'Test regular expressions against text and see all matches with groups.',
    description: 'Free regex tester. Enter a pattern and test text, see matches, capture groups and errors in real time.',
    category: 'developer',
    icon: Regex,
    keywords: ['regex', 'regular expression', 'pattern', 'match', 'test'],
    component: lazy(() => import('@/pages/tools/RegexTester').then((m) => ({ default: m.RegexTester }))),
  },
  {
    slug: 'yaml-to-json-converter',
    name: 'YAML to JSON Converter',
    summary: 'Convert valid YAML into formatted JSON quickly and accurately.',
    description: 'Free YAML to JSON converter. Paste YAML and get clean, formatted JSON output instantly.',
    category: 'developer',
    icon: FileCode,
    keywords: ['yaml', 'json', 'convert', 'yml', 'configuration'],
    component: lazy(() => import('@/pages/tools/YamlToJsonConverter').then((m) => ({ default: m.YamlToJsonConverter }))),
  },
  {
    slug: 'text-diff-checker',
    name: 'Text Diff Checker',
    summary: 'Compare two text inputs and highlight added, removed and matching lines.',
    description: 'Free text diff checker. Paste original and changed text to see a line-by-line comparison with additions and removals.',
    category: 'developer',
    icon: GitCompare,
    keywords: ['diff', 'compare', 'text', 'changes', 'difference'],
    component: lazy(() => import('@/pages/tools/TextDiffChecker').then((m) => ({ default: m.TextDiffChecker }))),
  },
  {
    slug: 'unix-timestamp-converter',
    name: 'Unix Timestamp Converter',
    summary: 'Convert Unix timestamps to readable dates and dates to timestamps.',
    description: 'Free Unix timestamp converter. Switch between timestamps and human-readable dates, with seconds and milliseconds support.',
    category: 'developer',
    icon: Timer,
    keywords: ['unix', 'timestamp', 'epoch', 'date', 'converter'],
    component: lazy(() => import('@/pages/tools/UnixTimestampConverter').then((m) => ({ default: m.UnixTimestampConverter }))),
  },
  {
    slug: 'color-converter',
    name: 'Color Converter',
    summary: 'Convert between HEX, RGB and HSL with a live color preview.',
    description: 'Free color converter. Switch between HEX, RGB and HSL color values with a live preview and copy buttons.',
    category: 'developer',
    icon: Palette,
    keywords: ['color', 'hex', 'rgb', 'hsl', 'converter', 'css color'],
    component: lazy(() => import('@/pages/tools/ColorConverter').then((m) => ({ default: m.ColorConverter }))),
  },
  {
    slug: 'html-entity-encoder-decoder',
    name: 'HTML Entity Encoder & Decoder',
    summary: 'Encode special HTML characters and decode HTML entities safely.',
    description: 'Free HTML entity encoder and decoder. Escape characters like <, >, & and decode entities back to text.',
    category: 'developer',
    icon: FileText,
    keywords: ['html', 'entity', 'encode', 'decode', 'escape', 'unescape'],
    component: lazy(() => import('@/pages/tools/HtmlEntityEncoder').then((m) => ({ default: m.HtmlEntityEncoder }))),
  },
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    summary: 'An AI assistant for questions, writing, brainstorming, coding, file analysis and image creation.',
    description: 'Get help with everyday questions, draft and revise content, analyze supported files, explore ideas and work through technical problems.',
    category: 'ai',
    icon: Bot,
    keywords: ["AI assistant","chatbot","write","research","coding","image generation"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'google-gemini',
    name: 'Google Gemini',
    summary: 'Google’s AI assistant for questions, writing, learning, planning and creative tasks.',
    description: 'Ask questions, summarize information, brainstorm, draft content and work with supported Google-connected experiences.',
    category: 'ai',
    icon: BrainCircuit,
    keywords: ["Google AI","assistant","chatbot","writing","learning"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'claude',
    name: 'Claude',
    summary: 'An AI assistant for long-form writing, document analysis, reasoning and coding.',
    description: 'Work through complex prompts, review long documents, improve writing and get help understanding or creating code.',
    category: 'ai',
    icon: Bot,
    keywords: ["AI assistant","writing","documents","analysis","coding"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'perplexity',
    name: 'Perplexity',
    summary: 'An AI-powered answer and research engine that provides links to supporting sources.',
    description: 'Explore a topic, ask research questions, compare viewpoints and open the cited sources to verify important claims.',
    category: 'ai',
    icon: Search,
    keywords: ["AI search","research","sources","answers"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'notebooklm',
    name: 'NotebookLM',
    summary: 'A research assistant that helps you understand and ask questions about your own sources.',
    description: 'Add supported documents or links, ask questions grounded in those sources and create study or research summaries.',
    category: 'ai',
    icon: BrainCircuit,
    keywords: ["Google","documents","study","research","summaries"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'canva',
    name: 'Canva',
    summary: 'A visual design platform with AI-assisted features for graphics, presentations and social content.',
    description: 'Create designs from templates, edit layouts, prepare presentations and explore AI features for visual content.',
    category: 'ai',
    icon: Image,
    keywords: ["design","graphics","social media","presentations","AI design"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'adobe-firefly',
    name: 'Adobe Firefly',
    summary: 'Adobe’s generative AI tools for creating and editing images and other creative assets.',
    description: 'Use text prompts and editing features to explore visual concepts, generate assets and refine creative work.',
    category: 'ai',
    icon: Sparkles,
    keywords: ["image generation","Adobe","design","creative"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'leonardo-ai',
    name: 'Leonardo AI',
    summary: 'A generative AI platform for creating images and visual concepts from prompts.',
    description: 'Describe the image you want, adjust available generation settings and refine the results for your project.',
    category: 'ai',
    icon: Image,
    keywords: ["AI art","image generator","visual design"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'capcut',
    name: 'CapCut',
    summary: 'A video editor with templates, captions and AI-assisted tools for social content.',
    description: 'Import footage, edit clips, add captions and effects, then export a video in a format suitable for your platform.',
    category: 'ai',
    icon: Video,
    keywords: ["video editing","captions","TikTok","social video"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'runway',
    name: 'Runway',
    summary: 'A creative platform with AI tools for generating and editing video.',
    description: 'Explore text-to-video or image-to-video workflows, refine generated clips and review usage limits before exporting.',
    category: 'ai',
    icon: Video,
    keywords: ["AI video","video generation","editing"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'grammarly',
    name: 'Grammarly',
    summary: 'A writing assistant that checks grammar, clarity, tone and readability.',
    description: 'Review writing suggestions, improve sentence clarity and adjust tone while keeping your intended meaning.',
    category: 'ai',
    icon: FileText,
    keywords: ["grammar","proofreading","writing","editing"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'deepl-write',
    name: 'DeepL Write',
    summary: 'A writing assistant for improving phrasing, fluency and tone.',
    description: 'Paste a sentence or passage, review alternative wording and choose revisions that preserve your meaning.',
    category: 'ai',
    icon: FileText,
    keywords: ["rewrite","writing","editing","tone"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'elevenlabs',
    name: 'ElevenLabs',
    summary: 'AI voice tools for text-to-speech, voice generation and audio workflows.',
    description: 'Enter a script, choose an available voice and settings, generate speech and review the result before publishing.',
    category: 'ai',
    icon: Mic,
    keywords: ["AI voice","text to speech","voiceover","audio"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'suno',
    name: 'Suno',
    summary: 'An AI music creation service that generates songs from written prompts.',
    description: 'Describe a musical idea, choose available style settings and generate a draft song; check licensing terms before commercial use.',
    category: 'ai',
    icon: Mic,
    keywords: ["AI music","song generator","music creation"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'github-copilot',
    name: 'GitHub Copilot',
    summary: 'An AI coding assistant that suggests code and helps developers work in supported environments.',
    description: 'Use prompts or code context to request suggestions, inspect generated code and run tests before accepting changes.',
    category: 'ai',
    icon: Code2,
    keywords: ["coding","programming","developer","code assistant"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'cursor',
    name: 'Cursor',
    summary: 'An AI-powered code editor for understanding, writing and updating software projects.',
    description: 'Open a project, ask questions about the codebase, request focused edits and inspect diffs before applying changes.',
    category: 'ai',
    icon: Code2,
    keywords: ["AI code editor","programming","developer","software"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'notion-ai',
    name: 'Notion AI',
    summary: 'AI features for summarizing, drafting and organizing work in Notion.',
    description: 'Use AI actions within supported Notion pages to summarize notes, draft content and organize information; check plan availability.',
    category: 'ai',
    icon: Briefcase,
    keywords: ["productivity","notes","workspace","summaries"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
  {
    slug: 'zapier',
    name: 'Zapier',
    summary: 'An automation platform that connects apps and can add AI to repeatable workflows.',
    description: 'Choose a trigger and actions, connect the required apps, test the workflow and enable it only after checking each step.',
    category: 'ai',
    icon: Sparkles,
    keywords: ["automation","workflow","integrations","productivity"],
    component: lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }))),
  },
];

export function findTool(slug: string): ToolDefinition | undefined {
  return TOOLS.find((tool) => tool.slug === slug);
}

export function findCategory(id: string | null): ToolCategory | undefined {
  return CATEGORIES.find((category) => category.id === id);
}

export function searchTools(query: string, categoryId?: CategoryId | null): ToolDefinition[] {
  const term = query.trim().toLowerCase();
  return TOOLS.filter((tool) => {
    if (categoryId && tool.category !== categoryId) return false;
    if (!term) return true;
    const haystack = [tool.name, tool.summary, ...tool.keywords, findCategory(tool.category)?.name ?? ''].join(' ').toLowerCase();
    return term.split(/\s+/).every((word) => haystack.includes(word));
  });
}

export function categoryName(id: CategoryId): string {
  return CATEGORIES.find((category) => category.id === id)?.name ?? '';
}
