import { ArrowUpRight, CheckCircle2, ExternalLink, HelpCircle, Lightbulb, ListChecks, ShieldAlert } from 'lucide-react';
import { Link, useLocation } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

type Guide = {
  name?: string;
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
  },
  'microsoft-copilot': {
    name: 'Microsoft Copilot',
    url: 'https://copilot.microsoft.com',
    overview: 'Microsoft Copilot is an AI assistant for answering questions, creating content and working across Microsoft services. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'General assistance and Microsoft workflows.',
    workflow: ['Open the service and describe your goal with enough context to make the request specific.', 'Review the response, ask a focused follow-up and check important claims against reliable sources.', 'Save the useful result and verify accuracy, privacy implications and any usage restrictions before relying on it.'],
    strengths: ['Conversational interface for varied tasks', 'Can support iterative questions and follow-up', 'Useful for exploring ideas and first drafts'],
    questions: [
      { question: 'Is it suitable for beginners?', answer: 'The interface may be approachable, but start with a small task and review the output before using it for important work.' },
      { question: 'Can I use it for professional work?', answer: 'Check output quality, privacy, licensing and your organization\'s rules before using it in a professional workflow.' },
      { question: 'Is it free?', answer: 'Plans and limits can change. Check the official provider website for current access, pricing and feature details.' }
    ]
  },
  'meta-ai': {
    name: 'Meta AI',
    url: 'https://www.meta.ai',
    overview: 'Meta AI is a conversational AI assistant for questions, brainstorming and everyday creative tasks. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Everyday questions and ideas.',
    workflow: ['Open the service and describe your goal with enough context to make the request specific.', 'Review the response, ask a focused follow-up and check important claims against reliable sources.', 'Save the useful result and verify accuracy, privacy implications and any usage restrictions before relying on it.'],
    strengths: ['Conversational interface for varied tasks', 'Can support iterative questions and follow-up', 'Useful for exploring ideas and first drafts'],
    questions: [
      { question: 'Is it suitable for beginners?', answer: 'The interface may be approachable, but start with a small task and review the output before using it for important work.' },
      { question: 'Can I use it for professional work?', answer: 'Check output quality, privacy, licensing and your organization\'s rules before using it in a professional workflow.' },
      { question: 'Is it free?', answer: 'Plans and limits can change. Check the official provider website for current access, pricing and feature details.' }
    ]
  },
  'grok': {
    name: 'Grok',
    url: 'https://grok.com',
    overview: 'Grok is a conversational AI assistant with search and information features. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'General assistance and current-topic exploration.',
    workflow: ['Open the service and describe your goal with enough context to make the request specific.', 'Review the response, ask a focused follow-up and check important claims against reliable sources.', 'Save the useful result and verify accuracy, privacy implications and any usage restrictions before relying on it.'],
    strengths: ['Conversational interface for varied tasks', 'Can support iterative questions and follow-up', 'Useful for exploring ideas and first drafts'],
    questions: [
      { question: 'Is it suitable for beginners?', answer: 'The interface may be approachable, but start with a small task and review the output before using it for important work.' },
      { question: 'Can I use it for professional work?', answer: 'Check output quality, privacy, licensing and your organization\'s rules before using it in a professional workflow.' },
      { question: 'Is it free?', answer: 'Plans and limits can change. Check the official provider website for current access, pricing and feature details.' }
    ]
  },
  'mistral-le-chat': {
    name: 'Mistral Le Chat',
    url: 'https://chat.mistral.ai',
    overview: 'Mistral Le Chat is an AI assistant for research, writing, coding and document-based tasks. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'General assistance and analysis.',
    workflow: ['Open the service and describe your goal with enough context to make the request specific.', 'Review the response, ask a focused follow-up and check important claims against reliable sources.', 'Save the useful result and verify accuracy, privacy implications and any usage restrictions before relying on it.'],
    strengths: ['Conversational interface for varied tasks', 'Can support iterative questions and follow-up', 'Useful for exploring ideas and first drafts'],
    questions: [
      { question: 'Is it suitable for beginners?', answer: 'The interface may be approachable, but start with a small task and review the output before using it for important work.' },
      { question: 'Can I use it for professional work?', answer: 'Check output quality, privacy, licensing and your organization\'s rules before using it in a professional workflow.' },
      { question: 'Is it free?', answer: 'Plans and limits can change. Check the official provider website for current access, pricing and feature details.' }
    ]
  },
  'deepseek': {
    name: 'DeepSeek',
    url: 'https://chat.deepseek.com',
    overview: 'DeepSeek is an AI assistant offering conversational, reasoning and coding capabilities. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Reasoning and coding tasks.',
    workflow: ['Open the service and describe your goal with enough context to make the request specific.', 'Review the response, ask a focused follow-up and check important claims against reliable sources.', 'Save the useful result and verify accuracy, privacy implications and any usage restrictions before relying on it.'],
    strengths: ['Conversational interface for varied tasks', 'Can support iterative questions and follow-up', 'Useful for exploring ideas and first drafts'],
    questions: [
      { question: 'Is it suitable for beginners?', answer: 'The interface may be approachable, but start with a small task and review the output before using it for important work.' },
      { question: 'Can I use it for professional work?', answer: 'Check output quality, privacy, licensing and your organization\'s rules before using it in a professional workflow.' },
      { question: 'Is it free?', answer: 'Plans and limits can change. Check the official provider website for current access, pricing and feature details.' }
    ]
  },
  'poe': {
    name: 'Poe',
    url: 'https://poe.com',
    overview: 'Poe is a platform for exploring and chatting with AI assistants and bots from different providers. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Trying different AI assistants.',
    workflow: ['Open the service and describe your goal with enough context to make the request specific.', 'Review the response, ask a focused follow-up and check important claims against reliable sources.', 'Save the useful result and verify accuracy, privacy implications and any usage restrictions before relying on it.'],
    strengths: ['Conversational interface for varied tasks', 'Can support iterative questions and follow-up', 'Useful for exploring ideas and first drafts'],
    questions: [
      { question: 'Is it suitable for beginners?', answer: 'The interface may be approachable, but start with a small task and review the output before using it for important work.' },
      { question: 'Can I use it for professional work?', answer: 'Check output quality, privacy, licensing and your organization\'s rules before using it in a professional workflow.' },
      { question: 'Is it free?', answer: 'Plans and limits can change. Check the official provider website for current access, pricing and feature details.' }
    ]
  },
  'elicit': {
    name: 'Elicit',
    url: 'https://elicit.com',
    overview: 'Elicit is a research assistant designed to help find and synthesize academic papers. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Literature reviews and academic research.',
    workflow: ['Open the service and enter a focused topic, paper or research question. Narrow the scope and specify the type of evidence you need.', 'Review the results and inspect the original papers, references, methods and publication dates rather than relying on summaries alone.', 'Record the sources you actually read, verify claims against primary material and follow your institution\'s citation rules.'],
    strengths: ['Helps discover relevant publications or evidence', 'Supports a more structured research workflow', 'Useful as a starting point for source exploration'],
    questions: [
      { question: 'Does it replace reading the original research?', answer: 'No. Treat generated summaries as a discovery aid. Read the original papers, check methods and limitations, and cite the publications you personally reviewed.' },
      { question: 'Can I use it for academic work?', answer: 'It can help locate and organize research, but follow your institution\'s rules for AI assistance and verify every source and claim.' },
      { question: 'Are all results peer reviewed?', answer: 'Not necessarily. Check each publication type, venue, date and research method before treating a result as established evidence.' }
    ]
  },
  'consensus': {
    name: 'Consensus',
    url: 'https://consensus.app',
    overview: 'Consensus is a research search engine that helps explore findings from scientific papers. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Evidence discovery from research papers.',
    workflow: ['Open the service and enter a focused topic, paper or research question. Narrow the scope and specify the type of evidence you need.', 'Review the results and inspect the original papers, references, methods and publication dates rather than relying on summaries alone.', 'Record the sources you actually read, verify claims against primary material and follow your institution\'s citation rules.'],
    strengths: ['Helps discover relevant publications or evidence', 'Supports a more structured research workflow', 'Useful as a starting point for source exploration'],
    questions: [
      { question: 'Does it replace reading the original research?', answer: 'No. Treat generated summaries as a discovery aid. Read the original papers, check methods and limitations, and cite the publications you personally reviewed.' },
      { question: 'Can I use it for academic work?', answer: 'It can help locate and organize research, but follow your institution\'s rules for AI assistance and verify every source and claim.' },
      { question: 'Are all results peer reviewed?', answer: 'Not necessarily. Check each publication type, venue, date and research method before treating a result as established evidence.' }
    ]
  },
  'scite': {
    name: 'Scite',
    url: 'https://scite.ai',
    overview: 'Scite is a research platform that helps inspect how scholarly publications are cited. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Checking research context and citations.',
    workflow: ['Open the service and enter a focused topic, paper or research question. Narrow the scope and specify the type of evidence you need.', 'Review the results and inspect the original papers, references, methods and publication dates rather than relying on summaries alone.', 'Record the sources you actually read, verify claims against primary material and follow your institution\'s citation rules.'],
    strengths: ['Helps discover relevant publications or evidence', 'Supports a more structured research workflow', 'Useful as a starting point for source exploration'],
    questions: [
      { question: 'Does it replace reading the original research?', answer: 'No. Treat generated summaries as a discovery aid. Read the original papers, check methods and limitations, and cite the publications you personally reviewed.' },
      { question: 'Can I use it for academic work?', answer: 'It can help locate and organize research, but follow your institution\'s rules for AI assistance and verify every source and claim.' },
      { question: 'Are all results peer reviewed?', answer: 'Not necessarily. Check each publication type, venue, date and research method before treating a result as established evidence.' }
    ]
  },
  'researchrabbit': {
    name: 'ResearchRabbit',
    url: 'https://www.researchrabbit.ai',
    overview: 'ResearchRabbit is a research discovery tool for exploring connected academic papers and authors. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Finding related academic literature.',
    workflow: ['Open the service and enter a focused topic, paper or research question. Narrow the scope and specify the type of evidence you need.', 'Review the results and inspect the original papers, references, methods and publication dates rather than relying on summaries alone.', 'Record the sources you actually read, verify claims against primary material and follow your institution\'s citation rules.'],
    strengths: ['Helps discover relevant publications or evidence', 'Supports a more structured research workflow', 'Useful as a starting point for source exploration'],
    questions: [
      { question: 'Does it replace reading the original research?', answer: 'No. Treat generated summaries as a discovery aid. Read the original papers, check methods and limitations, and cite the publications you personally reviewed.' },
      { question: 'Can I use it for academic work?', answer: 'It can help locate and organize research, but follow your institution\'s rules for AI assistance and verify every source and claim.' },
      { question: 'Are all results peer reviewed?', answer: 'Not necessarily. Check each publication type, venue, date and research method before treating a result as established evidence.' }
    ]
  },
  'semantic-scholar': {
    name: 'Semantic Scholar',
    url: 'https://www.semanticscholar.org',
    overview: 'Semantic Scholar is an academic search platform with AI-supported discovery features. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Searching scholarly literature.',
    workflow: ['Open the service and enter a focused topic, paper or research question. Narrow the scope and specify the type of evidence you need.', 'Review the results and inspect the original papers, references, methods and publication dates rather than relying on summaries alone.', 'Record the sources you actually read, verify claims against primary material and follow your institution\'s citation rules.'],
    strengths: ['Helps discover relevant publications or evidence', 'Supports a more structured research workflow', 'Useful as a starting point for source exploration'],
    questions: [
      { question: 'Does it replace reading the original research?', answer: 'No. Treat generated summaries as a discovery aid. Read the original papers, check methods and limitations, and cite the publications you personally reviewed.' },
      { question: 'Can I use it for academic work?', answer: 'It can help locate and organize research, but follow your institution\'s rules for AI assistance and verify every source and claim.' },
      { question: 'Are all results peer reviewed?', answer: 'Not necessarily. Check each publication type, venue, date and research method before treating a result as established evidence.' }
    ]
  },
  'ideogram': {
    name: 'Ideogram',
    url: 'https://ideogram.ai',
    overview: 'Ideogram is an image-generation platform known for creating visuals that can include readable text. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Posters, graphics and text-led images.',
    workflow: ['Open the image or design workflow and describe the subject, intended audience, style and composition you want.', 'Generate or edit a first version, then refine the prompt and settings to correct layout, detail, typography and consistency.', 'Export in the required format and check the provider\'s current asset, trademark and commercial-use terms.'],
    strengths: ['Prompt-led visual creation or editing', 'Useful for exploring different visual directions', 'Can speed up early concept development'],
    questions: [
      { question: 'Can I use generated images commercially?', answer: 'That depends on the provider\'s current terms, your plan, the model and any source assets. Check the license before commercial use.' },
      { question: 'Will the result match my prompt exactly?', answer: 'Not always. Review outputs carefully and refine the prompt, composition and settings to address errors or unwanted details.' },
      { question: 'Are all features free?', answer: 'Access, credits, export options and advanced features can change. Check the provider\'s official plan information before relying on a feature.' }
    ]
  },
  'midjourney': {
    name: 'Midjourney',
    url: 'https://www.midjourney.com',
    overview: 'Midjourney is an AI image-generation service for creating stylized visual concepts from prompts. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Art direction and image generation.',
    workflow: ['Open the image or design workflow and describe the subject, intended audience, style and composition you want.', 'Generate or edit a first version, then refine the prompt and settings to correct layout, detail, typography and consistency.', 'Export in the required format and check the provider\'s current asset, trademark and commercial-use terms.'],
    strengths: ['Prompt-led visual creation or editing', 'Useful for exploring different visual directions', 'Can speed up early concept development'],
    questions: [
      { question: 'Can I use generated images commercially?', answer: 'That depends on the provider\'s current terms, your plan, the model and any source assets. Check the license before commercial use.' },
      { question: 'Will the result match my prompt exactly?', answer: 'Not always. Review outputs carefully and refine the prompt, composition and settings to address errors or unwanted details.' },
      { question: 'Are all features free?', answer: 'Access, credits, export options and advanced features can change. Check the provider\'s official plan information before relying on a feature.' }
    ]
  },
  'recraft': {
    name: 'Recraft',
    url: 'https://www.recraft.ai',
    overview: 'Recraft is a visual-generation platform for creating illustrations, icons and design assets. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Brand graphics and vector-style assets.',
    workflow: ['Open the image or design workflow and describe the subject, intended audience, style and composition you want.', 'Generate or edit a first version, then refine the prompt and settings to correct layout, detail, typography and consistency.', 'Export in the required format and check the provider\'s current asset, trademark and commercial-use terms.'],
    strengths: ['Prompt-led visual creation or editing', 'Useful for exploring different visual directions', 'Can speed up early concept development'],
    questions: [
      { question: 'Can I use generated images commercially?', answer: 'That depends on the provider\'s current terms, your plan, the model and any source assets. Check the license before commercial use.' },
      { question: 'Will the result match my prompt exactly?', answer: 'Not always. Review outputs carefully and refine the prompt, composition and settings to address errors or unwanted details.' },
      { question: 'Are all features free?', answer: 'Access, credits, export options and advanced features can change. Check the provider\'s official plan information before relying on a feature.' }
    ]
  },
  'krea': {
    name: 'Krea',
    url: 'https://www.krea.ai',
    overview: 'Krea is a creative platform for generating, editing and enhancing visual content with AI. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Visual exploration and image enhancement.',
    workflow: ['Open the image or design workflow and describe the subject, intended audience, style and composition you want.', 'Generate or edit a first version, then refine the prompt and settings to correct layout, detail, typography and consistency.', 'Export in the required format and check the provider\'s current asset, trademark and commercial-use terms.'],
    strengths: ['Prompt-led visual creation or editing', 'Useful for exploring different visual directions', 'Can speed up early concept development'],
    questions: [
      { question: 'Can I use generated images commercially?', answer: 'That depends on the provider\'s current terms, your plan, the model and any source assets. Check the license before commercial use.' },
      { question: 'Will the result match my prompt exactly?', answer: 'Not always. Review outputs carefully and refine the prompt, composition and settings to address errors or unwanted details.' },
      { question: 'Are all features free?', answer: 'Access, credits, export options and advanced features can change. Check the provider\'s official plan information before relying on a feature.' }
    ]
  },
  'playground': {
    name: 'Playground',
    url: 'https://playground.com',
    overview: 'Playground is an AI-assisted creative platform for generating and editing images and designs. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Image creation and design experiments.',
    workflow: ['Open the image or design workflow and describe the subject, intended audience, style and composition you want.', 'Generate or edit a first version, then refine the prompt and settings to correct layout, detail, typography and consistency.', 'Export in the required format and check the provider\'s current asset, trademark and commercial-use terms.'],
    strengths: ['Prompt-led visual creation or editing', 'Useful for exploring different visual directions', 'Can speed up early concept development'],
    questions: [
      { question: 'Can I use generated images commercially?', answer: 'That depends on the provider\'s current terms, your plan, the model and any source assets. Check the license before commercial use.' },
      { question: 'Will the result match my prompt exactly?', answer: 'Not always. Review outputs carefully and refine the prompt, composition and settings to address errors or unwanted details.' },
      { question: 'Are all features free?', answer: 'Access, credits, export options and advanced features can change. Check the provider\'s official plan information before relying on a feature.' }
    ]
  },
  'pika': {
    name: 'Pika',
    url: 'https://pika.art',
    overview: 'Pika is an AI video creation platform for turning prompts and images into short clips. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Short-form generative video.',
    workflow: ['Choose the relevant video workflow, then prepare a clear prompt, script or supported source media.', 'Create a short draft and review motion, timing, scene consistency, captions and audio before making further edits.', 'Export a test version, check quality on the target platform and confirm rights for footage, music, voices and generated assets.'],
    strengths: ['Supports video-focused creative workflows', 'Useful for producing or refining draft content', 'Can shorten parts of the editing process'],
    questions: [
      { question: 'Can it create a complete finished video?', answer: 'It may generate or edit parts of a video, but you may still need an editor for precise timing, sound, captions and final quality control.' },
      { question: 'Can I publish generated videos commercially?', answer: 'Check current plan terms and rights for generated media, music, footage, avatars and voices before publishing.' },
      { question: 'Are exports unlimited?', answer: 'Generation credits, resolution, duration and export options may depend on the current plan and can change.' }
    ]
  },
  'luma-dream-machine': {
    name: 'Luma Dream Machine',
    url: 'https://lumalabs.ai/dream-machine',
    overview: 'Luma Dream Machine is a generative video tool for creating and developing visual scenes from prompts and images. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Generative video and scene concepts.',
    workflow: ['Choose the relevant video workflow, then prepare a clear prompt, script or supported source media.', 'Create a short draft and review motion, timing, scene consistency, captions and audio before making further edits.', 'Export a test version, check quality on the target platform and confirm rights for footage, music, voices and generated assets.'],
    strengths: ['Supports video-focused creative workflows', 'Useful for producing or refining draft content', 'Can shorten parts of the editing process'],
    questions: [
      { question: 'Can it create a complete finished video?', answer: 'It may generate or edit parts of a video, but you may still need an editor for precise timing, sound, captions and final quality control.' },
      { question: 'Can I publish generated videos commercially?', answer: 'Check current plan terms and rights for generated media, music, footage, avatars and voices before publishing.' },
      { question: 'Are exports unlimited?', answer: 'Generation credits, resolution, duration and export options may depend on the current plan and can change.' }
    ]
  },
  'kling-ai': {
    name: 'Kling AI',
    url: 'https://klingai.com',
    overview: 'Kling AI is an AI creative platform with tools for generating video and images. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'AI-generated video and visuals.',
    workflow: ['Choose the relevant video workflow, then prepare a clear prompt, script or supported source media.', 'Create a short draft and review motion, timing, scene consistency, captions and audio before making further edits.', 'Export a test version, check quality on the target platform and confirm rights for footage, music, voices and generated assets.'],
    strengths: ['Supports video-focused creative workflows', 'Useful for producing or refining draft content', 'Can shorten parts of the editing process'],
    questions: [
      { question: 'Can it create a complete finished video?', answer: 'It may generate or edit parts of a video, but you may still need an editor for precise timing, sound, captions and final quality control.' },
      { question: 'Can I publish generated videos commercially?', answer: 'Check current plan terms and rights for generated media, music, footage, avatars and voices before publishing.' },
      { question: 'Are exports unlimited?', answer: 'Generation credits, resolution, duration and export options may depend on the current plan and can change.' }
    ]
  },
  'descript': {
    name: 'Descript',
    url: 'https://www.descript.com',
    overview: 'Descript is an audio and video editor with transcript-based editing and AI production features. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Podcast and video editing.',
    workflow: ['Choose the relevant video workflow, then prepare a clear prompt, script or supported source media.', 'Create a short draft and review motion, timing, scene consistency, captions and audio before making further edits.', 'Export a test version, check quality on the target platform and confirm rights for footage, music, voices and generated assets.'],
    strengths: ['Supports video-focused creative workflows', 'Useful for producing or refining draft content', 'Can shorten parts of the editing process'],
    questions: [
      { question: 'Can it create a complete finished video?', answer: 'It may generate or edit parts of a video, but you may still need an editor for precise timing, sound, captions and final quality control.' },
      { question: 'Can I publish generated videos commercially?', answer: 'Check current plan terms and rights for generated media, music, footage, avatars and voices before publishing.' },
      { question: 'Are exports unlimited?', answer: 'Generation credits, resolution, duration and export options may depend on the current plan and can change.' }
    ]
  },
  'veed': {
    name: 'VEED',
    url: 'https://www.veed.io',
    overview: 'VEED is an online video editor with tools for subtitles, cleanup and AI-assisted production. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Browser-based video editing.',
    workflow: ['Choose the relevant video workflow, then prepare a clear prompt, script or supported source media.', 'Create a short draft and review motion, timing, scene consistency, captions and audio before making further edits.', 'Export a test version, check quality on the target platform and confirm rights for footage, music, voices and generated assets.'],
    strengths: ['Supports video-focused creative workflows', 'Useful for producing or refining draft content', 'Can shorten parts of the editing process'],
    questions: [
      { question: 'Can it create a complete finished video?', answer: 'It may generate or edit parts of a video, but you may still need an editor for precise timing, sound, captions and final quality control.' },
      { question: 'Can I publish generated videos commercially?', answer: 'Check current plan terms and rights for generated media, music, footage, avatars and voices before publishing.' },
      { question: 'Are exports unlimited?', answer: 'Generation credits, resolution, duration and export options may depend on the current plan and can change.' }
    ]
  },
  'synthesia': {
    name: 'Synthesia',
    url: 'https://www.synthesia.io',
    overview: 'Synthesia is a platform for creating presenter-style videos with AI avatars and voiceovers. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Training and explainer videos.',
    workflow: ['Choose the relevant video workflow, then prepare a clear prompt, script or supported source media.', 'Create a short draft and review motion, timing, scene consistency, captions and audio before making further edits.', 'Export a test version, check quality on the target platform and confirm rights for footage, music, voices and generated assets.'],
    strengths: ['Supports video-focused creative workflows', 'Useful for producing or refining draft content', 'Can shorten parts of the editing process'],
    questions: [
      { question: 'Can it create a complete finished video?', answer: 'It may generate or edit parts of a video, but you may still need an editor for precise timing, sound, captions and final quality control.' },
      { question: 'Can I publish generated videos commercially?', answer: 'Check current plan terms and rights for generated media, music, footage, avatars and voices before publishing.' },
      { question: 'Are exports unlimited?', answer: 'Generation credits, resolution, duration and export options may depend on the current plan and can change.' }
    ]
  },
  'heygen': {
    name: 'HeyGen',
    url: 'https://www.heygen.com',
    overview: 'HeyGen is an AI video platform for avatar-led videos, translation and localization workflows. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Avatar videos and video translation.',
    workflow: ['Choose the relevant video workflow, then prepare a clear prompt, script or supported source media.', 'Create a short draft and review motion, timing, scene consistency, captions and audio before making further edits.', 'Export a test version, check quality on the target platform and confirm rights for footage, music, voices and generated assets.'],
    strengths: ['Supports video-focused creative workflows', 'Useful for producing or refining draft content', 'Can shorten parts of the editing process'],
    questions: [
      { question: 'Can it create a complete finished video?', answer: 'It may generate or edit parts of a video, but you may still need an editor for precise timing, sound, captions and final quality control.' },
      { question: 'Can I publish generated videos commercially?', answer: 'Check current plan terms and rights for generated media, music, footage, avatars and voices before publishing.' },
      { question: 'Are exports unlimited?', answer: 'Generation credits, resolution, duration and export options may depend on the current plan and can change.' }
    ]
  },
  'jasper': {
    name: 'Jasper',
    url: 'https://www.jasper.ai',
    overview: 'Jasper is an AI writing platform focused on marketing content and brand-oriented workflows. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Marketing content production.',
    workflow: ['Open the writing workspace and paste or draft the text you want to create, revise or check.', 'Compare the suggestions with your original meaning, facts, tone and intended reader; accept only useful changes.', 'Proofread the final version and verify names, figures, quotations and specialist terminology before publishing.'],
    strengths: ['Focused support for written content', 'Can help improve clarity or production speed', 'Useful for repeatable editing workflows'],
    questions: [
      { question: 'Should I accept every suggested rewrite?', answer: 'No. Review each change to preserve your meaning, voice, factual accuracy and any required terminology.' },
      { question: 'Can it guarantee original or accurate writing?', answer: 'No. Check facts and quotations, and make sure the final work reflects your own judgment and meets applicable originality rules.' },
      { question: 'Is there a free version?', answer: 'Some services offer limited free access while other features require payment. Check the provider\'s current pricing and usage limits.' }
    ]
  },
  'copy-ai': {
    name: 'Copy.ai',
    url: 'https://www.copy.ai',
    overview: 'Copy.ai is an AI platform for drafting marketing copy and supporting go-to-market workflows. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Marketing copy and sales content.',
    workflow: ['Open the writing workspace and paste or draft the text you want to create, revise or check.', 'Compare the suggestions with your original meaning, facts, tone and intended reader; accept only useful changes.', 'Proofread the final version and verify names, figures, quotations and specialist terminology before publishing.'],
    strengths: ['Focused support for written content', 'Can help improve clarity or production speed', 'Useful for repeatable editing workflows'],
    questions: [
      { question: 'Should I accept every suggested rewrite?', answer: 'No. Review each change to preserve your meaning, voice, factual accuracy and any required terminology.' },
      { question: 'Can it guarantee original or accurate writing?', answer: 'No. Check facts and quotations, and make sure the final work reflects your own judgment and meets applicable originality rules.' },
      { question: 'Is there a free version?', answer: 'Some services offer limited free access while other features require payment. Check the provider\'s current pricing and usage limits.' }
    ]
  },
  'quillbot': {
    name: 'QuillBot',
    url: 'https://quillbot.com',
    overview: 'QuillBot is a writing toolkit with paraphrasing, summarizing and grammar-support features. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Rewriting and summarizing text.',
    workflow: ['Open the writing workspace and paste or draft the text you want to create, revise or check.', 'Compare the suggestions with your original meaning, facts, tone and intended reader; accept only useful changes.', 'Proofread the final version and verify names, figures, quotations and specialist terminology before publishing.'],
    strengths: ['Focused support for written content', 'Can help improve clarity or production speed', 'Useful for repeatable editing workflows'],
    questions: [
      { question: 'Should I accept every suggested rewrite?', answer: 'No. Review each change to preserve your meaning, voice, factual accuracy and any required terminology.' },
      { question: 'Can it guarantee original or accurate writing?', answer: 'No. Check facts and quotations, and make sure the final work reflects your own judgment and meets applicable originality rules.' },
      { question: 'Is there a free version?', answer: 'Some services offer limited free access while other features require payment. Check the provider\'s current pricing and usage limits.' }
    ]
  },
  'wordtune': {
    name: 'Wordtune',
    url: 'https://www.wordtune.com',
    overview: 'Wordtune is a writing assistant for rewriting sentences and adjusting tone and clarity. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Sentence-level rewriting.',
    workflow: ['Open the writing workspace and paste or draft the text you want to create, revise or check.', 'Compare the suggestions with your original meaning, facts, tone and intended reader; accept only useful changes.', 'Proofread the final version and verify names, figures, quotations and specialist terminology before publishing.'],
    strengths: ['Focused support for written content', 'Can help improve clarity or production speed', 'Useful for repeatable editing workflows'],
    questions: [
      { question: 'Should I accept every suggested rewrite?', answer: 'No. Review each change to preserve your meaning, voice, factual accuracy and any required terminology.' },
      { question: 'Can it guarantee original or accurate writing?', answer: 'No. Check facts and quotations, and make sure the final work reflects your own judgment and meets applicable originality rules.' },
      { question: 'Is there a free version?', answer: 'Some services offer limited free access while other features require payment. Check the provider\'s current pricing and usage limits.' }
    ]
  },
  'languagetool': {
    name: 'LanguageTool',
    url: 'https://languagetool.org',
    overview: 'LanguageTool is a grammar and style checker for reviewing writing in multiple languages. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Grammar and style checking.',
    workflow: ['Open the writing workspace and paste or draft the text you want to create, revise or check.', 'Compare the suggestions with your original meaning, facts, tone and intended reader; accept only useful changes.', 'Proofread the final version and verify names, figures, quotations and specialist terminology before publishing.'],
    strengths: ['Focused support for written content', 'Can help improve clarity or production speed', 'Useful for repeatable editing workflows'],
    questions: [
      { question: 'Should I accept every suggested rewrite?', answer: 'No. Review each change to preserve your meaning, voice, factual accuracy and any required terminology.' },
      { question: 'Can it guarantee original or accurate writing?', answer: 'No. Check facts and quotations, and make sure the final work reflects your own judgment and meets applicable originality rules.' },
      { question: 'Is there a free version?', answer: 'Some services offer limited free access while other features require payment. Check the provider\'s current pricing and usage limits.' }
    ]
  },
  'writesonic': {
    name: 'Writesonic',
    url: 'https://writesonic.com',
    overview: 'Writesonic is an AI writing and search-visibility platform for creating and improving online content. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Content drafting and optimization.',
    workflow: ['Open the writing workspace and paste or draft the text you want to create, revise or check.', 'Compare the suggestions with your original meaning, facts, tone and intended reader; accept only useful changes.', 'Proofread the final version and verify names, figures, quotations and specialist terminology before publishing.'],
    strengths: ['Focused support for written content', 'Can help improve clarity or production speed', 'Useful for repeatable editing workflows'],
    questions: [
      { question: 'Should I accept every suggested rewrite?', answer: 'No. Review each change to preserve your meaning, voice, factual accuracy and any required terminology.' },
      { question: 'Can it guarantee original or accurate writing?', answer: 'No. Check facts and quotations, and make sure the final work reflects your own judgment and meets applicable originality rules.' },
      { question: 'Is there a free version?', answer: 'Some services offer limited free access while other features require payment. Check the provider\'s current pricing and usage limits.' }
    ]
  },
  'murf-ai': {
    name: 'Murf AI',
    url: 'https://murf.ai',
    overview: 'Murf AI is a voice-generation platform for producing narration and voiceovers from text. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Voiceovers for presentations and videos.',
    workflow: ['Choose the relevant audio workflow and prepare the script, musical brief or source material.', 'Generate a preview, listen closely and adjust pronunciation, pacing, sound or arrangement.', 'Check voice permissions, music rights and the provider\'s current commercial-use terms before publishing or monetizing.'],
    strengths: ['Purpose-built audio or voice workflow', 'Useful for creating and refining audio drafts', 'Can support creator and production tasks'],
    questions: [
      { question: 'Can I use generated audio in monetized content?', answer: 'Check the current plan and license terms for the specific audio, voice and use case before monetizing.' },
      { question: 'Can I imitate or clone someone\'s voice?', answer: 'Only use voice cloning or likeness features when you have the person\'s explicit authorization and comply with applicable laws and platform rules.' },
      { question: 'Are generations unlimited?', answer: 'Credits, minutes, downloads and commercial rights can vary by plan. Confirm current limits with the provider.' }
    ]
  },
  'playht': {
    name: 'PlayHT',
    url: 'https://play.ht',
    overview: 'PlayHT is a text-to-speech platform for generating natural-sounding voice content. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Text-to-speech and audio narration.',
    workflow: ['Choose the relevant audio workflow and prepare the script, musical brief or source material.', 'Generate a preview, listen closely and adjust pronunciation, pacing, sound or arrangement.', 'Check voice permissions, music rights and the provider\'s current commercial-use terms before publishing or monetizing.'],
    strengths: ['Purpose-built audio or voice workflow', 'Useful for creating and refining audio drafts', 'Can support creator and production tasks'],
    questions: [
      { question: 'Can I use generated audio in monetized content?', answer: 'Check the current plan and license terms for the specific audio, voice and use case before monetizing.' },
      { question: 'Can I imitate or clone someone\'s voice?', answer: 'Only use voice cloning or likeness features when you have the person\'s explicit authorization and comply with applicable laws and platform rules.' },
      { question: 'Are generations unlimited?', answer: 'Credits, minutes, downloads and commercial rights can vary by plan. Confirm current limits with the provider.' }
    ]
  },
  'aiva': {
    name: 'AIVA',
    url: 'https://www.aiva.ai',
    overview: 'AIVA is an AI music composition platform for creating instrumental music and soundtrack ideas. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Instrumental music composition.',
    workflow: ['Choose the relevant audio workflow and prepare the script, musical brief or source material.', 'Generate a preview, listen closely and adjust pronunciation, pacing, sound or arrangement.', 'Check voice permissions, music rights and the provider\'s current commercial-use terms before publishing or monetizing.'],
    strengths: ['Purpose-built audio or voice workflow', 'Useful for creating and refining audio drafts', 'Can support creator and production tasks'],
    questions: [
      { question: 'Can I use generated audio in monetized content?', answer: 'Check the current plan and license terms for the specific audio, voice and use case before monetizing.' },
      { question: 'Can I imitate or clone someone\'s voice?', answer: 'Only use voice cloning or likeness features when you have the person\'s explicit authorization and comply with applicable laws and platform rules.' },
      { question: 'Are generations unlimited?', answer: 'Credits, minutes, downloads and commercial rights can vary by plan. Confirm current limits with the provider.' }
    ]
  },
  'udio': {
    name: 'Udio',
    url: 'https://www.udio.com',
    overview: 'Udio is an AI music-generation service for exploring and creating music from prompts. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Music generation and song ideas.',
    workflow: ['Choose the relevant audio workflow and prepare the script, musical brief or source material.', 'Generate a preview, listen closely and adjust pronunciation, pacing, sound or arrangement.', 'Check voice permissions, music rights and the provider\'s current commercial-use terms before publishing or monetizing.'],
    strengths: ['Purpose-built audio or voice workflow', 'Useful for creating and refining audio drafts', 'Can support creator and production tasks'],
    questions: [
      { question: 'Can I use generated audio in monetized content?', answer: 'Check the current plan and license terms for the specific audio, voice and use case before monetizing.' },
      { question: 'Can I imitate or clone someone\'s voice?', answer: 'Only use voice cloning or likeness features when you have the person\'s explicit authorization and comply with applicable laws and platform rules.' },
      { question: 'Are generations unlimited?', answer: 'Credits, minutes, downloads and commercial rights can vary by plan. Confirm current limits with the provider.' }
    ]
  },
  'replit': {
    name: 'Replit',
    url: 'https://replit.com',
    overview: 'Replit is a browser-based development environment with AI features for building and debugging apps. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Building and deploying software projects.',
    workflow: ['Open the service and describe the feature, bug or development goal, including the relevant project context.', 'Inspect each suggested change and understand which files, dependencies and project behaviors it affects.', 'Run tests, review security and licensing, protect credentials and back up the project before applying changes to production.'],
    strengths: ['Designed for software-development tasks', 'Can assist with repetitive implementation work', 'Useful for prototyping or code review support'],
    questions: [
      { question: 'Can it build or change an entire application?', answer: 'Some workflows can generate multi-file changes, but review the architecture, dependencies and every proposed edit before accepting them.' },
      { question: 'Is generated code safe to deploy?', answer: 'Not automatically. Run tests, inspect security-sensitive logic, protect secrets and review dependencies before deployment.' },
      { question: 'Do I need coding experience?', answer: 'Basic development knowledge helps you assess output, diagnose errors and maintain the resulting project.' }
    ]
  },
  'bolt-new': {
    name: 'Bolt.new',
    url: 'https://bolt.new',
    overview: 'Bolt.new is an AI-powered development tool for creating and iterating on web applications from prompts. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Rapid web app prototyping.',
    workflow: ['Open the service and describe the feature, bug or development goal, including the relevant project context.', 'Inspect each suggested change and understand which files, dependencies and project behaviors it affects.', 'Run tests, review security and licensing, protect credentials and back up the project before applying changes to production.'],
    strengths: ['Designed for software-development tasks', 'Can assist with repetitive implementation work', 'Useful for prototyping or code review support'],
    questions: [
      { question: 'Can it build or change an entire application?', answer: 'Some workflows can generate multi-file changes, but review the architecture, dependencies and every proposed edit before accepting them.' },
      { question: 'Is generated code safe to deploy?', answer: 'Not automatically. Run tests, inspect security-sensitive logic, protect secrets and review dependencies before deployment.' },
      { question: 'Do I need coding experience?', answer: 'Basic development knowledge helps you assess output, diagnose errors and maintain the resulting project.' }
    ]
  },
  'lovable': {
    name: 'Lovable',
    url: 'https://lovable.dev',
    overview: 'Lovable is an AI app-building platform for turning product ideas into working web applications. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Building full-stack app prototypes.',
    workflow: ['Open the service and describe the feature, bug or development goal, including the relevant project context.', 'Inspect each suggested change and understand which files, dependencies and project behaviors it affects.', 'Run tests, review security and licensing, protect credentials and back up the project before applying changes to production.'],
    strengths: ['Designed for software-development tasks', 'Can assist with repetitive implementation work', 'Useful for prototyping or code review support'],
    questions: [
      { question: 'Can it build or change an entire application?', answer: 'Some workflows can generate multi-file changes, but review the architecture, dependencies and every proposed edit before accepting them.' },
      { question: 'Is generated code safe to deploy?', answer: 'Not automatically. Run tests, inspect security-sensitive logic, protect secrets and review dependencies before deployment.' },
      { question: 'Do I need coding experience?', answer: 'Basic development knowledge helps you assess output, diagnose errors and maintain the resulting project.' }
    ]
  },
  'v0': {
    name: 'v0',
    url: 'https://v0.app',
    overview: 'v0 is an AI interface-generation tool for creating and refining web UI concepts and code. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Generating frontend interfaces.',
    workflow: ['Open the service and describe the feature, bug or development goal, including the relevant project context.', 'Inspect each suggested change and understand which files, dependencies and project behaviors it affects.', 'Run tests, review security and licensing, protect credentials and back up the project before applying changes to production.'],
    strengths: ['Designed for software-development tasks', 'Can assist with repetitive implementation work', 'Useful for prototyping or code review support'],
    questions: [
      { question: 'Can it build or change an entire application?', answer: 'Some workflows can generate multi-file changes, but review the architecture, dependencies and every proposed edit before accepting them.' },
      { question: 'Is generated code safe to deploy?', answer: 'Not automatically. Run tests, inspect security-sensitive logic, protect secrets and review dependencies before deployment.' },
      { question: 'Do I need coding experience?', answer: 'Basic development knowledge helps you assess output, diagnose errors and maintain the resulting project.' }
    ]
  },
  'tabnine': {
    name: 'Tabnine',
    url: 'https://www.tabnine.com',
    overview: 'Tabnine is an AI coding assistant that provides code completion and development support. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Code completion in developer workflows.',
    workflow: ['Open the service and describe the feature, bug or development goal, including the relevant project context.', 'Inspect each suggested change and understand which files, dependencies and project behaviors it affects.', 'Run tests, review security and licensing, protect credentials and back up the project before applying changes to production.'],
    strengths: ['Designed for software-development tasks', 'Can assist with repetitive implementation work', 'Useful for prototyping or code review support'],
    questions: [
      { question: 'Can it build or change an entire application?', answer: 'Some workflows can generate multi-file changes, but review the architecture, dependencies and every proposed edit before accepting them.' },
      { question: 'Is generated code safe to deploy?', answer: 'Not automatically. Run tests, inspect security-sensitive logic, protect secrets and review dependencies before deployment.' },
      { question: 'Do I need coding experience?', answer: 'Basic development knowledge helps you assess output, diagnose errors and maintain the resulting project.' }
    ]
  },
  'clickup-ai': {
    name: 'ClickUp AI',
    url: 'https://clickup.com/ai',
    overview: 'ClickUp AI is aI features inside a work-management platform for tasks, documents and team workflows. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Project and task management.',
    workflow: ['Choose the task or workflow you want to improve and identify the apps, documents or meetings involved.', 'Connect only the required services, configure permissions and test the workflow with sample information.', 'Check the output and failure handling, then monitor the automation after enabling it on real data.'],
    strengths: ['Supports repeatable work processes', 'Can reduce manual note-taking or app switching', 'Useful for organizing team or individual workflows'],
    questions: [
      { question: 'Does it work with every app?', answer: 'Only supported integrations are available. Check the current integration directory and required account permissions.' },
      { question: 'Can I connect work or customer data?', answer: 'Review privacy, retention, access controls and organizational policies first. Use the minimum permissions and test with non-sensitive data.' },
      { question: 'Will automations always run correctly?', answer: 'No. Monitor runs, configure error handling and periodically test workflows when connected apps or processes change.' }
    ]
  },
  'make': {
    name: 'Make',
    url: 'https://www.make.com',
    overview: 'Make is a visual automation platform for connecting apps and designing multi-step workflows. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'No-code workflow automation.',
    workflow: ['Choose the task or workflow you want to improve and identify the apps, documents or meetings involved.', 'Connect only the required services, configure permissions and test the workflow with sample information.', 'Check the output and failure handling, then monitor the automation after enabling it on real data.'],
    strengths: ['Supports repeatable work processes', 'Can reduce manual note-taking or app switching', 'Useful for organizing team or individual workflows'],
    questions: [
      { question: 'Does it work with every app?', answer: 'Only supported integrations are available. Check the current integration directory and required account permissions.' },
      { question: 'Can I connect work or customer data?', answer: 'Review privacy, retention, access controls and organizational policies first. Use the minimum permissions and test with non-sensitive data.' },
      { question: 'Will automations always run correctly?', answer: 'No. Monitor runs, configure error handling and periodically test workflows when connected apps or processes change.' }
    ]
  },
  'n8n': {
    name: 'n8n',
    url: 'https://n8n.io',
    overview: 'n8n is a workflow automation platform for connecting services and building custom automations. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Flexible workflow automation.',
    workflow: ['Choose the task or workflow you want to improve and identify the apps, documents or meetings involved.', 'Connect only the required services, configure permissions and test the workflow with sample information.', 'Check the output and failure handling, then monitor the automation after enabling it on real data.'],
    strengths: ['Supports repeatable work processes', 'Can reduce manual note-taking or app switching', 'Useful for organizing team or individual workflows'],
    questions: [
      { question: 'Does it work with every app?', answer: 'Only supported integrations are available. Check the current integration directory and required account permissions.' },
      { question: 'Can I connect work or customer data?', answer: 'Review privacy, retention, access controls and organizational policies first. Use the minimum permissions and test with non-sensitive data.' },
      { question: 'Will automations always run correctly?', answer: 'No. Monitor runs, configure error handling and periodically test workflows when connected apps or processes change.' }
    ]
  },
  'otter-ai': {
    name: 'Otter.ai',
    url: 'https://otter.ai',
    overview: 'Otter.ai is an AI meeting assistant that creates transcripts and summaries from conversations. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Meeting notes and transcription.',
    workflow: ['Choose the task or workflow you want to improve and identify the apps, documents or meetings involved.', 'Connect only the required services, configure permissions and test the workflow with sample information.', 'Check the output and failure handling, then monitor the automation after enabling it on real data.'],
    strengths: ['Supports repeatable work processes', 'Can reduce manual note-taking or app switching', 'Useful for organizing team or individual workflows'],
    questions: [
      { question: 'Does it work with every app?', answer: 'Only supported integrations are available. Check the current integration directory and required account permissions.' },
      { question: 'Can I connect work or customer data?', answer: 'Review privacy, retention, access controls and organizational policies first. Use the minimum permissions and test with non-sensitive data.' },
      { question: 'Will automations always run correctly?', answer: 'No. Monitor runs, configure error handling and periodically test workflows when connected apps or processes change.' }
    ]
  },
  'fireflies-ai': {
    name: 'Fireflies.ai',
    url: 'https://fireflies.ai',
    overview: 'Fireflies.ai is an AI meeting assistant for recording, transcribing and summarizing conversations. This guide explains where it can fit into a practical workflow and what to review before depending on its output.',
    bestFor: 'Meeting transcription and searchable notes.',
    workflow: ['Choose the task or workflow you want to improve and identify the apps, documents or meetings involved.', 'Connect only the required services, configure permissions and test the workflow with sample information.', 'Check the output and failure handling, then monitor the automation after enabling it on real data.'],
    strengths: ['Supports repeatable work processes', 'Can reduce manual note-taking or app switching', 'Useful for organizing team or individual workflows'],
    questions: [
      { question: 'Does it work with every app?', answer: 'Only supported integrations are available. Check the current integration directory and required account permissions.' },
      { question: 'Can I connect work or customer data?', answer: 'Review privacy, retention, access controls and organizational policies first. Use the minimum permissions and test with non-sensitive data.' },
      { question: 'Will automations always run correctly?', answer: 'No. Monitor runs, configure error handling and periodically test workflows when connected apps or processes change.' }
    ]
  },
  'gamma': {
    name: 'Gamma',
    url: 'https://gamma.app',
    overview: 'Gamma is a service for presentations tasks. Turns prompts and source material into visual slides and shareable pages. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Creating first-draft presentations.',
    workflow: ['Describe the audience, purpose, length and key message; add an outline or source notes if available.', 'Review the slide structure, edit the narrative and verify every figure, image and factual statement.', 'Rehearse, check accessibility and export or share in a format your audience can use.'],
    strengths: ['Speeds up early slide and outline creation', 'Provides visual layouts to refine', 'Useful for sharing and collaboration'],
    questions: [
      { question: 'Can it create a complete presentation?', answer: 'It can draft slides and layouts, but review the narrative, evidence, visuals and speaker notes.' },
      { question: 'Are templates and exports free?', answer: 'Plan limits, export formats and premium templates vary. Check current provider details.' },
      { question: 'Can I use generated images in a business deck?', answer: 'Check the license for each asset and the provider\'s current commercial-use terms.' }
    ]
  },
  'beautiful-ai': {
    name: 'Beautiful.ai',
    url: 'https://www.beautiful.ai',
    overview: 'Beautiful.ai is a service for presentations tasks. A presentation platform with guided layouts and design automation for business slides. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Polished business presentations.',
    workflow: ['Describe the audience, purpose, length and key message; add an outline or source notes if available.', 'Review the slide structure, edit the narrative and verify every figure, image and factual statement.', 'Rehearse, check accessibility and export or share in a format your audience can use.'],
    strengths: ['Speeds up early slide and outline creation', 'Provides visual layouts to refine', 'Useful for sharing and collaboration'],
    questions: [
      { question: 'Can it create a complete presentation?', answer: 'It can draft slides and layouts, but review the narrative, evidence, visuals and speaker notes.' },
      { question: 'Are templates and exports free?', answer: 'Plan limits, export formats and premium templates vary. Check current provider details.' },
      { question: 'Can I use generated images in a business deck?', answer: 'Check the license for each asset and the provider\'s current commercial-use terms.' }
    ]
  },
  'pitch': {
    name: 'Pitch',
    url: 'https://pitch.com',
    overview: 'Pitch is a service for presentations tasks. A collaborative platform for creating, sharing and reviewing slide decks. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Team slide collaboration.',
    workflow: ['Describe the audience, purpose, length and key message; add an outline or source notes if available.', 'Review the slide structure, edit the narrative and verify every figure, image and factual statement.', 'Rehearse, check accessibility and export or share in a format your audience can use.'],
    strengths: ['Speeds up early slide and outline creation', 'Provides visual layouts to refine', 'Useful for sharing and collaboration'],
    questions: [
      { question: 'Can it create a complete presentation?', answer: 'It can draft slides and layouts, but review the narrative, evidence, visuals and speaker notes.' },
      { question: 'Are templates and exports free?', answer: 'Plan limits, export formats and premium templates vary. Check current provider details.' },
      { question: 'Can I use generated images in a business deck?', answer: 'Check the license for each asset and the provider\'s current commercial-use terms.' }
    ]
  },
  'slidesai': {
    name: 'SlidesAI',
    url: 'https://www.slidesai.io',
    overview: 'SlidesAI is a service for presentations tasks. Turns written content into presentation slide drafts for supported slide workflows. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Turning notes into slide drafts.',
    workflow: ['Describe the audience, purpose, length and key message; add an outline or source notes if available.', 'Review the slide structure, edit the narrative and verify every figure, image and factual statement.', 'Rehearse, check accessibility and export or share in a format your audience can use.'],
    strengths: ['Speeds up early slide and outline creation', 'Provides visual layouts to refine', 'Useful for sharing and collaboration'],
    questions: [
      { question: 'Can it create a complete presentation?', answer: 'It can draft slides and layouts, but review the narrative, evidence, visuals and speaker notes.' },
      { question: 'Are templates and exports free?', answer: 'Plan limits, export formats and premium templates vary. Check current provider details.' },
      { question: 'Can I use generated images in a business deck?', answer: 'Check the license for each asset and the provider\'s current commercial-use terms.' }
    ]
  },
  'prezi-ai': {
    name: 'Prezi AI',
    url: 'https://prezi.com',
    overview: 'Prezi AI is a service for presentations tasks. AI-assisted tools for developing visual storytelling and presentation drafts. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Visual storytelling.',
    workflow: ['Describe the audience, purpose, length and key message; add an outline or source notes if available.', 'Review the slide structure, edit the narrative and verify every figure, image and factual statement.', 'Rehearse, check accessibility and export or share in a format your audience can use.'],
    strengths: ['Speeds up early slide and outline creation', 'Provides visual layouts to refine', 'Useful for sharing and collaboration'],
    questions: [
      { question: 'Can it create a complete presentation?', answer: 'It can draft slides and layouts, but review the narrative, evidence, visuals and speaker notes.' },
      { question: 'Are templates and exports free?', answer: 'Plan limits, export formats and premium templates vary. Check current provider details.' },
      { question: 'Can I use generated images in a business deck?', answer: 'Check the license for each asset and the provider\'s current commercial-use terms.' }
    ]
  },
  'figma-ai': {
    name: 'Figma AI',
    url: 'https://www.figma.com/ai',
    overview: 'Figma AI is a service for design tasks. AI-assisted features for interface design, prototyping and design workflows. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'UI design and prototyping.',
    workflow: ['Describe the audience, goal, dimensions and visual direction for the design or interface.', 'Refine layout, typography, contrast, responsive behavior and brand consistency.', 'Check usability and asset permissions before exporting or publishing.'],
    strengths: ['Supports visual or interface prototyping', 'Helps explore different design directions', 'Useful for preparing assets and early concepts'],
    questions: [
      { question: 'Can it replace a professional designer?', answer: 'It can speed up drafts, but final work needs human review for accessibility, usability and brand fit.' },
      { question: 'Can I publish generated assets?', answer: 'Review service terms, asset licenses, trademark restrictions and source-image permissions.' },
      { question: 'Does it support teams?', answer: 'Collaboration and export features depend on product and plan.' }
    ]
  },
  'framer-ai': {
    name: 'Framer AI',
    url: 'https://www.framer.com/ai',
    overview: 'Framer AI is a service for design tasks. AI-assisted tools for generating and refining website layouts and copy. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Website prototypes and landing pages.',
    workflow: ['Describe the audience, goal, dimensions and visual direction for the design or interface.', 'Refine layout, typography, contrast, responsive behavior and brand consistency.', 'Check usability and asset permissions before exporting or publishing.'],
    strengths: ['Supports visual or interface prototyping', 'Helps explore different design directions', 'Useful for preparing assets and early concepts'],
    questions: [
      { question: 'Can it replace a professional designer?', answer: 'It can speed up drafts, but final work needs human review for accessibility, usability and brand fit.' },
      { question: 'Can I publish generated assets?', answer: 'Review service terms, asset licenses, trademark restrictions and source-image permissions.' },
      { question: 'Does it support teams?', answer: 'Collaboration and export features depend on product and plan.' }
    ]
  },
  'uizard': {
    name: 'Uizard',
    url: 'https://uizard.io',
    overview: 'Uizard is a service for design tasks. Turns text prompts and sketches into interface mockups and prototypes. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'App and website wireframes.',
    workflow: ['Describe the audience, goal, dimensions and visual direction for the design or interface.', 'Refine layout, typography, contrast, responsive behavior and brand consistency.', 'Check usability and asset permissions before exporting or publishing.'],
    strengths: ['Supports visual or interface prototyping', 'Helps explore different design directions', 'Useful for preparing assets and early concepts'],
    questions: [
      { question: 'Can it replace a professional designer?', answer: 'It can speed up drafts, but final work needs human review for accessibility, usability and brand fit.' },
      { question: 'Can I publish generated assets?', answer: 'Review service terms, asset licenses, trademark restrictions and source-image permissions.' },
      { question: 'Does it support teams?', answer: 'Collaboration and export features depend on product and plan.' }
    ]
  },
  'napkin-ai': {
    name: 'Napkin AI',
    url: 'https://www.napkin.ai',
    overview: 'Napkin AI is a service for design tasks. Turns written ideas into diagrams and visual graphics. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Diagrams from written explanations.',
    workflow: ['Describe the audience, goal, dimensions and visual direction for the design or interface.', 'Refine layout, typography, contrast, responsive behavior and brand consistency.', 'Check usability and asset permissions before exporting or publishing.'],
    strengths: ['Supports visual or interface prototyping', 'Helps explore different design directions', 'Useful for preparing assets and early concepts'],
    questions: [
      { question: 'Can it replace a professional designer?', answer: 'It can speed up drafts, but final work needs human review for accessibility, usability and brand fit.' },
      { question: 'Can I publish generated assets?', answer: 'Review service terms, asset licenses, trademark restrictions and source-image permissions.' },
      { question: 'Does it support teams?', answer: 'Collaboration and export features depend on product and plan.' }
    ]
  },
  'microsoft-designer': {
    name: 'Microsoft Designer',
    url: 'https://designer.microsoft.com',
    overview: 'Microsoft Designer is a service for design tasks. AI-assisted image and layout creation for everyday visual content. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Social graphics and visual assets.',
    workflow: ['Describe the audience, goal, dimensions and visual direction for the design or interface.', 'Refine layout, typography, contrast, responsive behavior and brand consistency.', 'Check usability and asset permissions before exporting or publishing.'],
    strengths: ['Supports visual or interface prototyping', 'Helps explore different design directions', 'Useful for preparing assets and early concepts'],
    questions: [
      { question: 'Can it replace a professional designer?', answer: 'It can speed up drafts, but final work needs human review for accessibility, usability and brand fit.' },
      { question: 'Can I publish generated assets?', answer: 'Review service terms, asset licenses, trademark restrictions and source-image permissions.' },
      { question: 'Does it support teams?', answer: 'Collaboration and export features depend on product and plan.' }
    ]
  },
  'surfer-seo': {
    name: 'Surfer SEO',
    url: 'https://surferseo.com',
    overview: 'Surfer SEO is a service for marketing & seo tasks. SEO content platform with tools for researching and optimizing web pages and articles. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Content optimization.',
    workflow: ['Define the audience, channel and measurable goal for the campaign or page.', 'Compare research recommendations with real search intent and customer evidence.', 'Edit for accuracy and originality, then measure results after publishing.'],
    strengths: ['Supports content and campaign planning', 'Can structure research and optimization work', 'Useful for drafting ideas for editorial review'],
    questions: [
      { question: 'Will it guarantee better rankings or sales?', answer: 'No tool can guarantee rankings or conversions. Measure performance with real audience and analytics data.' },
      { question: 'Can I publish generated copy unchanged?', answer: 'Review originality, factual claims, brand voice, links and compliance requirements.' },
      { question: 'Are research features free?', answer: 'Access and limits vary by provider and plan. Check current pricing.' }
    ]
  },
  'semrush': {
    name: 'Semrush',
    url: 'https://www.semrush.com',
    overview: 'Semrush is a service for marketing & seo tasks. Digital marketing platform for search visibility, keyword research and competitive analysis. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'SEO research and marketing analysis.',
    workflow: ['Define the audience, channel and measurable goal for the campaign or page.', 'Compare research recommendations with real search intent and customer evidence.', 'Edit for accuracy and originality, then measure results after publishing.'],
    strengths: ['Supports content and campaign planning', 'Can structure research and optimization work', 'Useful for drafting ideas for editorial review'],
    questions: [
      { question: 'Will it guarantee better rankings or sales?', answer: 'No tool can guarantee rankings or conversions. Measure performance with real audience and analytics data.' },
      { question: 'Can I publish generated copy unchanged?', answer: 'Review originality, factual claims, brand voice, links and compliance requirements.' },
      { question: 'Are research features free?', answer: 'Access and limits vary by provider and plan. Check current pricing.' }
    ]
  },
  'adcreative-ai': {
    name: 'AdCreative.ai',
    url: 'https://www.adcreative.ai',
    overview: 'AdCreative.ai is a service for marketing & seo tasks. Generates and evaluates advertising visuals and copy concepts. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Ad creative concepts.',
    workflow: ['Define the audience, channel and measurable goal for the campaign or page.', 'Compare research recommendations with real search intent and customer evidence.', 'Edit for accuracy and originality, then measure results after publishing.'],
    strengths: ['Supports content and campaign planning', 'Can structure research and optimization work', 'Useful for drafting ideas for editorial review'],
    questions: [
      { question: 'Will it guarantee better rankings or sales?', answer: 'No tool can guarantee rankings or conversions. Measure performance with real audience and analytics data.' },
      { question: 'Can I publish generated copy unchanged?', answer: 'Review originality, factual claims, brand voice, links and compliance requirements.' },
      { question: 'Are research features free?', answer: 'Access and limits vary by provider and plan. Check current pricing.' }
    ]
  },
  'ocoya': {
    name: 'Ocoya',
    url: 'https://www.ocoya.com',
    overview: 'Ocoya is a service for marketing & seo tasks. Marketing content platform for creating and managing social media posts and assets. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Social media content.',
    workflow: ['Define the audience, channel and measurable goal for the campaign or page.', 'Compare research recommendations with real search intent and customer evidence.', 'Edit for accuracy and originality, then measure results after publishing.'],
    strengths: ['Supports content and campaign planning', 'Can structure research and optimization work', 'Useful for drafting ideas for editorial review'],
    questions: [
      { question: 'Will it guarantee better rankings or sales?', answer: 'No tool can guarantee rankings or conversions. Measure performance with real audience and analytics data.' },
      { question: 'Can I publish generated copy unchanged?', answer: 'Review originality, factual claims, brand voice, links and compliance requirements.' },
      { question: 'Are research features free?', answer: 'Access and limits vary by provider and plan. Check current pricing.' }
    ]
  },
  'rytr': {
    name: 'Rytr',
    url: 'https://rytr.me',
    overview: 'Rytr is a service for writing & language tasks. AI writing assistant for drafting emails, product descriptions and social copy. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Short-form writing.',
    workflow: ['Draft or paste the text you want to create or improve, and define its audience and tone.', 'Review suggestions against your intended meaning, facts and terminology.', 'Proofread the final copy and check originality and any relevant usage requirements.'],
    strengths: ['Provides focused support for written content', 'Can help improve clarity or production speed', 'Useful for repeatable editing workflows'],
    questions: [
      { question: 'Should I accept every rewrite?', answer: 'No. Review each change to preserve meaning, voice, factual accuracy and required terminology.' },
      { question: 'Can it guarantee original or accurate writing?', answer: 'No. Check facts and quotations and ensure the final work meets your originality requirements.' },
      { question: 'Is there a free version?', answer: 'Access and usage limits vary. Check the provider\'s current pricing and plan details.' }
    ]
  },
  'ollama': {
    name: 'Ollama',
    url: 'https://ollama.com',
    overview: 'Ollama is a service for local ai tasks. Runs supported language models locally on a computer. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Local language models.',
    workflow: ['Check hardware requirements and choose a supported model for your computer and task.', 'Install the model using official instructions and test with a small, non-sensitive prompt.', 'Review model quality, storage and network settings; keep the software updated.'],
    strengths: ['Can run supported models on local hardware', 'Offers control over model setup', 'Useful for local-first experimentation'],
    questions: [
      { question: 'Does local AI mean data never leaves my computer?', answer: 'Not automatically. Check network behavior, telemetry, extensions and cloud-connected features.' },
      { question: 'Will every model run on my computer?', answer: 'No. Model size, memory, processor and graphics hardware affect compatibility and speed.' },
      { question: 'Are there extra costs?', answer: 'Apps may be free or open source, but hardware, model licenses and hosted services may have costs.' }
    ]
  },
  'lm-studio': {
    name: 'LM Studio',
    url: 'https://lmstudio.ai',
    overview: 'LM Studio is a service for local ai tasks. Desktop app for discovering, downloading and running compatible local language models. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Testing local AI models.',
    workflow: ['Check hardware requirements and choose a supported model for your computer and task.', 'Install the model using official instructions and test with a small, non-sensitive prompt.', 'Review model quality, storage and network settings; keep the software updated.'],
    strengths: ['Can run supported models on local hardware', 'Offers control over model setup', 'Useful for local-first experimentation'],
    questions: [
      { question: 'Does local AI mean data never leaves my computer?', answer: 'Not automatically. Check network behavior, telemetry, extensions and cloud-connected features.' },
      { question: 'Will every model run on my computer?', answer: 'No. Model size, memory, processor and graphics hardware affect compatibility and speed.' },
      { question: 'Are there extra costs?', answer: 'Apps may be free or open source, but hardware, model licenses and hosted services may have costs.' }
    ]
  },
  'jan': {
    name: 'Jan',
    url: 'https://jan.ai',
    overview: 'Jan is a service for local ai tasks. Open-source desktop AI assistant designed to run supported models locally. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Local-first AI experimentation.',
    workflow: ['Check hardware requirements and choose a supported model for your computer and task.', 'Install the model using official instructions and test with a small, non-sensitive prompt.', 'Review model quality, storage and network settings; keep the software updated.'],
    strengths: ['Can run supported models on local hardware', 'Offers control over model setup', 'Useful for local-first experimentation'],
    questions: [
      { question: 'Does local AI mean data never leaves my computer?', answer: 'Not automatically. Check network behavior, telemetry, extensions and cloud-connected features.' },
      { question: 'Will every model run on my computer?', answer: 'No. Model size, memory, processor and graphics hardware affect compatibility and speed.' },
      { question: 'Are there extra costs?', answer: 'Apps may be free or open source, but hardware, model licenses and hosted services may have costs.' }
    ]
  },
  'anythingllm': {
    name: 'AnythingLLM',
    url: 'https://anythingllm.com',
    overview: 'AnythingLLM is a service for local ai tasks. AI assistant platform for documents and knowledge bases using local or hosted models. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Document knowledge bases.',
    workflow: ['Check hardware requirements and choose a supported model for your computer and task.', 'Install the model using official instructions and test with a small, non-sensitive prompt.', 'Review model quality, storage and network settings; keep the software updated.'],
    strengths: ['Can run supported models on local hardware', 'Offers control over model setup', 'Useful for local-first experimentation'],
    questions: [
      { question: 'Does local AI mean data never leaves my computer?', answer: 'Not automatically. Check network behavior, telemetry, extensions and cloud-connected features.' },
      { question: 'Will every model run on my computer?', answer: 'No. Model size, memory, processor and graphics hardware affect compatibility and speed.' },
      { question: 'Are there extra costs?', answer: 'Apps may be free or open source, but hardware, model licenses and hosted services may have costs.' }
    ]
  },
  'open-webui': {
    name: 'Open WebUI',
    url: 'https://openwebui.com',
    overview: 'Open WebUI is a service for local ai tasks. Self-hostable interface for interacting with supported language models and AI services. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Self-hosted AI chat.',
    workflow: ['Check hardware requirements and choose a supported model for your computer and task.', 'Install the model using official instructions and test with a small, non-sensitive prompt.', 'Review model quality, storage and network settings; keep the software updated.'],
    strengths: ['Can run supported models on local hardware', 'Offers control over model setup', 'Useful for local-first experimentation'],
    questions: [
      { question: 'Does local AI mean data never leaves my computer?', answer: 'Not automatically. Check network behavior, telemetry, extensions and cloud-connected features.' },
      { question: 'Will every model run on my computer?', answer: 'No. Model size, memory, processor and graphics hardware affect compatibility and speed.' },
      { question: 'Are there extra costs?', answer: 'Apps may be free or open source, but hardware, model licenses and hosted services may have costs.' }
    ]
  },
  'hugging-face': {
    name: 'Hugging Face',
    url: 'https://huggingface.co',
    overview: 'Hugging Face is a service for ai models & platforms tasks. Platform for discovering machine-learning models, datasets, demos and developer resources. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Open models and ML resources.',
    workflow: ['Find a model or dataset that matches your task and review its documentation.', 'Check the model card, license, intended use, hardware and API requirements.', 'Evaluate representative examples and review privacy, cost and licensing before integration.'],
    strengths: ['Provides access to model and developer resources', 'Supports technical exploration and evaluation', 'Useful for comparing models'],
    questions: [
      { question: 'Can I use any model commercially?', answer: 'No. Review the specific model license, acceptable-use terms and dataset conditions.' },
      { question: 'Do I need an API key?', answer: 'Some resources are downloadable; hosted inference or API access may require an account or paid usage.' },
      { question: 'How should I compare models?', answer: 'Test representative examples and compare quality, latency, cost, privacy and licensing.' }
    ]
  },
  'chatpdf': {
    name: 'ChatPDF',
    url: 'https://www.chatpdf.com',
    overview: 'ChatPDF is a service for research tasks. Document question-answering service for asking questions about uploaded PDFs. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'PDF research.',
    workflow: ['Enter a focused topic, question or document and define what evidence you need.', 'Inspect original papers, links or references and compare evidence rather than relying on summaries.', 'Verify important claims, record sources you checked and follow relevant citation rules.'],
    strengths: ['Helps organize information discovery', 'Supports document- or web-based research', 'Useful for finding material that needs verification'],
    questions: [
      { question: 'Can I rely on research summaries?', answer: 'Use summaries as a starting point, not as a substitute for original sources. Verify authors, dates, methods and evidence.' },
      { question: 'Is every result peer reviewed?', answer: 'Coverage varies. Check publication type, venue, date and source quality.' },
      { question: 'Can I use it for academic work?', answer: 'Follow institutional rules for AI assistance and verify every citation.' }
    ]
  },
  'humata-ai': {
    name: 'Humata AI',
    url: 'https://www.humata.ai',
    overview: 'Humata AI is a service for research tasks. Document assistant for asking questions about files and extracting information. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Document review.',
    workflow: ['Enter a focused topic, question or document and define what evidence you need.', 'Inspect original papers, links or references and compare evidence rather than relying on summaries.', 'Verify important claims, record sources you checked and follow relevant citation rules.'],
    strengths: ['Helps organize information discovery', 'Supports document- or web-based research', 'Useful for finding material that needs verification'],
    questions: [
      { question: 'Can I rely on research summaries?', answer: 'Use summaries as a starting point, not as a substitute for original sources. Verify authors, dates, methods and evidence.' },
      { question: 'Is every result peer reviewed?', answer: 'Coverage varies. Check publication type, venue, date and source quality.' },
      { question: 'Can I use it for academic work?', answer: 'Follow institutional rules for AI assistance and verify every citation.' }
    ]
  },
  'scispace': {
    name: 'SciSpace',
    url: 'https://scispace.com',
    overview: 'SciSpace is a service for research tasks. Research platform for discovering, reading and understanding scientific literature. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Academic papers.',
    workflow: ['Enter a focused topic, question or document and define what evidence you need.', 'Inspect original papers, links or references and compare evidence rather than relying on summaries.', 'Verify important claims, record sources you checked and follow relevant citation rules.'],
    strengths: ['Helps organize information discovery', 'Supports document- or web-based research', 'Useful for finding material that needs verification'],
    questions: [
      { question: 'Can I rely on research summaries?', answer: 'Use summaries as a starting point, not as a substitute for original sources. Verify authors, dates, methods and evidence.' },
      { question: 'Is every result peer reviewed?', answer: 'Coverage varies. Check publication type, venue, date and source quality.' },
      { question: 'Can I use it for academic work?', answer: 'Follow institutional rules for AI assistance and verify every citation.' }
    ]
  },
  'you-com': {
    name: 'You.com',
    url: 'https://you.com',
    overview: 'You.com is a service for research tasks. AI search and assistant platform for exploring topics and web information. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'AI web search.',
    workflow: ['Enter a focused topic, question or document and define what evidence you need.', 'Inspect original papers, links or references and compare evidence rather than relying on summaries.', 'Verify important claims, record sources you checked and follow relevant citation rules.'],
    strengths: ['Helps organize information discovery', 'Supports document- or web-based research', 'Useful for finding material that needs verification'],
    questions: [
      { question: 'Can I rely on research summaries?', answer: 'Use summaries as a starting point, not as a substitute for original sources. Verify authors, dates, methods and evidence.' },
      { question: 'Is every result peer reviewed?', answer: 'Coverage varies. Check publication type, venue, date and source quality.' },
      { question: 'Can I use it for academic work?', answer: 'Follow institutional rules for AI assistance and verify every citation.' }
    ]
  },
  'genspark': {
    name: 'Genspark',
    url: 'https://www.genspark.ai',
    overview: 'Genspark is a service for research tasks. AI research and agent platform for exploring topics and compiling information. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Multi-step research.',
    workflow: ['Enter a focused topic, question or document and define what evidence you need.', 'Inspect original papers, links or references and compare evidence rather than relying on summaries.', 'Verify important claims, record sources you checked and follow relevant citation rules.'],
    strengths: ['Helps organize information discovery', 'Supports document- or web-based research', 'Useful for finding material that needs verification'],
    questions: [
      { question: 'Can I rely on research summaries?', answer: 'Use summaries as a starting point, not as a substitute for original sources. Verify authors, dates, methods and evidence.' },
      { question: 'Is every result peer reviewed?', answer: 'Coverage varies. Check publication type, venue, date and source quality.' },
      { question: 'Can I use it for academic work?', answer: 'Follow institutional rules for AI assistance and verify every citation.' }
    ]
  },
  'opus-clip': {
    name: 'Opus Clip',
    url: 'https://www.opus.pro',
    overview: 'Opus Clip is a service for video & animation tasks. Video repurposing platform for turning longer videos into shorter social clips. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Short-form video clips.',
    workflow: ['Prepare a script, source clip or clear creative brief and choose the relevant video workflow.', 'Generate a short draft and review pacing, captions, visual consistency and audio.', 'Check export quality and rights for footage, music, voices and generated media.'],
    strengths: ['Supports video creation or repurposing', 'Can shorten parts of editing workflows', 'Useful for social and explainer content'],
    questions: [
      { question: 'Can it make a finished video automatically?', answer: 'It may create drafts, but final videos often need manual timing, sound, captions and quality checks.' },
      { question: 'Can I monetize the output?', answer: 'Check rights for generated clips, source media, music, avatars and voices.' },
      { question: 'Are exports unlimited?', answer: 'Credits, length, resolution and watermark rules may depend on your plan.' }
    ]
  },
  'captions': {
    name: 'Captions',
    url: 'https://www.captions.ai',
    overview: 'Captions is a service for video & animation tasks. Video creation and editing app with tools for captions and creator workflows. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Creator video editing.',
    workflow: ['Prepare a script, source clip or clear creative brief and choose the relevant video workflow.', 'Generate a short draft and review pacing, captions, visual consistency and audio.', 'Check export quality and rights for footage, music, voices and generated media.'],
    strengths: ['Supports video creation or repurposing', 'Can shorten parts of editing workflows', 'Useful for social and explainer content'],
    questions: [
      { question: 'Can it make a finished video automatically?', answer: 'It may create drafts, but final videos often need manual timing, sound, captions and quality checks.' },
      { question: 'Can I monetize the output?', answer: 'Check rights for generated clips, source media, music, avatars and voices.' },
      { question: 'Are exports unlimited?', answer: 'Credits, length, resolution and watermark rules may depend on your plan.' }
    ]
  },
  'invideo-ai': {
    name: 'InVideo AI',
    url: 'https://invideo.io',
    overview: 'InVideo AI is a service for video & animation tasks. Video creation platform that turns scripts and prompts into editable video drafts. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Marketing and explainer videos.',
    workflow: ['Prepare a script, source clip or clear creative brief and choose the relevant video workflow.', 'Generate a short draft and review pacing, captions, visual consistency and audio.', 'Check export quality and rights for footage, music, voices and generated media.'],
    strengths: ['Supports video creation or repurposing', 'Can shorten parts of editing workflows', 'Useful for social and explainer content'],
    questions: [
      { question: 'Can it make a finished video automatically?', answer: 'It may create drafts, but final videos often need manual timing, sound, captions and quality checks.' },
      { question: 'Can I monetize the output?', answer: 'Check rights for generated clips, source media, music, avatars and voices.' },
      { question: 'Are exports unlimited?', answer: 'Credits, length, resolution and watermark rules may depend on your plan.' }
    ]
  },
  'fliki': {
    name: 'Fliki',
    url: 'https://fliki.ai',
    overview: 'Fliki is a service for video & animation tasks. Text-to-video and text-to-speech platform for narrated visual content. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Narrated videos.',
    workflow: ['Prepare a script, source clip or clear creative brief and choose the relevant video workflow.', 'Generate a short draft and review pacing, captions, visual consistency and audio.', 'Check export quality and rights for footage, music, voices and generated media.'],
    strengths: ['Supports video creation or repurposing', 'Can shorten parts of editing workflows', 'Useful for social and explainer content'],
    questions: [
      { question: 'Can it make a finished video automatically?', answer: 'It may create drafts, but final videos often need manual timing, sound, captions and quality checks.' },
      { question: 'Can I monetize the output?', answer: 'Check rights for generated clips, source media, music, avatars and voices.' },
      { question: 'Are exports unlimited?', answer: 'Credits, length, resolution and watermark rules may depend on your plan.' }
    ]
  },
  'd-id': {
    name: 'D-ID',
    url: 'https://www.d-id.com',
    overview: 'D-ID is a service for video & animation tasks. Creates talking-avatar videos and visual communication content. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Avatar explainers.',
    workflow: ['Prepare a script, source clip or clear creative brief and choose the relevant video workflow.', 'Generate a short draft and review pacing, captions, visual consistency and audio.', 'Check export quality and rights for footage, music, voices and generated media.'],
    strengths: ['Supports video creation or repurposing', 'Can shorten parts of editing workflows', 'Useful for social and explainer content'],
    questions: [
      { question: 'Can it make a finished video automatically?', answer: 'It may create drafts, but final videos often need manual timing, sound, captions and quality checks.' },
      { question: 'Can I monetize the output?', answer: 'Check rights for generated clips, source media, music, avatars and voices.' },
      { question: 'Are exports unlimited?', answer: 'Credits, length, resolution and watermark rules may depend on your plan.' }
    ]
  },
  'adobe-podcast': {
    name: 'Adobe Podcast',
    url: 'https://podcast.adobe.com',
    overview: 'Adobe Podcast is a service for voice & audio tasks. Audio platform with tools for enhancing speech recordings and podcast content. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Speech cleanup.',
    workflow: ['Prepare audio you have permission to use and choose the relevant processing task.', 'Preview the output and listen for artifacts, timing issues and speech clarity.', 'Export in the required format and check usage rights before commercial use.'],
    strengths: ['Offers focused audio processing', 'Useful for preparing recordings', 'Can support podcast and creator workflows'],
    questions: [
      { question: 'Can I use processed audio commercially?', answer: 'Check provider terms and rights for the original recording, music and generated voices.' },
      { question: 'Will enhancement be perfect?', answer: 'No. Listen for artifacts and compare the result with the original.' },
      { question: 'Are there upload limits?', answer: 'File size, duration, formats and processing limits vary by provider and plan.' }
    ]
  },
  'lalal-ai': {
    name: 'LALAL.AI',
    url: 'https://www.lalal.ai',
    overview: 'LALAL.AI is a service for voice & audio tasks. Audio processing service for separating vocals and instruments into stems. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Audio stem separation.',
    workflow: ['Prepare audio you have permission to use and choose the relevant processing task.', 'Preview the output and listen for artifacts, timing issues and speech clarity.', 'Export in the required format and check usage rights before commercial use.'],
    strengths: ['Offers focused audio processing', 'Useful for preparing recordings', 'Can support podcast and creator workflows'],
    questions: [
      { question: 'Can I use processed audio commercially?', answer: 'Check provider terms and rights for the original recording, music and generated voices.' },
      { question: 'Will enhancement be perfect?', answer: 'No. Listen for artifacts and compare the result with the original.' },
      { question: 'Are there upload limits?', answer: 'File size, duration, formats and processing limits vary by provider and plan.' }
    ]
  },
  'soundraw': {
    name: 'Soundraw',
    url: 'https://soundraw.io',
    overview: 'Soundraw is a service for voice & audio tasks. AI music platform for generating and customizing music for creative projects. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Background music.',
    workflow: ['Prepare audio you have permission to use and choose the relevant processing task.', 'Preview the output and listen for artifacts, timing issues and speech clarity.', 'Export in the required format and check usage rights before commercial use.'],
    strengths: ['Offers focused audio processing', 'Useful for preparing recordings', 'Can support podcast and creator workflows'],
    questions: [
      { question: 'Can I use processed audio commercially?', answer: 'Check provider terms and rights for the original recording, music and generated voices.' },
      { question: 'Will enhancement be perfect?', answer: 'No. Listen for artifacts and compare the result with the original.' },
      { question: 'Are there upload limits?', answer: 'File size, duration, formats and processing limits vary by provider and plan.' }
    ]
  },
  'beatoven-ai': {
    name: 'Beatoven.ai',
    url: 'https://www.beatoven.ai',
    overview: 'Beatoven.ai is a service for voice & audio tasks. Generates background scores for videos, podcasts and other media. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Podcast and video scores.',
    workflow: ['Prepare audio you have permission to use and choose the relevant processing task.', 'Preview the output and listen for artifacts, timing issues and speech clarity.', 'Export in the required format and check usage rights before commercial use.'],
    strengths: ['Offers focused audio processing', 'Useful for preparing recordings', 'Can support podcast and creator workflows'],
    questions: [
      { question: 'Can I use processed audio commercially?', answer: 'Check provider terms and rights for the original recording, music and generated voices.' },
      { question: 'Will enhancement be perfect?', answer: 'No. Listen for artifacts and compare the result with the original.' },
      { question: 'Are there upload limits?', answer: 'File size, duration, formats and processing limits vary by provider and plan.' }
    ]
  },
  'julius-ai': {
    name: 'Julius AI',
    url: 'https://julius.ai',
    overview: 'Julius AI is a service for data & analytics tasks. AI data assistant for exploring datasets, analytical questions and visualizations. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Spreadsheet analysis.',
    workflow: ['Prepare a clean dataset and remove personal or confidential fields that are unnecessary.', 'Ask a specific analytical question and inspect calculations, filters, labels and assumptions.', 'Compare figures with source data and document limitations before drawing conclusions.'],
    strengths: ['Makes data exploration conversational', 'Can help create charts and summaries', 'Useful for investigating datasets'],
    questions: [
      { question: 'Are AI calculations always correct?', answer: 'No. Verify formulas, filters, units and totals against source data.' },
      { question: 'Can I upload company data?', answer: 'Only after reviewing privacy, retention, access controls and organizational policy.' },
      { question: 'Can charts prove causation?', answer: 'No. Check sample size, missing values, bias and alternative explanations.' }
    ]
  },
  'chatbase': {
    name: 'Chatbase',
    url: 'https://www.chatbase.co',
    overview: 'Chatbase is a service for customer support tasks. Builds AI chat assistants using business content and connected knowledge sources. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Website support bots.',
    workflow: ['Define which support questions the assistant should handle and gather approved help content.', 'Configure knowledge sources and escalation paths, then test common questions and edge cases.', 'Review accuracy and tone, provide human escalation and monitor responses for errors.'],
    strengths: ['Supports responses to common questions', 'Can connect answers to approved knowledge', 'Useful with human oversight'],
    questions: [
      { question: 'Can it answer every customer question?', answer: 'No. Keep its knowledge base current and provide a clear route to a human agent.' },
      { question: 'Can it access customer information?', answer: 'Only configure necessary and authorized permissions, after reviewing privacy and security.' },
      { question: 'Should support be fully automated?', answer: 'Use human review for sensitive or unusual cases and monitor automated responses.' }
    ]
  },
  'tidio-ai': {
    name: 'Tidio AI',
    url: 'https://www.tidio.com',
    overview: 'Tidio AI is a service for customer support tasks. Customer service platform with AI-assisted chat and support automation. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Customer support chat.',
    workflow: ['Define which support questions the assistant should handle and gather approved help content.', 'Configure knowledge sources and escalation paths, then test common questions and edge cases.', 'Review accuracy and tone, provide human escalation and monitor responses for errors.'],
    strengths: ['Supports responses to common questions', 'Can connect answers to approved knowledge', 'Useful with human oversight'],
    questions: [
      { question: 'Can it answer every customer question?', answer: 'No. Keep its knowledge base current and provide a clear route to a human agent.' },
      { question: 'Can it access customer information?', answer: 'Only configure necessary and authorized permissions, after reviewing privacy and security.' },
      { question: 'Should support be fully automated?', answer: 'Use human review for sensitive or unusual cases and monitor automated responses.' }
    ]
  },
  'photoroom': {
    name: 'Photoroom',
    url: 'https://www.photoroom.com',
    overview: 'Photoroom is a service for design tasks. Image editing platform with AI tools for product photos, backgrounds and marketing visuals. This guide explains practical ways to evaluate it and what to check before using its output.',
    bestFor: 'Product photography.',
    workflow: ['Describe the audience, goal, dimensions and visual direction for the design or interface.', 'Refine layout, typography, contrast, responsive behavior and brand consistency.', 'Check usability and asset permissions before exporting or publishing.'],
    strengths: ['Supports visual or interface prototyping', 'Helps explore different design directions', 'Useful for preparing assets and early concepts'],
    questions: [
      { question: 'Can it replace a professional designer?', answer: 'It can speed up drafts, but final work needs human review for accessibility, usability and brand fit.' },
      { question: 'Can I publish generated assets?', answer: 'Review service terms, asset licenses, trademark restrictions and source-image permissions.' },
      { question: 'Does it support teams?', answer: 'Collaboration and export features depend on product and plan.' }
    ]
  }
};


