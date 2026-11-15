import { ArrowUpRight, CheckCircle2, ExternalLink, HelpCircle, Lightbulb, ListChecks, ShieldAlert } from 'lucide-react';
import { Link, useLocation } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { TOOL_GUIDE_DETAILS } from '@/data/toolGuideDetails';

type Guide = {
  url: string;
  overview: string;
  bestFor: string;
  workflow: string[];
  strengths: string[];
  questions: { question: string; answer: string }[];
};

const GUIDES: Record<string, Guide> = {
  'chatgpt': {
    url: 'https://chatgpt.com',
    overview: 'ChatGPT is a general-purpose AI assistant. You can use it to ask questions, develop ideas, draft and revise writing, explain difficult topics, work with supported files, and get help with coding or creative projects.',
    bestFor: 'Everyday questions, learning, writing, brainstorming, file analysis and coding support.',
    workflow: ['Open ChatGPT and sign in or create an account if required.', 'Describe your goal clearly and include useful context, constraints and the format you want.', 'Review the response, ask follow-up questions and verify important facts before using the result.'],
    strengths: ['Flexible conversational interface', 'Can help with many different types of tasks', 'Supports iterative follow-up prompts'],
    questions: [
      { question: 'Can ChatGPT write and edit documents?', answer: 'Yes. It can draft, rewrite, summarize and critique many kinds of text. Review the result for accuracy, originality and the tone you need.' },
      { question: 'Can I upload files?', answer: 'File analysis is available on supported plans and interfaces. Available file types and usage limits can vary.' },
      { question: 'Should I trust every answer?', answer: 'No. AI can make mistakes or present uncertain information confidently. Check important claims against reliable primary sources.' }
    ]
  },
  'google-gemini': {
    url: 'https://gemini.google.com',
    overview: 'Google Gemini is an AI assistant for asking questions, learning, planning, writing and creative work. Its available features can connect with parts of the Google ecosystem depending on account, region and settings.',
    bestFor: 'General AI assistance, learning, brainstorming and workflows connected to supported Google services.',
    workflow: ['Open Gemini and sign in with an eligible Google account.', 'Ask a clear question or describe the task and the kind of answer you need.', 'Check the response and any cited or linked sources; review connected-app permissions before enabling integrations.'],
    strengths: ['Conversational question answering', 'Useful for drafting and brainstorming', 'Some experiences integrate with Google services'],
    questions: [
      { question: 'Do I need a Google account?', answer: 'A Google account is generally required to use the Gemini web app. Eligibility and features can vary by location and account type.' },
      { question: 'Can Gemini help with schoolwork?', answer: 'It can explain concepts, create practice questions and help organize study notes. Check answers against course materials and do your own work.' },
      { question: 'Does it connect to Google apps?', answer: 'Some integrations are available, subject to account settings, supported apps and regional availability. Review permissions before connecting services.' }
    ]
  },
  'claude': {
    url: 'https://claude.ai',
    overview: 'Claude is an AI assistant designed for conversational problem-solving, writing, analysis and coding. It can help interpret lengthy instructions and work with supported documents.',
    bestFor: 'Long-form writing, document review, structured analysis and software-development assistance.',
    workflow: ['Open Claude and sign in if prompted.', 'Provide the document, question or task with clear goals and any relevant constraints.', 'Ask for a structured explanation or revision, then verify factual statements and test any code.'],
    strengths: ['Useful for detailed written work', 'Can reason through multi-step tasks', 'Supports document-focused workflows on eligible plans'],
    questions: [
      { question: 'Can Claude summarize long documents?', answer: 'It can summarize supported documents within current context and usage limits. Check the summary against the original for omitted details.' },
      { question: 'Can Claude write code?', answer: 'Yes. It can explain, draft and revise code, but generated code should be reviewed, tested and checked for security before deployment.' },
      { question: 'Is Claude always free?', answer: 'Access and message limits depend on the current plan and may change. Check the official pricing page for current details.' }
    ]
  },
  'perplexity': {
    url: 'https://www.perplexity.ai',
    overview: 'Perplexity is an AI-powered search and research service. It generates conversational answers and can provide links to sources so you can continue reading and verify claims.',
    bestFor: 'Starting research, exploring unfamiliar subjects and finding sources to investigate further.',
    workflow: ['Enter a focused research question.', 'Read the answer and inspect the linked sources, not just the generated summary.', 'Open primary sources, compare evidence and record publication dates for time-sensitive topics.'],
    strengths: ['Research-oriented question answering', 'Source links can make follow-up reading easier', 'Useful for exploring a topic from several angles'],
    questions: [
      { question: 'Does Perplexity provide sources?', answer: 'It commonly displays source links with answers. Open those sources and confirm that they actually support the statements made.' },
      { question: 'Can it replace academic research?', answer: 'No. Treat it as a discovery aid. For academic work, use scholarly databases and cite the original publications you have read.' },
      { question: 'Can I ask follow-up questions?', answer: 'Yes. Follow-up prompts can narrow a topic, compare findings or request more detail.' }
    ]
  },
  'notebooklm': {
    url: 'https://notebooklm.google.com',
    overview: 'NotebookLM is a source-grounded research assistant. You add supported sources, then ask questions and create summaries based on the material in a notebook.',
    bestFor: 'Studying, understanding uploaded documents, organizing research and asking questions about a defined source collection.',
    workflow: ['Create a notebook and add supported documents, links or other sources.', 'Ask a specific question about the materials you supplied.', 'Check the citations or source references and compare the answer with the original text.'],
    strengths: ['Keeps work organized around selected sources', 'Useful for document question-and-answer workflows', 'Can help create study summaries from source material'],
    questions: [
      { question: 'Does NotebookLM answer from my sources?', answer: 'It is designed to ground answers in the sources added to a notebook, but you should still inspect its references and the original material.' },
      { question: 'Can it help me study?', answer: 'Yes. It can help summarize readings and generate study aids. Use the original course materials as the authority.' },
      { question: 'Can I upload any file?', answer: 'Supported source formats and limits can change. Check the current NotebookLM interface for accepted source types and size limits.' }
    ]
  },
  'canva': {
    url: 'https://www.canva.com',
    overview: 'Canva is an online visual-design platform for creating presentations, posters, documents, social-media graphics and other visual content. It includes AI-assisted design and content features.',
    bestFor: 'Social posts, presentations, simple marketing graphics and template-based visual design.',
    workflow: ['Choose a design type or template that matches your output.', 'Edit text, images, layout and brand elements; explore AI features where available.', 'Check dimensions, spelling, image rights and export settings before publishing.'],
    strengths: ['Template-based design workflow', 'Accessible editing tools for non-designers', 'Multiple output formats for digital and print projects'],
    questions: [
      { question: 'Can Canva create social-media posts?', answer: 'Yes. It offers templates and design dimensions for many social platforms. Check each platform’s current image and video specifications.' },
      { question: 'Are all Canva features free?', answer: 'No. Some assets, templates and AI features may require a paid plan or credits. Check the label and pricing shown in your account.' },
      { question: 'Can I use designs commercially?', answer: 'Usage depends on the license for each asset and the applicable Canva terms. Review licensing before using a design in commercial work.' }
    ]
  },
  'adobe-firefly': {
    url: 'https://firefly.adobe.com',
    overview: 'Adobe Firefly provides generative AI features for creating and editing visual content, including image generation and creative workflows integrated with Adobe products.',
    bestFor: 'Generating visual concepts, editing creative assets and exploring AI-assisted design workflows.',
    workflow: ['Open Firefly and choose an available generative feature.', 'Write a descriptive prompt and adjust the available settings.', 'Review variations, refine the prompt and check the current usage and licensing terms before publishing.'],
    strengths: ['Prompt-based creative generation', 'Editing workflows for visual assets', 'Integration with parts of the Adobe creative ecosystem'],
    questions: [
      { question: 'Can Firefly generate images from text?', answer: 'Yes, supported features can generate images from text prompts. Feature availability and output limits depend on the current service and plan.' },
      { question: 'Can I use generated content commercially?', answer: 'Review Adobe’s current Firefly terms and the terms for the specific feature and plan. Do not assume every output or workflow has identical rights.' },
      { question: 'Are there free credits?', answer: 'Adobe may offer limited access or generative credits, but amounts and eligibility can change. Check your account and official pricing information.' }
    ]
  },
  'leonardo-ai': {
    url: 'https://leonardo.ai',
    overview: 'Leonardo AI is a generative visual platform for creating images and design concepts from prompts, with controls for refining the visual style and output.',
    bestFor: 'AI artwork, concept images, character ideas and visual experimentation.',
    workflow: ['Open Leonardo AI and select an image-generation workflow.', 'Describe the subject, style, composition and important details in your prompt.', 'Generate options, refine the prompt and review usage rights before using an image commercially.'],
    strengths: ['Prompt-driven image creation', 'Tools for exploring visual styles', 'Useful for rapid concept development'],
    questions: [
      { question: 'Do I need drawing skills?', answer: 'No. You can describe an image in text, although clear prompts and iterative adjustments usually improve results.' },
      { question: 'Can I use generated images in products?', answer: 'Check the current terms, plan restrictions and rights for the assets or models used. Commercial permissions can vary.' },
      { question: 'Are generations unlimited?', answer: 'No. Generation limits, credits and paid options depend on the current plan.' }
    ]
  },
  'capcut': {
    url: 'https://www.capcut.com',
    overview: 'CapCut is a video-editing platform for assembling clips, adding captions, transitions, effects and audio, with AI-assisted features for content creation.',
    bestFor: 'Short-form social videos, captions, basic editing and creator workflows.',
    workflow: ['Start a project and import your video clips or media.', 'Trim and arrange clips, then add captions, audio and effects as needed.', 'Preview the complete video, check rights for music and media, and export using the right dimensions.'],
    strengths: ['Accessible editing timeline', 'Templates and caption tools', 'Features designed for social video formats'],
    questions: [
      { question: 'Can CapCut add captions?', answer: 'It offers captioning features in supported versions. Review the transcript carefully because automatic speech recognition can make mistakes.' },
      { question: 'Can I edit videos for TikTok and Instagram?', answer: 'Yes. You can create vertical videos and export them for social platforms. Check each platform’s current format and upload requirements.' },
      { question: 'Are all effects free?', answer: 'Some features, effects or assets may be paid or limited by region and version. Check the labels in the app.' }
    ]
  },
  'runway': {
    url: 'https://runwayml.com',
    overview: 'Runway is a creative AI platform with tools for generating and editing video and other visual media. Specific models and capabilities change over time.',
    bestFor: 'AI-assisted video experiments, visual effects and short creative clips.',
    workflow: ['Create an account and open an available video tool.', 'Enter a prompt or provide supported source media and choose settings.', 'Generate a clip, review artifacts and consistency, then refine or edit before using it.'],
    strengths: ['AI-assisted video workflows', 'Creative generation and editing tools', 'Useful for rapid visual prototyping'],
    questions: [
      { question: 'Can Runway generate video from text?', answer: 'Runway has offered text-to-video features. Available models, inputs and limits depend on the current product version and plan.' },
      { question: 'Can it replace a full video editor?', answer: 'It can assist with generation and editing, but a conventional editor may still be needed for precise timing, sound, captions and final assembly.' },
      { question: 'Does it have free access?', answer: 'Access and credits can change. Check the official plan page for current free-tier limits.' }
    ]
  },
  'grammarly': {
    url: 'https://www.grammarly.com',
    overview: 'Grammarly is a writing assistant that offers feedback on grammar, spelling, clarity, tone and style, with AI features for drafting and rewriting.',
    bestFor: 'Proofreading emails, reports, essays and everyday professional writing.',
    workflow: ['Paste or write your text in a supported Grammarly editor.', 'Review grammar, spelling, clarity and tone suggestions.', 'Accept only changes that preserve your meaning and check names, facts and specialist terminology.'],
    strengths: ['Grammar and spelling feedback', 'Clarity and tone suggestions', 'Works across supported writing environments'],
    questions: [
      { question: 'Does Grammarly correct grammar automatically?', answer: 'It identifies possible issues and suggests edits. Review each suggestion because context-specific wording may be changed incorrectly.' },
      { question: 'Can it rewrite paragraphs?', answer: 'AI writing features can offer rewrites and alternative phrasing, subject to current plan limits.' },
      { question: 'Is Grammarly free?', answer: 'A free tier is available, while some advanced features require a paid plan. Check the current feature comparison.' }
    ]
  },
  'deepl-write': {
    url: 'https://www.deepl.com/write',
    overview: 'DeepL Write is a writing assistant that suggests improvements to phrasing, grammar, fluency and tone while helping you express an idea more clearly.',
    bestFor: 'Rewriting sentences, polishing paragraphs and improving the flow of written communication.',
    workflow: ['Paste or type the text you want to improve.', 'Review suggested alternatives and any tone or style options.', 'Choose revisions that preserve your intended meaning and check technical or sensitive wording.'],
    strengths: ['Alternative phrasing suggestions', 'Useful for sentence-level editing', 'Helps improve fluency and tone'],
    questions: [
      { question: 'Does DeepL Write translate text?', answer: 'DeepL Write focuses on improving writing. For translation, use the separate DeepL translator service.' },
      { question: 'Can it change the tone?', answer: 'Available features may suggest different styles or tones. Review the result to make sure it still sounds appropriate for your audience.' },
      { question: 'Is it free?', answer: 'Free access and usage limits may be available, with additional features depending on the plan and region.' }
    ]
  },
  'elevenlabs': {
    url: 'https://elevenlabs.io',
    overview: 'ElevenLabs provides AI audio tools, including text-to-speech and voice-generation workflows. It can turn written scripts into spoken audio using available voices and settings.',
    bestFor: 'Narration, voiceovers, accessibility audio and audio prototyping.',
    workflow: ['Choose a text-to-speech or other supported audio workflow.', 'Enter a script and select a permitted voice and settings.', 'Generate and listen to the audio, correct pronunciation and confirm you have the rights to use the voice and script.'],
    strengths: ['Text-to-speech workflows', 'Voice and audio generation options', 'Useful for narration drafts'],
    questions: [
      { question: 'Can ElevenLabs read a script aloud?', answer: 'Yes. Its text-to-speech features convert supported text into generated speech.' },
      { question: 'Can I clone a real person’s voice?', answer: 'Voice cloning is subject to identity, consent and platform requirements. Only clone or use a voice when you have the required authorization.' },
      { question: 'Can I publish generated audio commercially?', answer: 'Check the current plan, licensing terms and any voice-specific permissions before commercial publication.' }
    ]
  },
  'suno': {
    url: 'https://suno.com',
    overview: 'Suno is an AI music-generation service that creates song drafts from text prompts and musical descriptions.',
    bestFor: 'Exploring song ideas, creating demos and experimenting with AI-generated music.',
    workflow: ['Describe the musical idea, mood and subject you want.', 'Choose the available generation settings and create a draft.', 'Listen critically, revise the prompt if needed and check the current usage and copyright terms before sharing or monetizing.'],
    strengths: ['Prompt-based song generation', 'Fast musical idea exploration', 'Useful for creating draft concepts'],
    questions: [
      { question: 'Can Suno create a complete song?', answer: 'It can generate song-like audio from prompts. Results vary and may need editing or additional production.' },
      { question: 'Can I monetize songs made with Suno?', answer: 'Rights depend on the plan and terms that applied when the song was created. Read the current official terms before monetizing.' },
      { question: 'Can I request a specific artist’s style?', answer: 'Avoid prompts that imitate a living artist or misrepresent a person. Describe musical characteristics in your own words instead.' }
    ]
  },
  'github-copilot': {
    url: 'https://github.com/features/copilot',
    overview: 'GitHub Copilot is an AI coding assistant that can suggest code, explain snippets and support development workflows in supported editors and GitHub experiences.',
    bestFor: 'Code completion, explaining unfamiliar code and accelerating routine development tasks.',
    workflow: ['Install or enable Copilot in a supported editor or GitHub environment.', 'Review the suggested code in the context of your project and requirements.', 'Run tests, inspect dependencies and check security and licensing before merging changes.'],
    strengths: ['Context-aware code suggestions', 'Can explain and draft code', 'Integrates with supported developer tools'],
    questions: [
      { question: 'Does Copilot write code for me?', answer: 'It can suggest code and generate drafts, but developers remain responsible for correctness, security, licensing and testing.' },
      { question: 'Does it work in every editor?', answer: 'It supports selected editors and environments. Check the official documentation for the current compatibility list.' },
      { question: 'Can I use it for private projects?', answer: 'Availability and data controls depend on the plan and organization settings. Review the current privacy and policy documentation.' }
    ]
  },
  'cursor': {
    url: 'https://cursor.com',
    overview: 'Cursor is an AI-powered code editor designed to help developers understand codebases, generate changes and work through software tasks with AI assistance.',
    bestFor: 'Developers who want AI assistance while navigating and editing an existing code project.',
    workflow: ['Install Cursor and open a project folder or repository.', 'Ask a focused question or request a specific code change.', 'Inspect the proposed diff, run tests and review security-sensitive changes before accepting them.'],
    strengths: ['AI assistance within a code editor', 'Can work with project context', 'Supports iterative code changes'],
    questions: [
      { question: 'Can Cursor edit an entire project?', answer: 'It can propose changes across files depending on the feature and permissions. Review every changed file and test the result.' },
      { question: 'Do I need programming experience?', answer: 'Basic programming knowledge is strongly recommended so you can judge suggestions, debug problems and understand project changes.' },
      { question: 'Is Cursor free?', answer: 'A limited free tier and paid plans may be offered. Check the official pricing page for current limits.' }
    ]
  },
  'notion-ai': {
    url: 'https://www.notion.com/product/ai',
    overview: 'Notion AI adds AI-assisted writing, summarization and information-management features to the Notion workspace.',
    bestFor: 'Summarizing notes, drafting workspace content and organizing project information.',
    workflow: ['Open a Notion workspace and a page with the information you want to work on.', 'Use an available AI action to summarize, draft, rewrite or extract key points.', 'Check the result against the original page and confirm your workspace plan includes the feature.'],
    strengths: ['Works within a Notion workspace', 'Can summarize and rewrite content', 'Useful for organizing notes and project material'],
    questions: [
      { question: 'Does Notion AI work outside Notion?', answer: 'Its core experience is integrated into Notion. Availability of connected search and other features depends on current integrations and plan.' },
      { question: 'Can it summarize meeting notes?', answer: 'It can help summarize notes and extract action items. Verify names, decisions and deadlines against the original notes.' },
      { question: 'Is Notion AI included for free?', answer: 'AI access and usage can depend on the workspace plan and current offer. Check the plan details shown by Notion.' }
    ]
  },
  'zapier': {
    url: 'https://zapier.com',
    overview: 'Zapier connects supported apps so information and actions can move between services automatically. Its automation platform also includes AI-assisted workflow features.',
    bestFor: 'Reducing repetitive tasks, moving information between apps and building no-code automations.',
    workflow: ['Choose the app event that should trigger the automation.', 'Add the actions and connect the required accounts with the minimum permissions needed.', 'Test with sample data, inspect each step and enable the workflow after confirming the result.'],
    strengths: ['Connects many supported apps', 'No-code workflow builder', 'Useful for repeatable multi-step tasks'],
    questions: [
      { question: 'Do I need to know how to code?', answer: 'Most standard workflows can be built without code, although advanced integrations may require technical setup.' },
      { question: 'Can Zapier automate AI tasks?', answer: 'It can connect supported AI services and other apps in workflows. Available integrations and usage depend on your plan.' },
      { question: 'Will automations run without supervision?', answer: 'They can run automatically after activation, so test carefully, monitor failures and use safeguards for actions that affect customers, money or important records.' }
    ]
  }
};

