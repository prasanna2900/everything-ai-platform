const ais = [
    {
        image: "chat logo2.jpg",
        description: "OpenAI's conversational AI for answering questions, coding, writing, learning, brainstorming, and productivity.",
        name: "chatgpt",
        displayName: "ChatGPT",
        developer: "OpenAI",
        developerDesc: "OpenAI is an artificial intelligence research and technology company founded in 2015. Its mission is to develop AI that benefits humanity. The company is known for creating state-of-the-art models such as GPT-4o, GPT-4, DALL·E, and Codex.",
        websiteUrl: "https://chatgpt.com",
        pricing: "Freemium ($20/mo for Plus)",
        releaseYear: "2022",
        useCases: ["Text Generation", "Programming", "Data Analysis", "Chatbot"],
        keyFeatures: [
            "Advanced reasoning and problem-solving via GPT-4o.",
            "Multimodal integration supporting text, voice, and image uploads.",
            "Custom GPTs directory to create and share custom assistants.",
            "Advanced Data Analysis tools for running code and plotting charts."
        ],
        platforms: [
            { name: "🌐 Web", desc: "Access ChatGPT directly through your web browser without installing any software." },
            { name: "📱 Android", desc: "Use the official ChatGPT app on Android devices for AI chat, voice, and productivity on the go." },
            { name: "📱 iPhone (iOS)", desc: "The official iOS app lets you chat with ChatGPT, use voice features, and access your conversations anywhere." },
            { name: "💻 Windows", desc: "The ChatGPT desktop app for Windows provides quick access, a dedicated workspace, and seamless AI assistance." },
            { name: "💻 macOS", desc: "The native macOS app offers a smooth desktop experience with AI chat, voice support, and productivity tools." }
        ]
    },
    {
        image: "Gemini_logo.png",
        description: "Google Gemini is an advanced AI assistant that helps with writing, coding, research, brainstorming, learning, and generating text and images.",
        name: "gemini",
        displayName: "Gemini",
        developer: "Google",
        developerDesc: "Google AI is a division of Google dedicated to artificial intelligence. Gemini (formerly Bard) represents Google's most capable family of multimodal models, built from the ground up to operate across text, code, images, audio, and video.",
        websiteUrl: "https://gemini.google.com",
        pricing: "Freemium ($20/mo for Advanced)",
        releaseYear: "2023",
        useCases: ["Multimodal Chat", "Research", "Workspace Assist", "Coding"],
        keyFeatures: [
            "Native multimodal processing across text, audio, images, and video.",
            "Massive context window support (up to 2 million tokens in Pro version).",
            "Deep integration with Google Workspace (Docs, Gmail, Sheets, etc.).",
            "Advanced coding engine with multi-language code generation."
        ],
        platforms: [
            { name: "🌐 Web", desc: "Access Google Gemini directly via web browser at gemini.google.com." },
            { name: "📱 Android", desc: "Integrated assistant on Android devices, replacing or supplementing Google Assistant." },
            { name: "📱 iPhone (iOS)", desc: "Accessible via the dedicated Gemini tab in the official Google app for iOS." },
            { name: "💻 Workspace", desc: "Deeply integrated into Google Workspace apps like Docs, Gmail, Sheets, and Slides for generative writing." }
        ]
    },
    {
        image: "perplexity logo.png222.png",
        description: "AI-powered search and answer engine for research, real-time information, writing, coding, and source-backed responses.",
        name: "perplexity",
        displayName: "Perplexity",
        developer: "Perplexity AI",
        developerDesc: "Perplexity AI was founded in 2022 by a team of search and AI experts. It acts as an answer engine that delivers extremely accurate, real-time answers to queries, complete with citations, web links, and follow-up prompts.",
        websiteUrl: "https://www.perplexity.ai",
        pricing: "Freemium ($20/mo for Pro)",
        releaseYear: "2022",
        useCases: ["AI Search", "Academic Research", "Fact Checking", "Source Finding"],
        keyFeatures: [
            "Real-time web crawling with direct source citation and links.",
            "Pro Search feature for multi-step agentic reasoning and query planning.",
            "Model selector supporting GPT-4o, Claude 3.5 Sonnet, and Gemini Pro.",
            "Collections feature to organize threads and share source findings."
        ],
        platforms: [
            { name: "🌐 Web", desc: "Experience full-featured conversational search and thread organization directly on the web." },
            { name: "📱 Android / iOS", desc: "Dedicated mobile apps optimized for voice searching and quick, on-the-go queries with source citations." },
            { name: "💻 Browser Extension", desc: "Chrome and Edge extensions that allow users to query page contents or search the web instantly." }
        ]
    },
    {
        image: "claude logo.jpg",
        description: "Anthropic's AI assistant for writing, coding, research, reasoning, document analysis, and productive conversations with a focus on safety and accuracy.",
        name: "claude",
        displayName: "Claude",
        developer: "Anthropic",
        developerDesc: "Anthropic is an AI safety and research company founded in 2021 by former OpenAI members. Anthropic focuses on building helpful, honest, and harmless AI systems, pioneered by their flagship Claude models known for strong reasoning and safety features.",
        websiteUrl: "https://claude.ai",
        pricing: "Freemium ($20/mo for Pro)",
        releaseYear: "2023",
        useCases: ["Software Dev", "Technical Writing", "Long Document Analysis"],
        keyFeatures: [
            "Claude 3.5 Sonnet provides state-of-the-art coding and reasoning.",
            "Artifacts feature creates dedicated workspace windows for code, SVG, or HTML.",
            "Huge 200k token context window for reading entire codebases or research books.",
            "Alignment techniques focused on safety, reliability, and honest steerability."
        ],
        platforms: [
            { name: "🌐 Web", desc: "Access Claude on the web for text analysis, long-form writing, programming help, and file uploads." },
            { name: "📱 iOS / Android", desc: "Official apps providing mobile access to Anthropic's Claude 3.5 Sonnet and other models." },
            { name: "💻 Desktop Apps", desc: "Dedicated desktop applications for Windows and macOS to integrate Claude directly into your workflow." }
        ]
    },
    {
        image: "grok ai logo.jpg",
        description: "xAI's AI assistant for real-time search, coding, writing, research, reasoning, and image generation.",
        name: "grok",
        displayName: "Grok",
        developer: "xAI",
        developerDesc: "xAI is an artificial intelligence startup founded by Elon Musk in 2023. Grok is designed to answer questions with a bit of wit and has a rebellious streak, utilizing real-time data from the X social media platform.",
        websiteUrl: "https://grok.com",
        pricing: "Premium ($8/mo for X Premium)",
        releaseYear: "2023",
        useCases: ["Real-time News", "Unfiltered Chat", "Social Media Insights", "Image Gen"],
        keyFeatures: [
            "Real-time integration with X (formerly Twitter) social media posts.",
            "Two distinct modes: 'Fun Mode' (witty/sarcastic responses) and 'Regular Mode'.",
            "High-fidelity image generation capabilities powered by FLUX models.",
            "Strong mathematical and coding benchmarks with prompt versatility."
        ],
        platforms: [
            { name: "🌐 Web / X Platform", desc: "Available for Premium and Premium+ users directly within X.com and at Grok.com." },
            { name: "📱 Mobile Apps", desc: "Fully integrated into the X (Twitter) mobile application for iOS and Android." }
        ]
    },
    {
        image: "copilot_logo.png",
        description: "Microsoft's productivity assistant powered by GPT-4o, providing search answers, code generation, and image creation.",
        name: "copilot",
        displayName: "Copilot",
        developer: "Microsoft",
        developerDesc: "Microsoft Copilot is a major artificial intelligence assistant developed by Microsoft. Launched in 2023, it leverages OpenAI's GPT-4 large language models and is integrated across Microsoft Windows, Edge, and Office 365 services.",
        websiteUrl: "https://copilot.microsoft.com",
        pricing: "Freemium ($20/mo for M365 Copilot)",
        releaseYear: "2023",
        useCases: ["IDE Auto-completion", "Office Productivity", "Web Search Assist"],
        keyFeatures: [
            "Deep integration with IDEs (VS Code, Visual Studio) as GitHub Copilot.",
            "Microsoft 365 integration inside Word, Excel, PowerPoint, and Outlook.",
            "Free access to GPT-4o models and DALL-E 3 image generation.",
            "Built-in Windows 11 operating system level virtual assistant."
        ],
        platforms: [
            { name: "🌐 Web", desc: "Access Copilot directly in any web browser at copilot.microsoft.com." },
            { name: "💻 Windows / macOS", desc: "Built-in Copilot key on new Windows 11 PCs and downloadable apps on macOS." },
            { name: "📱 Mobile Apps", desc: "Dedicated Android and iOS apps for chatting, writing, and DALL-E image generation." },
            { name: "🏢 Microsoft 365", desc: "Paid integration inside Word, Excel, PowerPoint, and Outlook for business productivity." }
        ]
    },
    {
        image: "midjourney_logo.png",
        description: "An independent research lab exploring new mediums of thought, specializing in text-to-image generative AI.",
        name: "midjourney",
        displayName: "Midjourney",
        developer: "Midjourney Inc.",
        developerDesc: "Midjourney is an independent research lab based in San Francisco. It developed the popular self-titled generative artificial intelligence program which generates highly detailed, artistic images from natural language descriptions (prompts).",
        websiteUrl: "https://www.midjourney.com",
        pricing: "Paid (Plans start at $10/mo)",
        releaseYear: "2022",
        useCases: ["Digital Art", "Concept Design", "Commercial Assets", "Photo Editing"],
        keyFeatures: [
            "Unrivaled stylistic quality, realism, and aesthetic consistency.",
            "Control over aspect ratio, styles, variations, and image-to-image prompts.",
            "Inpainting, outpainting (zoom out), and pan controls directly on the canvas.",
            "Community showcase for sharing prompts and finding creative inspiration."
        ],
        platforms: [
            { name: "💬 Discord Bot", desc: "Generate and upscale images by joining their official Discord server or inviting their bot." },
            { name: "🌐 Web alpha", desc: "Dedicated web interface available for power users who have generated over 100 images." }
        ]
    },
    {
        image: "deepl_logo.png",
        description: "A highly accurate translator utilizing advanced neural networks to translate text and documents naturally.",
        name: "deepl",
        displayName: "DeepL Translate",
        developer: "DeepL SE",
        developerDesc: "DeepL is a German AI company founded in 2017. DeepL Translate is widely considered one of the world's most accurate and nuanced translation tools, translating texts, documents, and speech across 30+ languages.",
        websiteUrl: "https://www.deepl.com",
        pricing: "Freemium (Pro starts at $8.74/mo)",
        releaseYear: "2017",
        useCases: ["Localization", "Document Translation", "Tone Correction"],
        keyFeatures: [
            "State-of-the-art neural network translations outperforming competitors.",
            "DeepL Write helper to rephrase, fix grammar, and adjust translation tone.",
            "Document translation (PDF, Word, PPT) preserving original layout styles.",
            "Custom Glossary lists to enforce specific industry term translations."
        ],
        platforms: [
            { name: "🌐 Web", desc: "Translate text and upload documents (PDF, Word, PPT) directly on deepL.com." },
            { name: "💻 Desktop Apps", desc: "Native applications for Windows and macOS with global hotkeys for instant translation." },
            { name: "📱 Mobile Apps", desc: "Official apps on iOS and Android for real-time camera translation, speech, and text input." },
            { name: "🧩 Browser Extensions", desc: "Chrome, Edge, and Firefox extensions to translate selected text on any web page." }
        ]
    },
    {
        image: "dalle_logo.png",
        description: "OpenAI's state-of-the-art text-to-image generator, producing highly realistic and stylistically diverse images.",
        name: "dalle",
        displayName: "DALL-E 3",
        developer: "OpenAI",
        developerDesc: "DALL-E, DALL-E 2, and DALL-E 3 are text-to-image models developed by OpenAI. They use deep learning methodologies to synthesize highly detailed, creative digital images from natural language textual prompts.",
        websiteUrl: "https://openai.com/dall-e-3",
        pricing: "Freemium (via ChatGPT Plus or Copilot)",
        releaseYear: "2021",
        useCases: ["Illustration", "Marketing Design", "Storyboarding"],
        keyFeatures: [
            "Advanced prompt adherence, rendering precise details and textual labels.",
            "Seamless inline prompts and image modifications via ChatGPT chat interfaces.",
            "Flexible output formats and styles (oil painting, photography, vector, etc.).",
            "Developer API support for integrating custom generative image pipelines."
        ],
        platforms: [
            { name: "💬 ChatGPT Integration", desc: "DALL-E 3 is built directly into ChatGPT Plus, Team, and Enterprise accounts for inline image generation." },
            { name: "🌐 Bing Image Creator", desc: "Access DALL-E 3 for free through Microsoft Copilot and Bing Image Creator." },
            { name: "⚙️ API Integration", desc: "Developers can access DALL-E models via OpenAI's commercial API services." }
        ]
    }
];
