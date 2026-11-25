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
  }
};

export function AIToolGuide() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);
  const slug = segments[segments.length - 1] ?? '';
  const guide = GUIDES[slug];
  const name = guide?.name ?? (slug === 'chatgpt' ? 'ChatGPT' : slug === 'google-gemini' ? 'Google Gemini' : slug === 'adobe-firefly' ? 'Adobe Firefly' : slug === 'github-copilot' ? 'GitHub Copilot' : slug === 'deepl-write' ? 'DeepL Write' : slug === 'notion-ai' ? 'Notion AI' : slug === 'leonardo-ai' ? 'Leonardo AI' : slug === 'elevenlabs' ? 'ElevenLabs' : slug.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ') );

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