type PracticalExample = { task: string; prompt: string; review: string };

function getPracticalExample(slug: string): PracticalExample {
  const examples: Record<string, PracticalExample> = {
    chatgpt: { task: 'Turn rough notes into a clear one-page project plan', prompt: 'Act as a project-planning assistant. Turn these notes into a one-page plan with a goal, tasks in priority order, realistic milestones, risks and unanswered questions. Do not invent details; mark anything I need to confirm. Notes: [paste non-sensitive notes]', review: 'Check dates, assumptions and every factual claim. Replace generic suggestions with decisions that fit your actual project.' },
    'google-gemini': { task: 'Plan a weekend itinerary around your interests', prompt: 'Build a two-day itinerary for [destination] focused on [interests]. Group nearby activities, include a relaxed pace and identify details that need current verification, such as opening hours and transport.', review: 'Verify opening hours, travel times, ticket requirements and local conditions before making bookings.' },
    claude: { task: 'Review a long draft for structure and clarity', prompt: 'Review the draft below for its main argument, missing context, repetition and unclear passages. First diagnose the issues, then suggest a revised outline. Preserve my meaning and do not add unsupported facts. Draft: [paste text]', review: 'Compare the proposed outline with the original and ensure important nuance, names and figures have not been lost.' },
    perplexity: { task: 'Explore a topic and build a source checklist', prompt: 'Research [topic]. Separate established facts from disputed or uncertain claims. Give me primary sources to read first, publication dates and specific questions each source can help answer.', review: 'Open the cited sources yourself. Confirm that each source exists, is relevant and actually supports the statement.' },
    notebooklm: { task: 'Study a set of class or work documents', prompt: 'Using only the sources in this notebook, create a study guide with key terms, a concise summary, five review questions and references to the source sections. Say when the sources do not contain an answer.', review: 'Follow the source references and check that the guide has not confused separate documents or omitted important qualifications.' },
    canva: { task: 'Create a consistent social campaign', prompt: 'Help me plan a three-post social campaign for [business or project] aimed at [audience]. Suggest one message per post, a visual direction, a clear call to action and a consistent color and typography approach.', review: 'Check text legibility on mobile, brand consistency, image permissions and the dimensions required by each platform.' },
    'adobe-firefly': { task: 'Develop a visual concept for a campaign', prompt: 'Create a visual concept for [purpose]. Subject: [subject]. Setting: [setting]. Composition: [layout]. Mood and lighting: [description]. Leave clear space for headline text and avoid logos or recognizable copyrighted characters.', review: 'Inspect details for visual artifacts and confirm the applicable usage terms and permissions before commercial use.' },
    'leonardo-ai': { task: 'Explore variations of a product or character concept', prompt: 'Generate a concept image of [subject] for [audience/use]. Specify the viewpoint, background, lighting, palette and aspect ratio. Keep the subject consistent and avoid text, logos and extra objects.', review: 'Check anatomy, object details, consistency across variations and rights for any source images or generated output.' },
    capcut: { task: 'Edit a short vertical explainer video', prompt: 'Create an edit outline for a 30-second vertical explainer about [topic]. Break it into a hook, three concise points and a closing call to action. Suggest captions and b-roll for each section.', review: 'Watch the export with sound off and on. Correct captions, check music rights and confirm that key text stays inside safe areas.' },
    runway: { task: 'Storyboard a short visual sequence', prompt: 'Create a four-shot storyboard for a 15-second video about [idea]. For each shot describe subject, camera movement, action, lighting and transition. Keep the same subject and visual style throughout.', review: 'Review motion, continuity, unwanted changes and artifacts frame by frame; confirm source-media and output rights.' },
    grammarly: { task: 'Proofread a professional message without changing its meaning', prompt: 'Review this message for grammar, clarity and tone. Show the original issue and suggested edit, explain any change that could affect meaning, and keep the voice natural. Text: [paste message]', review: 'Accept only edits that preserve your intended meaning. Double-check names, figures, specialist terms and sensitive wording.' },
    'deepl-write': { task: 'Make a paragraph clearer and more natural', prompt: 'Improve the clarity and flow of this paragraph for [audience]. Keep the meaning, facts and level of formality unchanged. Provide two alternatives and explain the difference. Text: [paste paragraph]', review: 'Compare both versions with the original so that important meaning, nuance and technical wording remain accurate.' },
    elevenlabs: { task: 'Prepare narration for a short tutorial', prompt: 'Format this tutorial script for spoken narration. Use short sentences, natural pauses and clear pronunciation notes for unusual names. Do not change the factual content. Script: [paste script]', review: 'Listen to the full recording, correct pronunciation and pacing, and confirm you have permission for the selected voice and script.' },
    suno: { task: 'Develop an original music brief', prompt: 'Create an original instrumental music brief for [use]. Describe mood, tempo range, instrumentation, energy changes and ending. Avoid naming or imitating a specific artist or existing song.', review: 'Listen for unwanted similarities, review the plan-specific usage terms and keep records of the prompt and generation date.' },
    'github-copilot': { task: 'Understand an unfamiliar function before editing it', prompt: 'Explain what this function does, its inputs and outputs, edge cases and possible failure modes. Do not change the code yet. Then suggest tests that would verify its behavior. Code: [paste code]', review: 'Run tests, inspect the surrounding project context and review security, dependencies and licensing before accepting code suggestions.' },
    cursor: { task: 'Plan a small, contained code change', prompt: 'Before editing, identify the files likely involved in [change]. Explain the current behavior, proposed change, risks and tests. Make the smallest change that meets the requirement and summarize the files changed.', review: 'Inspect the diff, run the project checks and test the affected flow. Do not accept broad changes without understanding them.' },
    'notion-ai': { task: 'Turn meeting notes into trackable actions', prompt: 'Organize these meeting notes into decisions, action items, owners, due dates and unresolved questions. If an owner or date is missing, label it as unassigned rather than guessing. Notes: [paste notes]', review: 'Confirm owners and deadlines with participants and check access permissions before sharing the workspace page.' },
    'microsoft-copilot': { task: 'Turn a work brief into a meeting-ready summary', prompt: 'Using the information I provide, create a concise work brief with the objective, key points, decisions needed and follow-up actions. Separate facts from assumptions and flag missing information. Brief: [paste non-confidential text]', review: 'Check names, figures, source references and any claims before sharing. Confirm that connected Microsoft 365 data is appropriate to use.' },
    'meta-ai': { task: 'Brainstorm ideas for a community event', prompt: 'Suggest 10 practical ideas for a [type of event] for [audience] in [location]. Group ideas by budget and effort, then shortlist three with materials and planning steps. Do not invent local venue availability.', review: 'Check local rules, costs, venue details and accessibility. Treat suggestions as starting points, not confirmed arrangements.' },
    grok: { task: 'Compare perspectives on a developing topic', prompt: 'Explain the main viewpoints about [current topic]. Separate confirmed information, attributed opinions and unverified claims. Include dates and links to original sources where available, and identify what remains uncertain.', review: 'Open original sources, check publication times and corroborate breaking claims independently before repeating them.' },
    'mistral-le-chat': { task: 'Create a structured analysis from a project brief', prompt: 'Analyze this project brief. Return the goal, constraints, stakeholders, risks, open questions and a prioritized next-step plan. Do not fill gaps with guesses. Brief: [paste non-sensitive brief]', review: 'Confirm assumptions with the project owner and verify technical or factual recommendations before acting.' },
    deepseek: { task: 'Work through a coding or logic problem', prompt: 'Help solve this [language or subject] problem. Explain the approach, show a small worked example, identify edge cases and propose tests. If information is missing, ask instead of assuming. Problem: [describe task]', review: 'Test the reasoning with independent examples. For code, run tests and review security, dependencies and performance.' },
    poe: { task: 'Compare two assistant responses to the same task', prompt: 'I want to compare approaches to [task]. Give me a neutral evaluation checklist covering accuracy, completeness, clarity, source quality, privacy and usefulness. Suggest one identical test prompt I can give to two assistants.', review: 'Use the same inputs and criteria for each bot. Check provider identity, data handling and any usage limits before sharing information.' },
    elicit: { task: 'Start a focused literature review', prompt: 'For the research question [question], identify relevant academic studies and summarize each study’s objective, method, sample, main finding and limitations. Distinguish direct evidence from interpretation and do not invent paper details.', review: 'Read the original papers, verify bibliographic details and assess study quality, sample size and publication date.' },
    consensus: { task: 'Explore what research says about a focused question', prompt: 'What does peer-reviewed research say about [specific question]? Summarize areas of agreement and disagreement, identify the type of evidence and link to the underlying studies. Note when evidence is limited.', review: 'Read the cited studies and check their methods, populations and limitations. A summary is not a substitute for evaluating the evidence.' },
    scite: { task: 'Check how a paper is discussed by later research', prompt: 'Help me evaluate the citation context for [paper title or DOI]. Explain what supporting, contrasting or mentioning citations mean, and list the specific citing papers I should inspect.', review: 'Read the citing passages in context. Citation labels do not by themselves establish whether a paper is reliable or whether a claim is true.' },
    researchrabbit: { task: 'Expand a reading list from one relevant paper', prompt: 'Starting with this paper [title or DOI], help me map related research questions, authors and connected papers. Suggest a reading order from foundational work to recent studies.', review: 'Check that suggested papers are genuinely relevant, read abstracts and full texts where possible, and avoid treating citation connections as proof of quality.' },
    'semantic-scholar': { task: 'Build a shortlist of papers for a research topic', prompt: 'Find scholarly papers about [topic] published between [year range]. Prioritize directly relevant studies and provide each title, authors, year, research question and a short reason it belongs on the reading list.', review: 'Verify each paper on its publisher or repository page. Check publication status, date, methodology and whether the paper addresses your exact question.' },
    ideogram: { task: 'Create a poster concept with readable headline text', prompt: 'Design a poster concept for [event or offer]. Include the exact headline “[headline]”, a short supporting line, one clear focal image, a [color palette] palette and portrait layout. Keep the composition uncluttered.', review: 'Zoom in to check spelling and letter shapes. Confirm dates, event details, contrast, layout and rights before publishing.' },
    midjourney: { task: 'Develop a consistent visual direction for a campaign', prompt: 'Create a visual direction for [campaign subject]. Describe the subject, framing, environment, lighting, color palette, mood and aspect ratio. Produce three variations that keep the same core subject while changing composition.', review: 'Review anatomy, objects, composition and consistency. Check current subscription terms, image rights and trademark restrictions before commercial use.' },
    recraft: { task: 'Create a small matching icon set', prompt: 'Develop a set of five simple icons for [product or service]. Use a consistent [outline or filled] style, matching stroke weight, limited palette and transparent background. Describe each icon so the set feels cohesive.', review: 'Check visual consistency at small sizes, clarity, accessibility and export format. Review licensing before using assets in a brand or product.' },
    krea: { task: 'Explore and refine a visual concept', prompt: 'Create a visual concept for [subject and purpose]. Start with a clear composition, then suggest three controlled refinements to improve [lighting, texture or color] without changing the main subject.', review: 'Compare iterations against the original brief and inspect fine details for artifacts. Check source-image permissions and output terms.' },
    playground: { task: 'Prepare a set of coordinated marketing graphics', prompt: 'Plan three related graphics for [campaign] aimed at [audience]. Keep a consistent visual identity, but give each graphic a different focal message and composition. Specify dimensions and text placement.', review: 'Check that the graphics are distinct, readable on mobile and consistent with brand guidelines. Verify asset rights and export settings.' },
    pika: { task: 'Animate a still image into a short scene', prompt: 'Create a short motion concept from this image of [subject]. Keep the subject’s appearance stable. Describe one simple action, camera movement, background behavior and a natural ending; avoid adding extra objects.', review: 'Inspect the clip for subject drift, distorted movement, flicker and unwanted additions. Confirm rights to the source image and generated video.' },
    'luma-dream-machine': { task: 'Turn a scene description into a short video shot', prompt: 'Create a cinematic shot of [subject] in [setting]. Describe the subject’s action, camera movement, lighting, atmosphere and shot duration. Keep the scene physically plausible and avoid abrupt changes.', review: 'Check motion continuity, object permanence, scene details and artifacts. Review current generation limits and usage terms.' },
    'kling-ai': { task: 'Plan a controlled image-to-video movement', prompt: 'Animate this image with one clear action: [action]. Keep the camera [static or specified movement], preserve the subject’s identity and clothing, and keep the background stable. Avoid scene cuts or new objects.', review: 'Watch the full clip for identity changes, inconsistent motion, extra limbs or objects and background warping. Confirm source-media permissions.' },
    descript: { task: 'Edit an interview into a concise highlight', prompt: 'From this interview transcript, identify a coherent 60-second highlight about [topic]. Preserve the speaker’s meaning, mark exact in and out points, suggest a short title and identify any edits that could change context.', review: 'Listen and watch the final edit, compare every cut with the original, verify captions and ensure the excerpt does not misrepresent the speaker.' },
    zapier: { task: 'Design a safe first automation', prompt: 'Design a simple workflow that moves [trigger information] from [app A] to [app B]. List the trigger, each action, required fields, duplicate prevention, failure alerts and a safe test using sample data.', review: 'Test with sample records, check permissions and duplicate handling, and monitor failures before enabling the workflow for live data.' }
  };
  if (examples[slug]) return examples[slug];
  const lower = slug.toLowerCase();
  if (/image|photo|design|art|visual|logo/.test(lower)) return { task: 'Create and refine a visual concept', prompt: 'Describe a visual for [purpose] and [audience]. Specify the subject, composition, style, color palette, dimensions and what must be excluded. Generate a draft, then refine one issue at a time.', review: 'Inspect visual details, accessibility, source-image permissions, trademarks and the provider’s current usage terms.' };
  if (/video|avatar|animat/.test(lower)) return { task: 'Plan a short video draft', prompt: 'Create a 30-second video outline about [topic] for [audience], with a hook, three scenes, narration, captions and a closing action. Keep the visual style consistent.', review: 'Check pacing, captions, visual consistency, audio quality and rights for all media, voices and music.' };
  if (/audio|voice|music|speech|podcast/.test(lower)) return { task: 'Prepare a clean audio production brief', prompt: 'Prepare an audio brief for [purpose] and [audience]. Specify duration, tone, structure, pronunciation notes and the intended output format.', review: 'Listen for artifacts and pronunciation errors, and confirm consent and commercial-use permissions for voices and source audio.' };
  if (/code|dev|program|api|model|local/.test(lower)) return { task: 'Evaluate a small development task', prompt: 'Explain how to approach [development task]. List assumptions, a minimal implementation plan, edge cases and tests. Ask before making destructive changes.', review: 'Test generated code, inspect dependencies and permissions, and never place secrets or production credentials in prompts.' };
  if (/research|paper|scholar|learn|study/.test(lower)) return { task: 'Build a focused research question', prompt: 'Help investigate [topic]. Break it into answerable questions, identify primary sources to seek and distinguish evidence from assumptions. Do not invent citations.', review: 'Read original sources, check dates and methodology, and distinguish correlation from causation.' };
  if (/write|grammar|text|copy|content/.test(lower)) return { task: 'Improve a draft for a specific audience', prompt: 'Edit this draft for [audience] and [purpose]. Improve clarity and structure while preserving facts and meaning. List any claims that need evidence. Draft: [paste text]', review: 'Check facts, tone, originality and whether the edited version still says what you intended.' };
  return { task: 'Test the tool on one real, low-risk task', prompt: 'I want to use this tool for [specific task]. Explain a practical first attempt, what information you need, what output I should expect and how I can check the result. Ask questions instead of guessing.', review: 'Compare the result with your original requirements, verify important details and check privacy, export and usage limits before relying on it.' };
}

