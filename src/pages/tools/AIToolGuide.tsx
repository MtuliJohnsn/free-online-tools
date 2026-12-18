import { useState } from 'react';
import { EditorialWorksheet } from '@/components/EditorialWorksheet';
import { CopyButton } from '@/components/ui/CopyButton';
import { guideNavigation } from '@/data/guideNavigation';
import { REVIEWED_WORKFLOWS } from '@/data/reviewedAIWorkflows';
import { LEARNING_GUIDE_INDEX } from '@/data/learningGuideIndex';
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
  accessNotes?: string;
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
    name: 'Mistral Vibe (formerly Le Chat)',
    url: 'https://chat.mistral.ai',
    overview: 'Mistral Vibe, formerly Le Chat, offers a unified chat and productivity experience for migrated accounts. Learn to check a source-based answer and verify current features and migration details.',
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
    overview: "Elicit is an AI research assistant for finding academic papers and organizing evidence. It can search scholarly literature, summarize papers, answer questions using available full text and help build structured tables for a research question. It is most useful for narrowing a reading list and extracting details that you then verify in the original studies.",
    bestFor: "Finding relevant studies, comparing paper details and preparing an initial evidence table for a literature review.",
    accessNotes: "Elicit's current Basic plan is free and includes broad paper search, paper summaries and chat with papers when full text is available. Use of Research Agent and Research Reports is limited on the free plan; higher usage, exports and systematic-review workflows are paid features. Limits and plan details can change, so check the plan shown in your account before starting a large review.",
    workflow: ["Turn your topic into a focused, answerable research question. Decide which population, intervention or subject, comparison and outcomes matter before searching.","Search for papers, then use a table to extract comparable details such as study design, sample, measures, findings and limitations. Add your own PDFs only when you have permission to use them.","Open the original papers and verify every extracted value, quotation and citation. Record missing information as not reported rather than allowing a summary to fill the gap."],
    strengths: ["Searches a large academic-paper collection and helps narrow a topic into a reading list","Summarizes available papers and supports question-and-answer work against source material","Structured extraction tables can make study characteristics easier to compare"],
    questions: [{"question":"Can Elicit replace a systematic literature review?","answer":"No. It can assist with discovery and screening, but a defensible systematic review still needs a documented search strategy, explicit inclusion criteria, human screening and verification of extracted data."},{"question":"What can I do on the free plan?","answer":"The current Basic plan includes paper search, paper summaries and chat with papers where full text is available. Research Agent and Research Report usage is limited; check the current plan page for exact limits."},{"question":"Does Elicit have full text for every paper?","answer":"No. Full-text access depends on what is available to Elicit and the rights or access you have. Some records provide metadata or abstracts only; use your library or publisher access when needed."},{"question":"Can I cite an Elicit summary?","answer":"Cite the original paper you have checked, not the AI summary. Confirm authors, title, publication details and the exact finding in the source."}],

  },
  'consensus': {
    name: 'Consensus',
    url: 'https://consensus.app',
    overview: "Consensus is an academic search and synthesis tool built around questions that can be investigated in published research. It helps find relevant papers, summarize findings across studies and show where evidence appears to agree or differ. Its answers are starting points for reading the cited studies, not a substitute for evaluating their methods.",
    bestFor: "Quickly exploring what published research says about a focused question and locating papers to read in more depth.",
    accessNotes: "Consensus offers a free tier with limited usage. Its current help documentation lists 30 included API/MCP calls per month on the free plan; that allowance is shared across supported connected tools. Limits for the main website and individual features may differ, so check your account's usage dashboard before planning a large review.",
    workflow: ["Write a narrow question that names the topic and, where relevant, the population, intervention or outcome. A yes-or-no question can be useful when you want to inspect the tool's evidence-agreement summary.","Review the papers behind the answer. Compare study type, population, sample size, outcome measures and publication date instead of relying only on a headline or aggregate indicator.","Open the cited studies, note disagreements and limitations, and separate what the research measured from what you are inferring. Save the original papers you actually read."],
    strengths: ["Searches academic literature using natural-language research questions","Can summarize and compare findings across multiple studies with citations","Helps surface areas of agreement, disagreement and unanswered questions"],
    questions: [{"question":"Does Consensus prove that scientists agree?","answer":"No. An agreement indicator is a navigation aid based on the papers found and how the question is framed. Inspect the studies, their quality and the range of evidence before describing a consensus."},{"question":"Can I use Consensus for free?","answer":"Yes, a free tier is available with limits. The current help page lists 30 API/MCP calls per month for free accounts; website features and limits should be checked in your account."},{"question":"Are all papers returned by Consensus peer reviewed?","answer":"Do not assume that. Check each record's publication type, journal or venue, date and status, and distinguish preprints from peer-reviewed articles."},{"question":"Can Consensus replace reading research papers?","answer":"No. Use its summaries to find relevant work, then read the methods, results and limitations in the original papers before relying on a finding."}],

  },
  'scite': {
    name: 'Scite',
    url: 'https://scite.ai',
    overview: "Scite is a research platform that helps readers examine how scholarly papers are cited by later publications. Its Smart Citations show citation statements and classify whether a later paper appears to support, contrast with or simply mention an earlier work. This adds context to citation counts, but the labels are not a verdict on a paper's overall quality.",
    bestFor: "Checking how a study has been discussed by later research, investigating contrasting findings and reviewing references before citing a paper.",
    accessNotes: "Scite's current pricing page advertises a seven-day trial for its paid platform and lists paid Basic and Pro plans. Do not assume that the full Assistant, Search, Smart Citation reports or collection features remain free after a trial. Check the checkout terms and cancel before the trial ends if you do not want a paid subscription.",
    workflow: ["Search for a paper by title, DOI or research topic. Open its citation report and look beyond the total citation count.","Read the citation statements and their surrounding passages. Note whether later papers support, contrast with or merely mention the original finding, and check the year and type of citing publication.","Open the citing papers and inspect their methods and context. If checking a manuscript, review flagged references and confirm any retraction or editorial notice with the publisher."],
    strengths: ["Smart Citations add context to how later papers refer to a study","Citation statements can help locate supporting and contrasting evidence","Reports, collections and reference-check workflows support literature monitoring"],
    questions: [{"question":"Does a supporting citation mean a paper is correct?","answer":"No. It only describes the context of a later citation. Read the citing passage and both papers; several supporting citations do not establish that a result is reliable."},{"question":"Is Scite free?","answer":"The current pricing page promotes a seven-day trial and paid subscriptions. Check the exact trial and renewal terms before entering payment details."},{"question":"Can Scite identify contradictory research?","answer":"It can surface citation statements classified as contrasting, which can help you find debate or replication issues. You still need to read the papers and judge whether they address comparable questions."},{"question":"Should I use citation counts to rank research quality?","answer":"No. Citation counts and classifications are context clues, not quality scores. Consider study design, methods, sample, publication status and independent replication."}],

  },
  'researchrabbit': {
    name: 'ResearchRabbit',
    url: 'https://www.researchrabbit.ai',
    overview: "ResearchRabbit is a literature-discovery tool that maps connections between academic papers and authors. Starting from one or more relevant papers, you can explore related work, build collections and share a reading list. It is especially useful for citation chasing after you have found a strong starting paper.",
    bestFor: "Expanding a reading list, following citation connections and organizing papers around a research topic.",
    accessNotes: "ResearchRabbit's current Free Forever tier includes unlimited searches and collections, sharing, and up to 50 seed papers. The paid ResearchRabbit+ tier adds larger seed sets, advanced filters, multiple projects and alerts. The free tier currently keeps search history for a limited period, so save important papers to a collection.",
    workflow: ["Begin with one or two papers that are genuinely relevant to your question. Add them as seed papers rather than starting with a broad, unrelated list.","Explore papers that cite, are cited by or are related to your seeds. Follow promising connections and save relevant results into a named collection.","Review publication dates and study methods, then read the original papers. Use the map to discover connections, not as proof that every connected paper is relevant or high quality."],
    strengths: ["Visual maps make citation and author connections easier to explore","Collections help organize and share a focused reading list","The free tier supports ongoing searches and collections for small-to-medium discovery tasks"],
    questions: [{"question":"Can I use ResearchRabbit for free?","answer":"Yes. The current Free Forever plan includes unlimited searches and collections, sharing and up to 50 seed papers. Paid features add larger projects, advanced filters and alerts."},{"question":"What is a seed paper?","answer":"A seed is a paper you already consider relevant. ResearchRabbit uses it as a starting point to find connected publications, so choose seeds that closely match your research question."},{"question":"Does a citation map show every important paper?","answer":"No. Maps depend on indexed records and citation relationships. Combine them with database searches, reference lists and subject expertise so you do not miss work outside the visible network."},{"question":"Does ResearchRabbit provide every paper's full text?","answer":"No. It helps discover and organize publications; full-text access depends on open-access availability, publisher access or your institution's subscriptions."}],

  },
  'semantic-scholar': {
    name: 'Semantic Scholar',
    url: 'https://www.semanticscholar.org',
    overview: "Semantic Scholar is a free, AI-supported academic search engine for discovering scientific literature. It helps readers find papers, inspect citation relationships, save articles and follow new work through research feeds and alerts. It is a discovery service: it does not review or endorse the claims made in the papers it indexes.",
    bestFor: "Searching scholarly literature, finding related papers and keeping track of new publications in a field.",
    accessNotes: "Semantic Scholar's paper search is free and can be used without signing in. A free account adds a personal library, research feeds and alerts. Full text is not available for every record; some links lead to publisher pages or paywalled articles.",
    workflow: ["Search with the main concepts from your question and refine the results by year, field, venue or publication type where those filters are available. Use full terms because the search does not support Boolean operators or wildcards.","Compare titles, abstracts, study types and publication dates. Sort by relevance, citation count or recency as appropriate, but do not treat ranking or citation totals as a quality judgment.","Open the paper record and follow an available PDF, open-access or publisher link. Save useful papers to your library and create alerts if you want to track later publications."],
    strengths: ["Free search and discovery across a large collection of academic papers","Paper pages surface abstracts, citation links and related research signals","A free account can save papers and create topic, author or paper alerts"],
    questions: [{"question":"Do I need an account to search Semantic Scholar?","answer":"No. Searching and viewing paper records is free without signing in. An account is useful for saving papers, research feeds and email alerts."},{"question":"Can I read every paper for free?","answer":"No. Semantic Scholar links to available PDFs and open-access copies when it can, but some full texts remain behind publisher paywalls or have no full-text link."},{"question":"Does Semantic Scholar endorse the papers it lists?","answer":"No. It is a discovery and indexing service, not an editorial body. Check the journal or venue, methods, publication status and any corrections or retractions yourself."},{"question":"Can I use Boolean operators in its search box?","answer":"The current search does not support Boolean operators or wildcards. Use focused phrases, quoted text and the available filters to narrow results."}],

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
    overview: 'PlayHT was a hosted text-to-speech service. A shutdown has been reported; HABARI could not verify current service availability directly. This archive preserves the existing guide URL and helps readers plan a migration rather than directing them to assume the old service is operational.',
    bestFor: 'Reviewing archived text-to-speech projects, backups and migration requirements.',
    accessNotes: 'Current first-party availability was not confirmed on December 17, 2026. Do not purchase access or enter credentials through unofficial sites claiming to restore the service.',
    workflow: ['List the original scripts, locally saved audio and evidence of voice permissions.', 'Review documented features and terms of an alternative with a small fictional script; compare the actual result against your requirements.', 'Test error handling and an export before authorizing any replacement integration.'],
    strengths: ['Preserves a familiar reference URL for existing readers', 'Provides a migration inventory and acceptance checklist', 'Explains uncertainty without implying live access'],
    questions: [
      { question: 'Can I generate audio with PlayHT now?', answer: 'A shutdown has been reported, and current first-party access has not been confirmed. Do not assume that generation or account recovery works.' },
      { question: 'Can I recover an old recording?', answer: 'Check your authorized local backups first. Recovery from a retired service is not guaranteed.' },
      { question: 'Can I reuse a voice on a different service?', answer: 'Review actual voice permissions and the new provider terms before transferring or reusing any voice material.' }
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

// Exact shared workflow/feature arrays are general category preparation, not
// unique provider findings. Keep all of them available, but place provider-specific
// reviewed tutorials first and make shared advice explicitly secondary.
function hasSharedAdvice(guide: Guide, key: 'workflow' | 'strengths') {
  const value=JSON.stringify(guide[key]);
  return Object.values(GUIDES).filter(item=>JSON.stringify(item[key])===value).length>1;
}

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
    veed: { task: 'Turn a product demo into a captioned social clip', prompt: 'Create an edit plan for a [length]-second video introducing [product] to [audience]. Identify the strongest opening moment, remove pauses, add accurate captions, and finish with one clear call to action. Keep the original product claims unchanged.', review: 'Watch the exported video with sound off and on. Correct caption timing, check brand names and claims, inspect crop quality on mobile, and confirm music, footage and export rights.' },
    synthesia: { task: 'Build a short employee onboarding lesson', prompt: 'Create a 2-minute onboarding video script for a new employee learning [process]. Use a calm presenter tone, divide it into short scenes, include on-screen instructions and end with a five-point knowledge check. Mark any policy details that need confirmation.', review: 'Have the process owner approve every instruction. Check pronunciation, avatar gestures, captions, scene transitions and whether the video clearly distinguishes policy from suggestions.' },
    heygen: { task: 'Localize a customer welcome video', prompt: 'Adapt this approved welcome-video script for viewers in [language and region]. Preserve the meaning, product names, dates and required disclosures. Flag phrases that need cultural review instead of translating them literally. Script: [approved text]', review: 'Ask a fluent reviewer to check translation and cultural nuance. Confirm consent and rights for the source speaker, voice and likeness, and compare the final audio with the approved script.' },
    jasper: { task: 'Create a consistent campaign content brief', prompt: 'Draft a campaign brief for [product] aimed at [audience]. Include the audience problem, one evidence-based value proposition, three message angles, channel-specific content ideas and a list of claims that require proof. Use this brand voice: [voice notes].', review: 'Verify every product claim against approved documentation. Remove unsupported superlatives, check brand voice and confirm that each channel version meets its own format and disclosure rules.' },
    'copy-ai': { task: 'Draft a qualified lead follow-up sequence', prompt: 'Write a three-message follow-up sequence for a person who requested information about [service]. Make each message useful and distinct: answer a likely question, share a relevant resource, then offer a low-pressure next step. Do not invent testimonials, discounts or product capabilities.', review: 'Check claims, links, personalization fields and opt-out requirements. Ensure the sequence is appropriate for the recipient’s consent and applicable email-marketing rules.' },
    quillbot: { task: 'Make a dense paragraph easier to understand', prompt: 'Rewrite the paragraph below for a general adult reader. Keep every factual point, qualification and technical term that matters. Then list any sentence where the original meaning could be interpreted in more than one way. Text: [your paragraph]', review: 'Compare the rewrite sentence by sentence with the source. Do not use paraphrasing to disguise copied work; retain citations and confirm that technical meaning has not changed.' },
    wordtune: { task: 'Adjust an email for a more constructive tone', prompt: 'Rewrite this email so it sounds clear, respectful and direct without becoming overly formal. Keep the request, deadline and factual details unchanged. Provide a concise version and a warmer version. Email: [draft]', review: 'Check that the revised message still makes the request and deadline explicit. Restore any nuance the rewrite softened and verify names, dates and attachments.' },
    languagetool: { task: 'Proofread a multilingual customer notice', prompt: 'Review this [language] notice for grammar, spelling, punctuation and consistency. Preserve the intended meaning and regional vocabulary. Explain each substantive correction and flag wording that may be ambiguous. Text: [notice]', review: 'Have a fluent human review regional usage and legal or technical wording. Do not accept automated corrections to names, product terms or quoted material without checking.' },
    writesonic: { task: 'Prepare a search-focused article outline', prompt: 'Create an outline for an original article answering [specific reader question]. Define the intended reader, search intent, a useful angle, section headings, examples to include and primary sources to consult. Do not invent keyword volume, rankings or citations.', review: 'Check search intent against actual search results and validate facts with primary sources. Add first-hand examples and remove repetitive sections written only to repeat keywords.' },
    'murf-ai': { task: 'Produce narration for a training slide deck', prompt: 'Write voiceover narration for a [number]-slide training deck about [topic]. Keep each slide’s narration under [time] seconds, use plain language, include pronunciation notes for specialist terms and mark pauses between sections.', review: 'Listen alongside the slides. Correct pronunciation, pacing and emphasis, check that narration matches on-screen content, and confirm voice and commercial-use permissions.' },
    playht: { task: 'Inventory an archived narration project', prompt: 'List the original script, local audio backup, export format, voice permission and any missing items for this fictional speech project. Identify what a replacement service must support. Do not request credentials or upload a voice sample.', review: 'Check that each recovered item is actually present and each missing item remains marked unknown. Confirm permissions before transferring a project.' },
    aiva: { task: 'Develop a background-score brief for a short film', prompt: 'Propose an instrumental score brief for a [duration]-minute film scene about [scene]. Describe the emotional arc, tempo changes, instrumentation, transitions and moments that should remain quiet. Avoid referencing a specific living composer or existing soundtrack.', review: 'Check that the music supports rather than obscures dialogue, review the generated arrangement, and confirm the current license covers the intended distribution and monetization.' },
    udio: { task: 'Explore an original song concept', prompt: 'Develop an original song concept about [theme] in a broad [genre] direction. Suggest a mood, tempo range, instrumentation and a verse-chorus structure. Write fresh lyrics using these ideas: [ideas]; do not imitate a named artist or existing song.', review: 'Listen for unintended similarity, unwanted vocal artifacts and lyrical errors. Check platform terms, rights and disclosure requirements before release or monetization.' },
    replit: { task: 'Prototype a small task-tracking web app', prompt: 'Plan a simple task tracker with task title, due date, status and a filter for completed items. First explain the file structure and data model, then implement the smallest working version. Include validation, empty states and tests; do not add authentication or external services unless requested.', review: 'Run the app and tests, inspect generated files, validate inputs and test empty and invalid states. Never expose API keys; review dependencies and deployment settings before publishing.' },
    'bolt-new': { task: 'Build a responsive event landing-page prototype', prompt: 'Create a responsive landing page for a [type of event]. Include event summary, date and location placeholders, schedule, speaker cards, accessibility information and a registration call to action. Use clearly labeled sample content and do not invent a working payment or registration backend.', review: 'Test mobile and desktop layouts, keyboard navigation, contrast and links. Replace all placeholders with verified details and confirm any form actually stores submissions securely before launch.' },
    lovable: { task: 'Prototype a customer feedback dashboard', prompt: 'Build a dashboard prototype for reviewing customer feedback. Include sample sentiment categories, a searchable feedback list, date filters and a detail panel. Label all records as fictional sample data and describe what backend and privacy controls would be required for production.', review: 'Check that sample data is clearly labeled, filters work, and the interface handles empty results. Before real use, verify access controls, data retention, consent and secure backend behavior.' },
    'v0': { task: 'Generate a reusable pricing-section interface', prompt: 'Create an accessible pricing-section component for [service] with three plan cards, a monthly/yearly toggle, feature comparison and a clear current-plan state. Use placeholder prices and label them as sample values. Explain the component states and responsive behavior.', review: 'Verify toggle calculations, keyboard access, screen-reader labels and responsive layout. Replace sample prices only after confirming actual billing terms; ensure the UI does not imply a purchase succeeded when it has not.' },
    tabnine: { task: 'Review a function before adding it to a codebase', prompt: 'Explain this [language] function, identify edge cases and propose a safer implementation if needed. Preserve its public interface. Provide unit tests for normal, boundary and invalid inputs. Code: [non-secret snippet]', review: 'Run tests in the real project, inspect suggested changes for security and licensing concerns, and never paste credentials or proprietary code unless your organization permits it.' },
    'clickup-ai': { task: 'Convert project notes into an actionable task plan', prompt: 'Turn these project notes into tasks with a clear title, description, suggested owner role, dependency and acceptance criteria. Separate confirmed decisions from assumptions and leave owners or dates blank when they are not provided. Notes: [non-confidential notes]', review: 'Ask the project lead to confirm ownership, priority and dates. Check dependencies and ensure AI-generated tasks do not create duplicate or unauthorized assignments.' },
    make: { task: 'Map a lead-intake automation with an approval step', prompt: 'Design a Make scenario that receives a new website inquiry, validates required fields, adds the record to [CRM], and notifies a reviewer before any follow-up is sent. Include error handling, duplicate checks and a test route using sample data.', review: 'Test each module with dummy records, inspect field mapping and failure paths, restrict connection permissions, and require human approval before sending messages or changing live customer records.' },
    n8n: { task: 'Design a monitored daily reporting workflow', prompt: 'Plan an n8n workflow that runs each weekday, retrieves [approved data source], calculates [specific metric] and sends a summary to [internal destination]. Include credential handling, retries, logging and a manual fallback. Do not assume undocumented API fields.', review: 'Verify node settings and API permissions, test rate limits and failure recovery, keep credentials in n8n’s credential store, and compare the first reports with a manual calculation.' },
    'otter-ai': { task: 'Turn a project meeting transcript into follow-ups', prompt: 'From this meeting transcript, produce a concise summary, decisions, unresolved questions and action items. Include timestamps or speaker attribution where available. Do not infer an owner or deadline when the transcript does not state one. Transcript: [authorized transcript]', review: 'Compare decisions and action items with the recording, correct speaker attribution, and obtain consent and follow your organization’s rules before recording or sharing transcripts.' },
    'fireflies-ai': { task: 'Prepare a client-call recap for review', prompt: 'Create a client-call recap with the client’s stated goals, questions, commitments made by our team, unresolved issues and next steps. Separate direct statements from interpretation and flag any promise that needs confirmation. Notes: [authorized notes]', review: 'Have the account owner verify every commitment, date and name before sending. Check recording consent, access permissions and whether confidential client information may be processed.' },
    gamma: { task: 'Create a short investor-update presentation outline', prompt: 'Structure a 7-slide investor update for [organization and period]: headline, progress, key metrics, customer insight, risks, next-quarter priorities and asks. Use only the figures supplied below and mark missing data as unavailable. Data: [verified metrics]', review: 'Reconcile every number with source records, label estimates, check chart scales and remove unsupported claims. Review confidentiality and audience permissions before sharing.' },
    'beautiful-ai': { task: 'Turn a quarterly review into a clear slide story', prompt: 'Organize this quarterly review into a 6-slide presentation for [audience]. Give each slide one message, a suggested visual, concise supporting evidence and a transition to the next slide. Keep all supplied figures unchanged. Notes: [review notes]', review: 'Check that layouts do not distort charts or hide caveats. Verify every figure, source, label and conclusion, and confirm the presentation is readable when projected.' },
    pitch: { task: 'Prepare a concise sales-pitch deck structure', prompt: 'Create an 8-slide pitch structure for [product] aimed at [buyer]. Cover the buyer problem, current workaround, proposed solution, evidence, implementation, pricing assumptions, risks and next step. Mark claims that need customer proof.', review: 'Validate customer evidence and pricing, avoid unsupported market-size claims, and make sure the deck answers buyer questions rather than relying on decorative slides.' },
    slidesai: { task: 'Convert a lesson plan into teaching slides', prompt: 'Convert this lesson plan into 8 student-friendly slides for [age or level]. Include learning objectives, one concept per slide, a worked example, a short knowledge check and a recap. Keep language appropriate to the learners. Plan: [lesson notes]', review: 'Check curriculum accuracy, reading level, worked-example answers and image permissions. Make sure slides support the teacher rather than replace explanation or discussion.' },
    'prezi-ai': { task: 'Plan a non-linear presentation for a workshop', prompt: 'Design a presentation map for a workshop on [topic]. Start with the central idea, then create connected sections for [three subtopics], practical example and recap. Suggest where zoom or movement clarifies relationships and where a static view is better.', review: 'Check that navigation has a clear logic, motion is not distracting, text remains readable and the presentation works for people sensitive to movement.' },
    'figma-ai': { task: 'Draft a user-flow and screen checklist', prompt: 'For a [type of app] used by [audience], outline the user journey from [starting point] to [goal]. List screens, key actions, error states and accessibility considerations. Identify assumptions that need user research before creating high-fidelity designs.', review: 'Validate the flow with real user needs, test keyboard and screen-reader behavior, and inspect generated components for consistency with the design system.' },
    'framer-ai': { task: 'Plan a service-business homepage', prompt: 'Create a homepage content and section plan for a [service business] serving [audience]. Include a clear value proposition, service details, proof points to collect, process, FAQs and contact action. Use placeholders for unverified testimonials, prices and results.', review: 'Replace placeholders with authorized evidence, verify contact forms and mobile behavior, optimize image sizes and check page metadata and accessibility before publishing.' },
    uizard: { task: 'Sketch a simple appointment-booking flow', prompt: 'Create a low-fidelity mobile wireframe plan for booking an appointment at a [type of business]. Include service selection, available-time display, customer details, confirmation and rescheduling states. Mark availability as sample data, not live inventory.', review: 'Test the flow with users, check error and cancellation states, ensure times and time zones are clear, and do not present sample availability as a real booking.' },
    'napkin-ai': { task: 'Turn a written process into a decision diagram', prompt: 'Convert this process description into a simple flow diagram. Show the start, each action, decision branches, responsible role and end state. Keep labels short and identify any missing decision rule rather than inventing one. Process: [description]', review: 'Ask the process owner to validate every branch and exception. Check that the diagram matches the written procedure and remains readable when exported.' },
    'microsoft-designer': { task: 'Create a consistent set of campaign visual concepts', prompt: 'Develop three visual concepts for a [campaign] promoting [offer] to [audience]. Specify the main subject, composition, palette, headline placement and square or portrait format. Use only approved brand wording and leave space for a real call to action.', review: 'Proofread all generated text, compare concepts with brand guidelines, check contrast and cropping, and confirm rights for logos, people and other source assets.' },
    'surfer-seo': { task: 'Audit one article for usefulness and search intent', prompt: 'Review this article against the reader question [query]. Identify missing explanations, weak evidence, unclear headings and opportunities for first-hand examples. Separate editorial improvements from keyword suggestions; do not recommend adding irrelevant terms. Article: [draft]', review: 'Use search recommendations as clues, not rules. Verify facts and sources, add genuine expertise, and avoid keyword stuffing or changing accurate content just to reach a score.' },
    semrush: { task: 'Build a competitor research checklist', prompt: 'Create a research plan to compare [site] with three named competitors for [topic or market]. List the organic-search questions to investigate, pages to inspect, backlink context and evidence to record. Do not invent traffic, rankings or keyword metrics.', review: 'Confirm metrics inside the current Semrush reports, record the date and database used, inspect competitor pages directly and treat estimates as directional rather than exact.' },
    'adcreative-ai': { task: 'Generate testable ad-message variations', prompt: 'Create five ad concepts for [product] aimed at [audience]. For each, provide one headline, one short body, a visual direction and the single hypothesis being tested. Use only these approved claims: [claims]. Do not invent discounts or performance guarantees.', review: 'Check platform ad policies, factual claims, trademark use and audience suitability. Test one meaningful variable at a time and judge performance using actual campaign data.' },
    ocoya: { task: 'Plan a week of platform-specific social content', prompt: 'Build a 5-post content plan for [brand] about [topic]. For each post, specify the audience need, platform format, draft caption, visual idea and one action. Adapt the format by platform instead of repeating identical copy. Use verified facts only.', review: 'Check dates, links, brand voice, image rights and platform-specific character or format limits. Have a person approve scheduled posts and monitor comments after publishing.' },
    rytr: { task: 'Draft a useful customer-support response', prompt: 'Draft a helpful reply to a customer who reports [issue]. Acknowledge the problem, ask only for information needed to investigate, explain the next step and avoid promising a refund, timeline or outcome that is not confirmed. Policy: [approved policy excerpt]', review: 'Compare the reply with the actual support policy and customer record. Remove invented promises, protect personal information and have an agent approve the response.' },
    ollama: { task: 'Run a local model on a bounded document task', prompt: 'Using only the text I provide, extract the document’s main points, named dates, action items and unresolved questions. Quote the source sentence for each extracted fact and write “not stated” when information is absent. Document: [non-sensitive test text]', review: 'Check the model name, local configuration and whether prompts or logs leave the device. Compare extracted facts with the source and remember local execution does not automatically guarantee privacy.' },
    'lm-studio': { task: 'Compare two local models on the same test prompt', prompt: 'Help me evaluate a local language model for [task]. Create a small test set with five representative inputs, expected qualities and a scoring rubric for accuracy, completeness, latency and resource use. Keep the test data non-sensitive.', review: 'Use identical prompts and settings for each model, record model versions and hardware, inspect failures and verify that downloaded model licenses permit your intended use.' },
    jan: { task: 'Create a repeatable offline writing-assistant test', prompt: 'Design an offline test for rewriting a short internal procedure. The rewrite must preserve numbered steps, warnings and defined terms, and must flag unclear instructions instead of filling gaps. Provide a sample fictional procedure and a checklist for scoring the output.', review: 'Confirm the app is actually operating with the intended local model, inspect network and logging settings if privacy matters, and compare every rewritten instruction with the original.' },
    anythingllm: { task: 'Organize a small knowledge collection for Q&A', prompt: 'Plan a knowledge workspace for [team or subject] using these approved documents. Propose folder or workspace labels, a short list of test questions and the source passages a good answer should cite. Identify outdated or duplicate documents for review.', review: 'Check document access rights, source freshness, retrieval citations and user permissions. Test with questions whose answers are known before relying on the workspace.' },
    'open-webui': { task: 'Set up a repeatable prompt evaluation workspace', prompt: 'Create a test plan for comparing two configured models on [task]. Include a fixed system instruction, three test prompts, expected response criteria and a way to record model and configuration versions. Use fictional sample data only.', review: 'Verify model endpoints and access controls, avoid exposing the interface publicly without authentication, and check logs, uploaded files and network settings before using private material.' },
    'hugging-face': { task: 'Choose a model for a narrow classification task', prompt: 'Help shortlist model candidates for classifying short [type of text] into [label set]. Compare task fit, license, language coverage, model size and evaluation evidence. Propose a small balanced test dataset and metrics; do not assume benchmark scores predict my data.', review: 'Read the model card and license, test on representative data, inspect false positives and negatives, and review dataset consent and bias before deployment.' },
    chatpdf: { task: 'Find evidence for a question inside a PDF', prompt: 'Using the uploaded report, answer: [specific question]. Provide the page number and a short supporting quotation for each key point. Separate what the report states from your interpretation, and say when the document does not contain the answer.', review: 'Open each cited page and confirm the quotation and context. Check whether tables, footnotes or appendices change the interpretation and do not treat one PDF as independent verification.' },
    'humata-ai': { task: 'Extract a comparison table from technical reports', prompt: 'Compare the supplied reports on [topic]. Create a table with document name, date, scope, key finding, method, limitation and page reference. Use “not reported” for missing details and do not merge conflicting results.', review: 'Verify every cell against the cited page, check report dates and methods, and keep contradictory findings visible rather than forcing a single conclusion.' },
    scispace: { task: 'Understand the method section of a research paper', prompt: 'Explain the methods section of this paper for a reader new to [field]. Identify the research design, sample, measures, analysis and stated limitations. Quote or cite the relevant sections and distinguish the authors’ claims from your explanation.', review: 'Read the original methods and limitations, verify the sample and measures, and do not generalize findings beyond the population or design studied.' },
    'you-com': { task: 'Research a practical question using traceable sources', prompt: 'Investigate [question] and provide a concise answer with links to primary sources, publication dates and a note on what each source supports. Separate established facts from unresolved points and identify information that may have changed recently.', review: 'Open the cited pages, confirm that each source supports the claim and check dates. Prefer official documentation or original reporting over unattributed summaries.' },
    genspark: { task: 'Prepare a source-checked briefing on a new topic', prompt: 'Prepare a briefing for [audience] on [topic]. Include a short overview, key developments, a timeline, competing explanations and open questions. Attach a source to each factual claim and mark any detail you cannot verify.', review: 'Check source quality and dates, open original references, look for missing counter-evidence and correct any unsupported or outdated statements before sharing.' },
    'opus-clip': { task: 'Select short clips from a long interview', prompt: 'Review this interview transcript and identify up to five self-contained clip candidates about [theme]. For each, provide exact start and end timestamps, a concise hook, the key point and context needed to avoid misleading edits.', review: 'Watch each full excerpt with surrounding context, verify timestamps and captions, preserve the speaker’s meaning and obtain permission for the source footage and distribution.' },
    captions: { task: 'Create a caption-first short video storyboard', prompt: 'Plan a 30-second vertical video about [topic] for [audience]. Provide a hook in the first two seconds, a sequence of short scenes, concise on-screen captions, voiceover text and a closing action. Keep claims factual and accessible.', review: 'Check captions against the spoken audio, ensure text is readable on a phone, inspect face or voice edits for consent and verify all footage and music rights.' },
    'invideo-ai': { task: 'Turn a verified article into an explainer video', prompt: 'Create a 60-second explainer script from this approved article. Use a clear opening question, three factual points and a short conclusion. Suggest visuals for each point and mark any sentence that needs a source on screen. Article: [source text]', review: 'Compare narration and visuals with the article, remove invented scenes or claims, check image and music licenses and review the finished video for factual and visual mismatches.' },
    fliki: { task: 'Produce a narrated explainer from a short outline', prompt: 'Turn this outline into a 45-second narrated explainer for [audience]. Write natural spoken sentences, divide it into scenes, suggest relevant visuals and include captions. Preserve the supplied facts and avoid adding statistics. Outline: [verified outline]', review: 'Listen for unnatural pronunciation and pacing, check that visuals match the narration, proofread captions and confirm rights for voices, stock media and music.' },
    'd-id': { task: 'Create a consent-based presenter test', prompt: 'Prepare a short presenter script explaining [topic] in under 45 seconds. Use a neutral, friendly tone, short sentences and pronunciation notes. The presenter should use an authorized avatar or a clearly fictional sample; do not imitate an identifiable person.', review: 'Confirm documented permission for any real person’s face or voice, inspect lip-sync and expression artifacts, and label synthetic media where required by law or platform policy.' },
    'adobe-podcast': { task: 'Improve the clarity of a recorded interview', prompt: 'Create an audio-editing checklist for this interview recording. Identify sections with background noise, uneven levels, long pauses and unclear speech. Preserve natural speaker tone and mark any section that needs manual listening rather than automatic repair.', review: 'Compare processed audio with the original, listen for metallic or clipped artifacts, preserve speaker intent and confirm that all recorded participants consented to the intended use.' },
    'lalal-ai': { task: 'Prepare vocal and instrumental stems for a remix', prompt: 'Plan a stem-separation test for this audio track. Specify which stems are needed, the intended editing task and a short section to evaluate first. Note the expected issues around overlapping instruments and reverberation.', review: 'Listen to each stem in isolation and in the full mix, check for leakage and artifacts, and confirm you have permission to process and reuse the original recording.' },
    soundraw: { task: 'Choose background music for a tutorial series', prompt: 'Describe three instrumental background-music directions for a [length] tutorial about [topic]. Keep the mood [mood], leave space for speech, and specify energy changes for intro, explanation and outro. Do not imitate an existing track.', review: 'Listen under actual narration, check looping and transitions, and verify the current license covers the platforms, audience size and commercial use planned.' },
    'beatoven-ai': { task: 'Score a short video with a defined emotional arc', prompt: 'Create a music brief for a [duration] video that moves from [opening mood] to [ending mood]. Suggest tempo, instrumentation, intensity changes and exact points where music should soften under dialogue.', review: 'Check that the score follows the edit, does not compete with speech and has clean transitions. Confirm usage rights and export limits for the intended publication.' },
    'julius-ai': { task: 'Analyze a small sales dataset', prompt: 'Analyze the attached fictional sales table. Calculate total sales by month and product, identify the largest month-over-month change, explain missing values and show the calculation method. Do not infer causes from the numbers alone.', review: 'Recalculate key figures independently, inspect date and currency formats, check missing or duplicate rows and distinguish correlation from a causal explanation.' },
    chatbase: { task: 'Design a support bot for a limited set of help articles', prompt: 'Plan a customer-support assistant using only these approved help articles. Draft answers for five common questions, require a source link with each answer, and define when the bot must hand off to a human instead of guessing.', review: 'Test known-answer and no-answer questions, verify citations, restrict access to approved content and confirm the handoff reaches a monitored support channel.' },
    'tidio-ai': { task: 'Create a human-handoff flow for store support', prompt: 'Design a chat flow for customers asking about [shipping, returns or product setup]. Collect only the minimum details needed, answer from the supplied policy and route uncertain or account-specific issues to a human agent.', review: 'Test escalation during and outside business hours, verify policy answers and privacy notices, and ensure the bot never claims an order was changed or refunded without confirmation.' },
    photoroom: { task: 'Prepare a consistent product-photo set', prompt: 'Create an editing brief for five product photos of [item]. Use a clean consistent background, preserve true product color and proportions, keep shadows natural and export square and portrait crops. Do not remove labels or alter product features.', review: 'Compare edited images with the real item, inspect edges and reflections, ensure color and scale remain truthful, and confirm rights for the source photos and any generated background.' },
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

const COMPARISONS: Record<string, string[]> = {
  "chatgpt": [
    "perplexity",
    "notebooklm"
  ],
  "claude": [
    "grammarly",
    "deepl-write"
  ],
  "google-gemini": [
    "chatgpt",
    "claude"
  ],
  "perplexity": [
    "notebooklm",
    "chatgpt"
  ],
  "notebooklm": [
    "perplexity",
    "chatgpt"
  ],
  "canva": [
    "adobe-firefly",
    "leonardo-ai"
  ],
  "adobe-firefly": [
    "canva",
    "leonardo-ai"
  ],
  "leonardo-ai": [
    "canva",
    "adobe-firefly"
  ],
  "capcut": [
    "runway",
    "elevenlabs"
  ],
  "runway": [
    "capcut",
    "elevenlabs"
  ],
  "elevenlabs": [
    "capcut",
    "runway"
  ],
  "grammarly": [
    "deepl-write",
    "claude"
  ],
  "deepl-write": [
    "grammarly",
    "claude"
  ]
};

function GuideExercise({ exercise }: { exercise: { input: string; expected: string; checks: string[] } }) {
  const [checked, setChecked] = useState<string[]>([]);
  return (
    <section className="rounded-2xl border border-slate-200 p-6">
      <h2 className="text-xl font-bold text-slate-900">Try a HABARI evaluation exercise</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">Try this original practice task in the provider’s tool, then compare the output against the checklist. It is not a reported provider test.</p>
      <div className="mt-4 rounded-xl bg-slate-50 p-4">
        <p className="whitespace-pre-line text-sm leading-7 text-slate-800">{exercise.input}</p>
        <div className="mt-3"><CopyButton text={exercise.input} label="Copy exercise" /></div>
      </div>
      <details className="mt-4 rounded-xl border border-slate-200 p-4">
        <summary className="cursor-pointer font-semibold text-violet-700">Reveal expected result and scoring checklist</summary>
        <p className="mt-3 leading-7 text-slate-700">{exercise.expected}</p>
        <ul className="mt-3 space-y-2">{exercise.checks.map(check => <li key={check}><label className="flex items-start gap-2 text-sm text-slate-700"><input type="checkbox" className="mt-1" checked={checked.includes(check)} onChange={event => setChecked(previous => event.target.checked ? [...previous, check] : previous.filter(item => item !== check))} />{check}</label></li>)}</ul>
        <p aria-live="polite" className="mt-4 text-sm font-bold text-slate-800">{checked.length} of {exercise.checks.length} checks met</p>
        <button type="button" className="mt-2 text-sm font-semibold text-violet-700 underline" onClick={() => setChecked([])}>Reset checks</button>
      </details>
    </section>
  );
}

export function AIToolGuide() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);
  const slug = segments[segments.length - 1] ?? '';
  const guide = GUIDES[slug];
  const name = guide?.name ?? (slug === 'chatgpt' ? 'ChatGPT' : slug === 'google-gemini' ? 'Google Gemini' : slug === 'adobe-firefly' ? 'Adobe Firefly' : slug === 'github-copilot' ? 'GitHub Copilot' : slug === 'deepl-write' ? 'DeepL Write' : slug === 'notion-ai' ? 'Notion AI' : slug === 'leonardo-ai' ? 'Leonardo AI' : slug === 'elevenlabs' ? 'ElevenLabs' : slug.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ') );

  const practicalExample = guide ? getPracticalExample(slug) : null;
  const reviewed = REVIEWED_WORKFLOWS[slug];
  const navigation=guideNavigation(slug);
  const learningGuides=LEARNING_GUIDE_INDEX.filter(guide=>guide.tools.some(([toolSlug])=>toolSlug===slug));

  useDocumentMeta({
    title: guide ? (reviewed?.archive ? `${name} Archive and Migration Guide` : `${name} AI Tool Guide: Uses and How to Get Started`) : 'AI Tool Guide',
    description: guide?.overview ?? 'Explore HABARI AI tool guides to learn what each service does, how to get started and what to check before using it.',
  });

  if (!guide) {
    return <div className="space-y-3"><h2 className="text-xl font-bold text-slate-900">AI tool guide</h2><p className="text-slate-600">This guide could not be found. Return to Tool Finder and choose an AI tool from the list.</p></div>;
  }

  const workflowAdvice=<section className="pt-2">
    <div className="flex items-center gap-2"><ListChecks className="h-5 w-5 text-violet-700" /><h2 className="text-xl font-bold text-slate-900">{reviewed?.archive ? 'How to plan a migration' : 'How to use ' + name}</h2></div>
    <ol className="mt-4 space-y-3">{guide.workflow.map((step, index) => <li key={step} className="flex gap-3 rounded-xl border border-slate-200 p-4"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-800">{index + 1}</span><span className="leading-7 text-slate-700">{step}</span></li>)}</ol>
  </section>;
  const strengthAdvice=<section className="pt-2">
    <h2 className="text-xl font-bold text-slate-900">Key features and uses</h2>
    <ul className="mt-4 grid gap-3 sm:grid-cols-2">{guide.strengths.map(strength=><li key={strength} className="flex items-start gap-2 rounded-xl bg-slate-50 p-4 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"/>{strength}</li>)}</ul>
  </section>;

  return (
    <div className="habari-guide-page mx-auto max-w-5xl space-y-7 px-4 py-8 sm:px-6 sm:py-10">
      <header data-ai-workflow={navigation?.workflow?.id} className="habari-masthead habari-ai-guide-hero relative overflow-hidden rounded-[1.65rem] p-6 text-white shadow-xl shadow-indigo-950/10 sm:p-10">
        <nav aria-label="Guide breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-100"><Link to="/ai-tools" className="hover:text-white hover:underline">AI directory</Link><span aria-hidden="true">/</span><span aria-current="page">{navigation?.category??'Independent guide'}</span></nav>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">{name}</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-300">{guide.bestFor}</p>
        <p className="mt-3 text-sm text-indigo-100">By <Link to="/about" className="font-semibold underline">HABARI Editorial Team</Link></p>
      </header>

      <section>
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-violet-700"><Lightbulb className="h-4 w-4" /> About this AI tool</div>
        <p className="mt-3 text-base leading-7 text-slate-700">{guide.overview}</p>
        <div className="mt-5 rounded-2xl border border-violet-100 bg-violet-50 p-5">
          <h2 className="font-bold text-slate-900">What is {name} best for?</h2>
          <p className="mt-2 leading-7 text-slate-700">{guide.bestFor}</p>
        </div>
        {(
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="font-bold text-slate-900">Free access and limitations</h2>
            <p className="mt-2 leading-7 text-slate-700">{guide.accessNotes ?? "Check the official provider for current free-tier limits, account requirements, regional availability and paid plans before starting."}</p>
          </div>
        )}
      </section>

      <p className="text-sm leading-6 text-slate-600">Independent educational guide, not an endorsement or a live pricing comparison. Features and terms may change.</p>
      {reviewed && (
        <>
          <section data-editorial-reviewed={slug} className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900">{reviewed.title}</h2>
            <p className="mt-3 leading-7 text-slate-700">{reviewed.context}</p>
            <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-slate-700">
              {reviewed.steps.map(step => <li key={step}>{step}</li>)}
            </ol>
            <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-950"><strong>Before you rely on the result:</strong> {reviewed.caution}</p>
            <h3 className="mt-5 font-semibold text-slate-900">{reviewed.archive ? 'Third-party availability report' : 'Official documentation and provider sources'}</h3>
            <ul className="mt-2 space-y-2">{reviewed.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:underline">{source.label}<ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" /></a></li>)}</ul>
            <p className="mt-3 text-xs leading-5 text-slate-500">{reviewed.archive ? 'Third-party source checked ' : 'Provider sources checked '}{reviewed.checked ?? 'December 16, 2026'}. Feature availability may vary; this is not a claim of hands-on provider testing.</p>
          </section>
          <GuideExercise key={slug} exercise={reviewed.exercise} />
        </>
      )}

      <EditorialWorksheet slug={slug} />

      {hasSharedAdvice(guide,'workflow') ? <details data-shared-editorial-advice="workflow" className="habari-paper rounded-xl border border-slate-200 p-5">
        <summary className="cursor-pointer font-semibold text-slate-950">General workflow preparation</summary>
        {workflowAdvice}
      </details> : workflowAdvice}

      {practicalExample && (
        <section className="rounded-2xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-violet-50 p-6 sm:p-7">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-cyan-800"><Lightbulb className="h-4 w-4" /> Put it into practice</div>
          <h2 className="mt-3 text-xl font-bold text-slate-950">{practicalExample.task}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Use this as a starting point. Replace the bracketed details with your own task and keep private or confidential information out of the prompt.</p>
          <div className="mt-4 rounded-xl border border-white bg-white/90 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Example prompt</p>
            <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-800">{practicalExample.prompt}</p>
            <div className="mt-3"><CopyButton text={practicalExample.prompt} label="Copy prompt" /></div>
          </div>
          <div className="mt-4">
            <h3 className="font-bold text-slate-900">How to judge the result</h3>
            <p className="mt-1 text-sm leading-6 text-slate-700">{practicalExample.review}</p>
          </div>
        </section>
      )}

      {learningGuides.length > 0 && <section className="habari-paper rounded-2xl p-5 sm:p-6" aria-labelledby="ai-learning-guides-title"><h2 id="ai-learning-guides-title" className="text-xl font-bold text-slate-900">Learn with a detailed guide</h2><ul className="mt-4 space-y-3">{learningGuides.map(guide=><li key={guide.slug}><Link className="font-semibold text-indigo-700 underline" to={'/guides/'+guide.slug}>{guide.title}</Link><p className="mt-1 text-sm leading-6 text-slate-600">{guide.description}</p></li>)}</ul></section>}

      {COMPARISONS[slug] && (
        <section className="rounded-2xl border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-900">Compare alternatives before choosing</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">Use the same small, non-sensitive task with each relevant service. Compare accuracy, time spent correcting the output, export options and actual cost. These are starting points, not tested rankings.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {COMPARISONS[slug].filter(key => GUIDES[key]).map(key => (
              <article key={key} className="rounded-xl bg-slate-50 p-4">
                <Link to={`/tools/${key}`} className="font-bold text-violet-700 hover:underline">{GUIDES[key].name ?? key.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')}</Link>
                <p className="mt-2 text-sm leading-6 text-slate-700">{GUIDES[key].bestFor}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {hasSharedAdvice(guide,'strengths') ? <details data-shared-editorial-advice="strengths" className="habari-paper rounded-xl border border-slate-200 p-5">
        <summary className="cursor-pointer font-semibold text-slate-950">General category capabilities</summary>
        {strengthAdvice}
      </details> : strengthAdvice}

      <section>
        <div className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-violet-700" /><h2 className="text-xl font-bold text-slate-900">Questions and answers about {name}</h2></div>
        <div className="mt-4 space-y-3">
          {guide.questions.map((item) => <article key={item.question} className="rounded-xl border border-slate-200 p-4"><h3 className="font-semibold text-slate-900">{item.question}</h3><p className="mt-2 leading-7 text-slate-600">{item.answer}</p></article>)}
          <article className="rounded-xl border border-slate-200 p-4"><h3 className="font-semibold text-slate-900">Is it safe to enter private information?</h3><p className="mt-2 leading-7 text-slate-600">Do not submit passwords, payment details, confidential business information or sensitive personal data unless you have reviewed the provider’s privacy terms and are authorized to share it.</p></article>
        </div>
      </section>

      <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-start gap-3"><ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" /><div><h2 className="font-bold text-amber-950">Check AI-generated results</h2><p className="mt-1 text-sm leading-6 text-amber-900">AI outputs can be incomplete or incorrect. Verify important facts, review generated media and code, and check the provider’s terms before publishing or relying on results.</p></div></div>
      </aside>

      {reviewed?.archive ? <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-950"><h2 className="font-bold">Archived guide</h2><p className="mt-1 text-sm">Current access is unverified. <Link to="/ai-tools" className="font-semibold underline">Compare other AI services</Link> before choosing a replacement.</p></div> : <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="font-bold text-slate-900">Ready to try {name}?</h2><p className="mt-1 text-sm text-slate-600">Open the provider’s official website in a new tab.</p></div>
        <a href={guide.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-700 px-5 py-3 font-bold text-white transition hover:bg-indigo-800">Visit {name} <ExternalLink className="h-4 w-4" /><ArrowUpRight className="h-4 w-4" /></a>
      </div>}

      {navigation&&<nav aria-label="Related guides and free tools" className="habari-paper rounded-2xl p-5 sm:p-6">
        <h2 className="font-bold text-slate-950">Keep exploring {navigation.category.toLowerCase()}</h2>
        <div className="mt-3 flex flex-wrap gap-2">{navigation.alternatives.map(item=><Link key={item.slug} to={'/tools/'+item.slug} className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-800 hover:bg-indigo-100">{item.name} guide</Link>)}</div>
        {navigation.utilities.length>0&&<><h3 className="mt-5 text-sm font-bold text-slate-800">Free HABARI tools for this workflow</h3><div className="mt-2 flex flex-wrap gap-2">{navigation.utilities.map(item=><Link key={item.slug} to={'/tools/'+item.slug} className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50">{item.name}</Link>)}<Link to={'/tools?workflow='+navigation.workflow?.id} className="rounded-xl px-3 py-2 text-sm font-semibold text-indigo-700 hover:underline">View collection</Link></div></>}
      </nav>}

      <nav aria-label="More HABARI tools" className="flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-sm font-semibold text-violet-700">
        <Link to="/ai-tools" className="hover:underline">Browse all AI tools</Link>
        <Link to="/tool-finder" className="hover:underline">Find the right tool</Link>
        <Link to="/tools" className="hover:underline">Explore all online tools</Link>
      </nav>
    </div>
  );
}
