// Task-based navigation: a single source of truth for all free utilities.
export interface ToolWorkflow { id:string; label:string; description:string; accent:string; wash:string; slugs:readonly string[]; bridge:string }
export const TOOL_WORKFLOWS:readonly ToolWorkflow[] = [
  {
    "id": "study",
    "label": "Study & learn",
    "description": "Quiz vocabulary, build flashcards and practice skills.",
    "accent": "#4338ca",
    "wash": "#eef2ff",
    "slugs": [
      "english-vocabulary-quiz",
      "flashcard-study",
      "math-practice",
      "gpa-calculator",
      "typing-speed-test",
      "focus-timer"
    ],
    "bridge": "daily-task-planner"
  },
  {
    "id": "documents",
    "label": "Documents & PDFs",
    "description": "Prepare, combine, convert and sign documents.",
    "accent": "#0369a1",
    "wash": "#e0f2fe",
    "slugs": [
      "word-to-pdf-converter",
      "pdf-tools",
      "pdf-to-image-converter",
      "image-to-pdf",
      "signature-maker"
    ],
    "bridge": "image-compressor"
  },
  {
    "id": "visual",
    "label": "Images & QR codes",
    "description": "Make, optimize and share visual files.",
    "accent": "#be185d",
    "wash": "#fce7f3",
    "slugs": [
      "photo-collage-maker",
      "image-compressor",
      "color-converter",
      "qr-code-generator"
    ],
    "bridge": "utm-link-builder"
  },
  {
    "id": "writing",
    "label": "Writing & editing",
    "description": "Draft, clean, compare and read text.",
    "accent": "#9f1239",
    "wash": "#fff1f2",
    "slugs": [
      "online-notepad",
      "word-counter",
      "text-cleaner",
      "case-converter",
      "text-diff-checker",
      "subtitle-to-transcript",
      "text-to-speech",
      "resume-builder",
      "line-sorter"
    ],
    "bridge": "word-to-pdf-converter"
  },
  {
    "id": "money",
    "label": "Personal finance",
    "description": "Plan savings, borrowing and everyday costs.",
    "accent": "#047857",
    "wash": "#dcfce7",
    "slugs": [
      "savings-goal-calculator",
      "debt-payoff-calculator",
      "loan-calculator",
      "salary-overtime-calculator",
      "car-payment-calculator",
      "fuel-cost-calculator",
      "bill-splitter",
      "discount-calculator",
      "percentage-calculator",
      "work-hours-calculator",
      "compound-growth-calculator"
    ],
    "bridge": "business-expense-calculator"
  },
  {
    "id": "property",
    "label": "Property & renovation",
    "description": "Evaluate a deal, repairs and cash flow.",
    "accent": "#92400e",
    "wash": "#fef3c7",
    "slugs": [
      "wholesale-deal-calculator",
      "renovation-budget-planner",
      "house-flip-profit-calculator",
      "rental-cash-flow-calculator",
      "mortgage-calculator"
    ],
    "bridge": "loan-calculator"
  },
  {
    "id": "business",
    "label": "Business & selling",
    "description": "Track expenses, margins and invoices.",
    "accent": "#0f766e",
    "wash": "#ccfbf1",
    "slugs": [
      "seller-profit-calculator",
      "business-expense-calculator",
      "invoice-generator",
      "utm-link-builder"
    ],
    "bridge": "qr-code-generator"
  },
  {
    "id": "daily",
    "label": "Daily organization",
    "description": "Organize tasks, habits, shopping and dates.",
    "accent": "#6d28d9",
    "wash": "#f3e8ff",
    "slugs": [
      "daily-task-planner",
      "habit-tracker",
      "grocery-list",
      "calendar-generator",
      "date-difference-calculator",
      "live-digital-clock",
      "world-time-converter",
      "age-calculator",
      "unit-converter",
      "stopwatch",
      "countdown-timer"
    ],
    "bridge": "focus-timer"
  },
  {
    "id": "games",
    "label": "Free games & random picks",
    "description": "Play original browser games, solve puzzles and make random choices.",
    "accent": "#b45309",
    "wash": "#fff7ed",
    "slugs": [
      "chess",
      "chase-game",
      "tic-tac-toe",
      "four-in-a-row",
      "sliding-puzzle",
      "minefield-puzzle",
      "trail-garden",
      "reaction-test",
      "sudoku",
      "memory-game",
      "random-number-generator",
      "choice-wheel"
    ],
    "bridge": "math-practice"
  },
  {
    "id": "code",
    "label": "Development & data",
    "description": "Inspect, transform and validate structured information.",
    "accent": "#1d4ed8",
    "wash": "#dbeafe",
    "slugs": [
      "json-formatter",
      "json-to-csv-converter",
      "csv-to-json-converter",
      "yaml-to-json-converter",
      "regex-tester",
      "base64-encoder-decoder",
      "url-encoder-decoder",
      "html-entity-encoder-decoder",
      "uuid-generator",
      "unix-timestamp-converter",
      "password-generator"
    ],
    "bridge": "ai-jsonl-validator"
  },
  {
    "id": "ai-prep",
    "label": "AI workflow utilities",
    "description": "Prepare prompts, clean data and estimate usage.",
    "accent": "#7e22ce",
    "wash": "#f3e8ff",
    "slugs": [
      "ai-prompt-builder",
      "ai-text-redactor",
      "ai-token-cost-estimator",
      "ai-jsonl-validator"
    ],
    "bridge": "json-formatter"
  }
];
const bySlug=new Map(TOOL_WORKFLOWS.flatMap(group=>group.slugs.map(slug=>[slug,group] as const)));
export function workflowFor(slug:string){return bySlug.get(slug);}
export function workflowById(id:string|null){return TOOL_WORKFLOWS.find(group=>group.id===id);}
export function relatedUtilitySlugs(slug:string):string[]{
 const group=workflowFor(slug); if(!group)return [];
 const i=group.slugs.indexOf(slug), n=group.slugs.length;
 return [...new Set([group.slugs[(i+1)%n],group.slugs[(i+n-1)%n],group.bridge,group.slugs[(i+2)%n]])].filter(item=>item!==slug);
}