export function AIToolGuide() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);
  const slug = segments[segments.length - 1] ?? '';
  const guide = GUIDES[slug];
  const name = slug === 'chatgpt' ? 'ChatGPT' : slug === 'google-gemini' ? 'Google Gemini' : slug === 'adobe-firefly' ? 'Adobe Firefly' : slug === 'github-copilot' ? 'GitHub Copilot' : slug === 'deepl-write' ? 'DeepL Write' : slug === 'notion-ai' ? 'Notion AI' : slug === 'leonardo-ai' ? 'Leonardo AI' : slug === 'elevenlabs' ? 'ElevenLabs' : slug.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');

  useDocumentMeta({
    title: guide ? `${name} AI Tool Guide: Uses and How to Get Started` : 'AI Tool Guide',
    description: guide?.overview ?? 'Explore HABARI AI tool guides to learn what each service does, how to get started and what to check before using it.',
  });

  if (!guide) {
    return <div className="space-y-3"><h2 className="text-xl font-bold text-slate-900">AI tool guide</h2><p className="text-slate-600">This guide could not be found. Return to Tool Finder and choose an AI tool from the list.</p></div>;
  }

  return (
    <div className="space-y-10">
      <section>
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-violet-700"><Lightbulb className="h-4 w-4" /> About this AI tool</div>
        <p className="mt-3 text-base leading-7 text-slate-700">{guide.overview}</p>
        <div className="mt-5 rounded-2xl bg-violet-50 p-5">
          <h2 className="font-bold text-slate-900">What is {name} best for?</h2>
          <p className="mt-2 leading-7 text-slate-700">{guide.bestFor}</p>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2"><ListChecks className="h-5 w-5 text-violet-700" /><h2 className="text-xl font-bold text-slate-900">How to use {name}</h2></div>
        <ol className="mt-4 space-y-3">
          {guide.workflow.map((step, index) => <li key={step} className="flex gap-3 rounded-xl border border-slate-200 p-4"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-800">{index + 1}</span><span className="leading-7 text-slate-700">{step}</span></li>)}
        </ol>
      </section>

      <section>
        <h2 className="text-xl font-bold text-slate-900">Key features and uses</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {guide.strengths.map((strength) => <li key={strength} className="flex items-start gap-2 rounded-xl bg-slate-50 p-4 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />{strength}</li>)}
        </ul>
      </section>

      {TOOL_GUIDE_DETAILS[slug]?.example && (
        <section className="rounded-2xl border border-violet-200 bg-violet-50 p-5">
          <div className="flex items-center gap-2"><Lightbulb className="h-5 w-5 text-violet-700" /><h2 className="text-xl font-bold text-slate-900">Practical example: using {name}</h2></div>
          <p className="mt-3 leading-7 text-slate-700">{TOOL_GUIDE_DETAILS[slug].example}</p>
        </section>
      )}

      <section>
        <div className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-violet-700" /><h2 className="text-xl font-bold text-slate-900">Questions and answers about {name}</h2></div>
        <div className="mt-4 space-y-3">
          {guide.questions.map((item) => <details key={item.question} className="group rounded-xl border border-slate-200 p-4"><summary className="cursor-pointer font-semibold text-slate-900 marker:text-violet-600">{item.question}</summary><p className="mt-3 leading-7 text-slate-600">{item.answer}</p></details>)}
          <details className="rounded-xl border border-slate-200 p-4"><summary className="cursor-pointer font-semibold text-slate-900">Is this AI tool free?</summary><p className="mt-3 leading-7 text-slate-600">Plans, free usage limits, credits and feature availability can change. Check the provider’s official website for current pricing before signing up or paying.</p></details>
          <details className="rounded-xl border border-slate-200 p-4"><summary className="cursor-pointer font-semibold text-slate-900">Is it safe to enter private information?</summary><p className="mt-3 leading-7 text-slate-600">Do not submit passwords, payment details, confidential business information or sensitive personal data unless you have reviewed the provider’s privacy terms and are authorized to share it.</p></details>
        </div>
      </section>

      <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-start gap-3"><ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" /><div><h2 className="font-bold text-amber-950">Check AI-generated results</h2><p className="mt-1 text-sm leading-6 text-amber-900">AI outputs can be incomplete or incorrect. Verify important facts, review generated media and code, and check the provider’s terms before publishing or relying on results.</p></div></div>
      </aside>

      <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="font-bold text-slate-900">Ready to try {name}?</h2><p className="mt-1 text-sm text-slate-600">Open the provider’s official website in a new tab.</p></div>
        <a href={guide.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-bold text-white transition hover:bg-violet-700">Visit {name} <ExternalLink className="h-4 w-4" /><ArrowUpRight className="h-4 w-4" /></a>
      </div>

      <nav aria-label="More HABARI tools" className="flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-sm font-semibold text-violet-700">
        <Link to="/ai-tools" className="hover:underline">Browse all AI tools</Link>
        <Link to="/tool-finder" className="hover:underline">Find the right tool</Link>
        <Link to="/tools" className="hover:underline">Explore all online tools</Link>
      </nav>
    </div>
  );
}
