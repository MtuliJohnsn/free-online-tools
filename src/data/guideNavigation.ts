// Compact navigation data. The detailed provider catalog remains lazy-loaded.
import {workflowById} from './toolWorkflows';
const AI_GROUPS:Record<string,readonly {slug:string;name:string}[]> = {
  "AI assistants": [
    {
      "slug": "chatgpt",
      "name": "ChatGPT"
    },
    {
      "slug": "google-gemini",
      "name": "Google Gemini"
    },
    {
      "slug": "claude",
      "name": "Claude"
    },
    {
      "slug": "microsoft-copilot",
      "name": "Microsoft Copilot"
    },
    {
      "slug": "meta-ai",
      "name": "Meta AI"
    },
    {
      "slug": "grok",
      "name": "Grok"
    },
    {
      "slug": "mistral-le-chat",
      "name": "Mistral Vibe (formerly Le Chat)"
    },
    {
      "slug": "deepseek",
      "name": "DeepSeek"
    },
    {
      "slug": "poe",
      "name": "Poe"
    }
  ],
  "Research & learning": [
    {
      "slug": "perplexity",
      "name": "Perplexity"
    },
    {
      "slug": "notebooklm",
      "name": "NotebookLM"
    },
    {
      "slug": "elicit",
      "name": "Elicit"
    },
    {
      "slug": "consensus",
      "name": "Consensus"
    },
    {
      "slug": "scite",
      "name": "Scite"
    },
    {
      "slug": "researchrabbit",
      "name": "ResearchRabbit"
    },
    {
      "slug": "semantic-scholar",
      "name": "Semantic Scholar"
    },
    {
      "slug": "chatpdf",
      "name": "ChatPDF"
    },
    {
      "slug": "humata-ai",
      "name": "Humata AI"
    },
    {
      "slug": "scispace",
      "name": "SciSpace"
    },
    {
      "slug": "you-com",
      "name": "You.com"
    },
    {
      "slug": "genspark",
      "name": "Genspark"
    }
  ],
  "Images & design": [
    {
      "slug": "canva",
      "name": "Canva"
    },
    {
      "slug": "adobe-firefly",
      "name": "Adobe Firefly"
    },
    {
      "slug": "leonardo-ai",
      "name": "Leonardo AI"
    },
    {
      "slug": "ideogram",
      "name": "Ideogram"
    },
    {
      "slug": "midjourney",
      "name": "Midjourney"
    },
    {
      "slug": "recraft",
      "name": "Recraft"
    },
    {
      "slug": "krea",
      "name": "Krea"
    },
    {
      "slug": "playground",
      "name": "Playground"
    }
  ],
  "Video": [
    {
      "slug": "capcut",
      "name": "CapCut"
    },
    {
      "slug": "runway",
      "name": "Runway"
    },
    {
      "slug": "pika",
      "name": "Pika"
    },
    {
      "slug": "luma-dream-machine",
      "name": "Luma Dream Machine"
    },
    {
      "slug": "kling-ai",
      "name": "Kling AI"
    },
    {
      "slug": "descript",
      "name": "Descript"
    },
    {
      "slug": "veed",
      "name": "VEED"
    },
    {
      "slug": "synthesia",
      "name": "Synthesia"
    },
    {
      "slug": "heygen",
      "name": "HeyGen"
    },
    {
      "slug": "opus-clip",
      "name": "Opus Clip"
    },
    {
      "slug": "captions",
      "name": "Captions"
    },
    {
      "slug": "invideo-ai",
      "name": "InVideo AI"
    },
    {
      "slug": "fliki",
      "name": "Fliki"
    },
    {
      "slug": "d-id",
      "name": "D-ID"
    }
  ],
  "Writing": [
    {
      "slug": "grammarly",
      "name": "Grammarly"
    },
    {
      "slug": "deepl-write",
      "name": "DeepL Write"
    },
    {
      "slug": "jasper",
      "name": "Jasper"
    },
    {
      "slug": "copy-ai",
      "name": "Copy.ai"
    },
    {
      "slug": "quillbot",
      "name": "QuillBot"
    },
    {
      "slug": "wordtune",
      "name": "Wordtune"
    },
    {
      "slug": "languagetool",
      "name": "LanguageTool"
    },
    {
      "slug": "writesonic",
      "name": "Writesonic"
    },
    {
      "slug": "rytr",
      "name": "Rytr"
    }
  ],
  "Voice & music": [
    {
      "slug": "elevenlabs",
      "name": "ElevenLabs"
    },
    {
      "slug": "suno",
      "name": "Suno"
    },
    {
      "slug": "murf-ai",
      "name": "Murf AI"
    },
    {
      "slug": "playht",
      "name": "PlayHT"
    },
    {
      "slug": "aiva",
      "name": "AIVA"
    },
    {
      "slug": "udio",
      "name": "Udio"
    },
    {
      "slug": "adobe-podcast",
      "name": "Adobe Podcast"
    },
    {
      "slug": "lalal-ai",
      "name": "LALAL.AI"
    },
    {
      "slug": "soundraw",
      "name": "Soundraw"
    },
    {
      "slug": "beatoven-ai",
      "name": "Beatoven.ai"
    }
  ],
  "Coding": [
    {
      "slug": "github-copilot",
      "name": "GitHub Copilot"
    },
    {
      "slug": "cursor",
      "name": "Cursor"
    },
    {
      "slug": "replit",
      "name": "Replit"
    },
    {
      "slug": "bolt-new",
      "name": "Bolt.new"
    },
    {
      "slug": "lovable",
      "name": "Lovable"
    },
    {
      "slug": "v0",
      "name": "v0"
    },
    {
      "slug": "tabnine",
      "name": "Tabnine"
    }
  ],
  "Productivity": [
    {
      "slug": "notion-ai",
      "name": "Notion AI"
    },
    {
      "slug": "zapier",
      "name": "Zapier"
    },
    {
      "slug": "clickup-ai",
      "name": "ClickUp AI"
    },
    {
      "slug": "make",
      "name": "Make"
    },
    {
      "slug": "n8n",
      "name": "n8n"
    },
    {
      "slug": "otter-ai",
      "name": "Otter.ai"
    },
    {
      "slug": "fireflies-ai",
      "name": "Fireflies.ai"
    }
  ],
  "Presentations": [
    {
      "slug": "gamma",
      "name": "Gamma"
    },
    {
      "slug": "beautiful-ai",
      "name": "Beautiful.ai"
    },
    {
      "slug": "pitch",
      "name": "Pitch"
    },
    {
      "slug": "slidesai",
      "name": "SlidesAI"
    },
    {
      "slug": "prezi-ai",
      "name": "Prezi AI"
    }
  ],
  "Design": [
    {
      "slug": "figma-ai",
      "name": "Figma AI"
    },
    {
      "slug": "framer-ai",
      "name": "Framer AI"
    },
    {
      "slug": "uizard",
      "name": "Uizard"
    },
    {
      "slug": "napkin-ai",
      "name": "Napkin AI"
    },
    {
      "slug": "microsoft-designer",
      "name": "Microsoft Designer"
    },
    {
      "slug": "photoroom",
      "name": "Photoroom"
    }
  ],
  "Marketing & SEO": [
    {
      "slug": "surfer-seo",
      "name": "Surfer SEO"
    },
    {
      "slug": "semrush",
      "name": "Semrush"
    },
    {
      "slug": "adcreative-ai",
      "name": "AdCreative.ai"
    },
    {
      "slug": "ocoya",
      "name": "Ocoya"
    }
  ],
  "Local AI": [
    {
      "slug": "ollama",
      "name": "Ollama"
    },
    {
      "slug": "lm-studio",
      "name": "LM Studio"
    },
    {
      "slug": "jan",
      "name": "Jan"
    },
    {
      "slug": "anythingllm",
      "name": "AnythingLLM"
    },
    {
      "slug": "open-webui",
      "name": "Open WebUI"
    }
  ],
  "AI Models & Platforms": [
    {
      "slug": "hugging-face",
      "name": "Hugging Face"
    }
  ],
  "Data & analytics": [
    {
      "slug": "julius-ai",
      "name": "Julius AI"
    }
  ],
  "Customer support": [
    {
      "slug": "chatbase",
      "name": "Chatbase"
    },
    {
      "slug": "tidio-ai",
      "name": "Tidio AI"
    }
  ]
};
const LABELS:Record<string,string> = {
  "english-vocabulary-quiz": "English Vocabulary Quiz",
  "flashcard-study": "Flashcard Study Tool",
  "math-practice": "Math Practice Quiz",
  "gpa-calculator": "GPA Calculator",
  "typing-speed-test": "Typing Speed & Accuracy Test",
  "focus-timer": "Focus & Break Timer",
  "word-to-pdf-converter": "Word to PDF Converter",
  "pdf-tools": "PDF Merge, Extract & Rotate",
  "pdf-to-image-converter": "PDF to Image Converter",
  "image-to-pdf": "Image to PDF Converter",
  "signature-maker": "Signature Maker",
  "photo-collage-maker": "Photo Collage Maker",
  "image-compressor": "Image Compressor & Resizer",
  "color-converter": "Color Converter",
  "qr-code-generator": "QR Code Generator",
  "online-notepad": "Online Notepad",
  "word-counter": "Word Counter",
  "text-cleaner": "Text Cleaner & Duplicate Line Remover",
  "case-converter": "Case Converter",
  "text-diff-checker": "Text Diff Checker",
  "subtitle-to-transcript": "Subtitle to Transcript Converter",
  "text-to-speech": "Text to Speech Reader",
  "resume-builder": "Resume Builder",
  "savings-goal-calculator": "Savings Goal Calculator",
  "debt-payoff-calculator": "Debt Payoff Calculator",
  "loan-calculator": "Loan Calculator",
  "salary-overtime-calculator": "Salary & Overtime Calculator",
  "car-payment-calculator": "Car Payment Calculator",
  "fuel-cost-calculator": "Fuel Cost Calculator",
  "bill-splitter": "Bill Splitter & Tip Calculator",
  "discount-calculator": "Discount Calculator",
  "percentage-calculator": "Percentage Calculator",
  "wholesale-deal-calculator": "Wholesale Deal Calculator",
  "renovation-budget-planner": "Renovation Budget Planner",
  "house-flip-profit-calculator": "House Flip Profit Calculator",
  "rental-cash-flow-calculator": "Rental Cash Flow Calculator",
  "mortgage-calculator": "Mortgage Calculator",
  "seller-profit-calculator": "Seller Profit Calculator",
  "business-expense-calculator": "Business Expense Calculator",
  "invoice-generator": "Invoice Generator",
  "utm-link-builder": "UTM Campaign Link Builder",
  "daily-task-planner": "Daily Task Planner",
  "habit-tracker": "Weekly Habit Tracker",
  "grocery-list": "Grocery List Maker",
  "calendar-generator": "Calendar Generator",
  "date-difference-calculator": "Date Difference & Weekday Calculator",
  "live-digital-clock": "Live Digital & Analog World Clock",
  "world-time-converter": "World Time Converter",
  "age-calculator": "Age Calculator",
  "unit-converter": "Unit Converter",
  "sudoku": "Sudoku",
  "memory-game": "Memory Game",
  "random-number-generator": "Random Number Generator",
  "json-formatter": "JSON Formatter & Validator",
  "json-to-csv-converter": "JSON to CSV Converter",
  "csv-to-json-converter": "CSV to JSON Converter",
  "yaml-to-json-converter": "YAML to JSON Converter",
  "regex-tester": "Regex Tester",
  "base64-encoder-decoder": "Base64 Encoder & Decoder",
  "url-encoder-decoder": "URL Encoder & Decoder",
  "html-entity-encoder-decoder": "HTML Entity Encoder & Decoder",
  "uuid-generator": "UUID Generator",
  "unix-timestamp-converter": "Unix Timestamp Converter",
  "password-generator": "Password Generator",
  "ai-prompt-builder": "AI Prompt Builder",
  "ai-text-redactor": "AI Text Redactor",
  "ai-token-cost-estimator": "AI Token & Cost Estimator",
  "ai-jsonl-validator": "AI Dataset JSONL Validator"
};
const UTILITY_GROUP:Record<string,string>={
  "AI assistants": "ai-prep",
  "Research & learning": "study",
  "Images & design": "visual",
  "Video": "visual",
  "Writing": "writing",
  "Voice & music": "writing",
  "Coding": "code",
  "Productivity": "daily",
  "Presentations": "documents",
  "Design": "visual",
  "Marketing & SEO": "business",
  "Local AI": "ai-prep",
  "AI Models & Platforms": "ai-prep",
  "Data & analytics": "code",
  "Customer support": "business"
};
export function guideNavigation(slug:string){
 const category=Object.keys(AI_GROUPS).find(key=>AI_GROUPS[key].some(item=>item.slug===slug));
 if(!category)return undefined;
 const list=AI_GROUPS[category],i=list.findIndex(item=>item.slug===slug);
 const alternatives=[...new Set([list[(i+1)%list.length],list[(i+list.length-1)%list.length],list[(i+2)%list.length]])].filter(item=>item.slug!==slug);
 // Very small categories still have onward links to neighboring guides.
 if(alternatives.length<2){const keys=Object.keys(AI_GROUPS); for(const item of AI_GROUPS[keys[(keys.indexOf(category)+1)%keys.length]]){if(alternatives.length===3)break;if(!alternatives.some(x=>x.slug===item.slug))alternatives.push(item);}}
 const workflow=workflowById(UTILITY_GROUP[category]);
 return {category,alternatives,workflow,utilities:(workflow?.slugs.slice(0,3)??[]).map(key=>({slug:key,name:LABELS[key]}))};
}
