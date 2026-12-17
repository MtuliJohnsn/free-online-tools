// Lightweight guide metadata for crosslinks; verified against the article content at build time.
export const LEARNING_GUIDE_INDEX = [
  {
    "slug": "qr-codes-that-scan",
    "category": "Digital files & visuals",
    "title": "Make a QR code that still scans after printing",
    "description": "A practical QR code printing workflow with original sizing examples, a reproducible scan-test matrix and guidance for static links and centered names.",
    "tools": [
      [
        "qr-code-generator",
        "QR Code Generator"
      ],
      [
        "image-compressor",
        "Image Compressor & Resizer"
      ]
    ]
  },
  {
    "slug": "json-validation-with-real-examples",
    "category": "Digital workflows",
    "title": "Validate JSON without losing important data",
    "description": "Use original sample records to understand JSON syntax, types, duplicate keys, large identifiers, formatting and schema checks before importing data.",
    "tools": [
      [
        "json-formatter",
        "JSON Formatter & Validator"
      ],
      [
        "text-diff-checker",
        "Text Diff Checker"
      ],
      [
        "json-to-csv-converter",
        "JSON to CSV Converter"
      ],
      [
        "ai-jsonl-validator",
        "JSONL Validator"
      ]
    ]
  },
  {
    "slug": "build-a-vocabulary-flashcard-system",
    "category": "Study & learning",
    "title": "Build a vocabulary flashcard system that tests understanding",
    "description": "An original seven-day vocabulary practice routine with example cards, context challenges, review intervals and a reproducible self-check worksheet.",
    "tools": [
      [
        "english-vocabulary-quiz",
        "English Vocabulary Quiz"
      ],
      [
        "flashcard-study",
        "Flashcard Study Tool"
      ],
      [
        "focus-timer",
        "Focus & Break Timer"
      ],
      [
        "online-notepad",
        "Online Notepad"
      ]
    ]
  }
] as const;