const GUIDE_PICKS:Record<string,readonly {slug:string;name:string}[]>={
  "study": [
    {
      "slug": "notebooklm",
      "name": "NotebookLM"
    },
    {
      "slug": "perplexity",
      "name": "Perplexity"
    }
  ],
  "documents": [
    {
      "slug": "chatpdf",
      "name": "ChatPDF"
    },
    {
      "slug": "humata-ai",
      "name": "Humata AI"
    }
  ],
  "visual": [
    {
      "slug": "canva",
      "name": "Canva"
    },
    {
      "slug": "photoroom",
      "name": "Photoroom"
    }
  ],
  "writing": [
    {
      "slug": "grammarly",
      "name": "Grammarly"
    },
    {
      "slug": "deepl-write",
      "name": "DeepL Write"
    }
  ],
  "money": [
    {
      "slug": "julius-ai",
      "name": "Julius AI (data analysis)"
    }
  ],
  "property": [
    {
      "slug": "perplexity",
      "name": "Perplexity (research)"
    }
  ],
  "business": [
    {
      "slug": "semrush",
      "name": "Semrush"
    },
    {
      "slug": "canva",
      "name": "Canva"
    }
  ],
  "daily": [
    {
      "slug": "notion-ai",
      "name": "Notion AI"
    },
    {
      "slug": "clickup-ai",
      "name": "ClickUp AI"
    }
  ],
  "games": [
    {
      "slug": "chatgpt",
      "name": "ChatGPT (practice ideas)"
    }
  ],
  "code": [
    {
      "slug": "github-copilot",
      "name": "GitHub Copilot"
    },
    {
      "slug": "cursor",
      "name": "Cursor"
    }
  ],
  "ai-prep": [
    {
      "slug": "chatgpt",
      "name": "ChatGPT"
    },
    {
      "slug": "claude",
      "name": "Claude"
    }
  ]
};
export function workflowGuidePicks(id:string){return GUIDE_PICKS[id]??[];}