export function AIToolGuide() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);
  const slug = segments[segments.length - 1] ?? '';
  const guide = GUIDES[slug];
  const name = guide?.name ?? (slug === 'chatgpt' ? 'ChatGPT' : slug === 'google-gemini' ? 'Google Gemini' : slug === 'adobe-firefly' ? 'Adobe Firefly' : slug === 'github-copilot' ? 'GitHub Copilot' : slug === 'deepl-write' ? 'DeepL Write' : slug === 'notion-ai' ? 'Notion AI' : slug === 'leonardo-ai' ? 'Leonardo AI' : slug === 'elevenlabs' ? 'ElevenLabs' : slug.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ') );

  const practicalExample = guide ? getPracticalExample(slug) : null;

  useDocumentMeta({
    title: guide ? `${name} AI Tool Guide: Uses and How to Get Started` : 'AI Tool Guide',
    description: guide?.overview ?? 'Explore HABARI AI tool guides to learn what each service does, how to get started and what to check before using it.',
  });

  if (!guide) {
    return <div className="space-y-3"><h2 className="text-xl font-bold text-slate-900">AI tool guide</h2><p className="text-slate-600">This guide could not be found. Return to Tool Finder and choose an AI tool from the list.</p></div>;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6">
      <header className="relative isolate overflow-hidden rounded-3xl bg-[#0b1020] p-7 text-white shadow-xl shadow-indigo-950/10 sm:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_8%_0%,rgba(99,102,241,0.34),transparent_48%),radial-gradient(ellipse_at_95%_90%,rgba(34,211,238,0.16),transparent_36%)]" />
        <p className="inline-flex rounded-full border border-cyan-200/20 bg-white/[0.07] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-100">HABARI AI GUIDE</p>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">{name}</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-300">{guide.bestFor}</p>
      </header>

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


      {practicalExample && (
        <section className="rounded-2xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-violet-50 p-6 sm:p-7">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-cyan-800"><Lightbulb className="h-4 w-4" /> Put it into practice</div>
          <h2 className="mt-3 text-xl font-bold text-slate-950">{practicalExample.task}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Use this as a starting point. Replace the bracketed details with your own task and keep private or confidential information out of the prompt.</p>
          <div className="mt-4 rounded-xl border border-white bg-white/90 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Example prompt</p>
            <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-800">{practicalExample.prompt}</p>
          </div>
          <div className="mt-4">
            <h3 className="font-bold text-slate-900">How to judge the result</h3>
            <p className="mt-1 text-sm leading-6 text-slate-700">{practicalExample.review}</p>
          </div>
        </section>
      )}

      <section>
        <h2 className="text-xl font-bold text-slate-900">Key features and uses</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {guide.strengths.map((strength) => <li key={strength} className="flex items-start gap-2 rounded-xl bg-slate-50 p-4 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />{strength}</li>)}
        </ul>
      </section>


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
