// Master project data synchronized directly with Siva's verified resumes.
// Includes enterprise production work (Tata Communications) and flagship AI/DevOps systems.

export type ProjectImage = {
  url: string;
  caption: string;
  technicalDetails: string;
};

export type ProjectArchitecture = {
  description: string;
  flow: string[];
  metrics: { label: string; value: string }[];
};

export type Project = {
  id: string;
  title: string;
  tagline: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  steps: string[];
  github: string;
  demoUrl?: string;
  demoKind?: 'weather' | 'rag' | '';
  images: [ProjectImage, ProjectImage];
  architecture: ProjectArchitecture;
};

export const projects: Project[] = [
  {
    id: 'rag-chatbot',
    title: 'RAG Document Intelligence Studio',
    tagline: 'Upload a PDF, DOCX or TXT file, ask a question, and get an answer with the passages it came from',
    role: 'Generative AI & LLM Project',
    summary:
      'A document question-answering service. You upload a PDF, DOCX or TXT file and ask a question; a Django REST backend reads the file, splits it into overlapping chunks, ranks them against the question (embedding similarity when sentence-transformers is installed, keyword ranking otherwise) and answers with a local LLM through Ollama (Qwen2.5) when one is available, or with the best-matching sentences when it is not. The answer streams to the client over server-sent events next to the source passages.',
    highlights: [
      'Reads PDF (pypdf), DOCX (python-docx) and TXT uploads, up to 10 MB',
      'Splits the text into overlapping chunks of about 450 characters and searches the whole document, not just the start',
      'Two retrieval modes: MiniLM embeddings with cosine similarity (optional) or BM25-style keyword ranking (default)',
      'Optional local LLM through Ollama (qwen2.5:3b, temperature 0.2) with a prompt that restricts answers to the document text',
      'Works without a model too: when Ollama is not reachable it returns the best-matching sentences, so the demo never dead-ends',
      'Streams the answer over server-sent events and shows the matched passages for each question',
    ],
    stack: ['Python', 'Django', 'Django REST Framework', 'pypdf', 'python-docx', 'Ollama (optional)', 'Qwen2.5 (optional)', 'Sentence-Transformers (optional)', 'React Native'],
    steps: [
      'Upload a file and ask a question',
      'Extract text from the PDF, DOCX or TXT file',
      'Split into overlapping chunks across the whole document',
      'Rank chunks against the question and keep the top 3 passages',
      'Answer with a local LLM (Ollama) or with the best-matching sentences',
      'Stream the answer and show the source passages',
    ],
    github: 'https://github.com/Sivakumarannam/rag-chatbot-langchain-ollama',
    demoKind: 'rag',
    images: [
      {
        url: '/images/projects/rag_1.jpg',
        caption: 'Interface concept (mockup)',
        technicalDetails:
          'A design concept for the document Q&A interface. The working interface is the live demo further down this page.',
      },
      {
        url: '/images/projects/rag_2.jpg',
        caption: 'Retrieval & generation pipeline (illustrative)',
        technicalDetails:
          'Illustrative diagram of the full design. The running code ranks passages with embeddings or keyword search (it does not use FAISS) and calls Ollama only when one is reachable. The step list below is the exact request flow.',
      },
    ],
    architecture: {
      description:
        'The backend does all the work on each request: it extracts the text, chunks it, ranks the chunks against the question and builds the answer. Retrieval uses sentence-transformers embeddings (all-MiniLM-L6-v2) when that package is installed and BM25-style keyword ranking otherwise. Answer generation is optional: if an Ollama server with a model such as qwen2.5:3b is reachable, the document text and the question go to it and tokens are streamed back; if not, the service returns the best-matching sentences instead. Uploaded files are processed in memory and are not stored.',
      flow: [
        'Upload ➔ The app sends the file and the question to /api/rag/stream/',
        'Extract & Chunk ➔ pypdf, python-docx or plain text, then overlapping chunks of about 450 characters',
        'Retrieve ➔ Top 3 passages by embedding similarity (if installed) or BM25-style keyword ranking',
        'Answer ➔ Ollama (Qwen2.5) when reachable, otherwise the best-matching sentences from the document',
        'Stream ➔ The answer streams back over server-sent events together with the source passages',
      ],
      metrics: [
        { label: 'Supported files', value: 'PDF · DOCX · TXT' },
        { label: 'Max upload', value: '10 MB' },
        { label: 'Passages used', value: 'Top 3' },
        { label: 'Answer modes', value: 'LLM or extractive' },
      ],
    },
  },
  {
    id: 'weather-app',
    title: 'Real-Time Weather Microservice',
    tagline: 'Geocoding resolver & meteorological forecast microservice',
    role: 'Full-Stack Microservice',
    summary:
      "A small Django REST service that turns a city name into current conditions and a 5-day forecast. It calls Open-Meteo's free Geocoding and Forecast APIs (no API key needed), converts WMO weather codes into plain-language conditions, rate-limits each client, and is consumed by a cross-platform Expo client.",
    highlights: [
      'Returns current temperature, feels-like, humidity, wind speed and a 5-day min/max forecast for a city name',
      'Two upstream calls per request: Open-Meteo Geocoding (city to latitude/longitude), then Open-Meteo Forecast',
      'Maps WMO weather codes to readable descriptions and icons, so clients never deal with raw codes',
      'Scoped throttling (30 requests/min per client) plus clear 400 / 404 / 502 errors and 8-second upstream timeouts',
      'Expo / React Native client for web, Android and iOS',
    ],
    stack: ['Python', 'Django', 'Django REST Framework', 'REST API', 'Open-Meteo', 'React Native', 'Expo'],
    steps: [
      'Client sends a city name to /api/weather/',
      'Django checks the rate limit (30 requests/min)',
      'Open-Meteo Geocoding resolves the city to latitude and longitude',
      'Open-Meteo Forecast returns current conditions and 5 daily forecasts',
      'Backend maps WMO codes to descriptions and icons',
      'Client renders the current weather and the 5-day forecast',
    ],
    github: 'https://github.com/Sivakumarannam/weather_API_Backup',
    demoKind: 'weather',
    images: [
      {
        url: '/images/projects/weather_1.jpg',
        caption: 'Glassmorphic 5-Day Weather & Meteorological Forecast Studio',
        technicalDetails:
          'Dark-mode glassmorphic interface showing live temperature, humidity, wind speed, pressure, and hourly forecast telemetry.',
      },
      {
        url: '/images/projects/weather_2.jpg',
        caption: 'Architecture overview (illustrative)',
        technicalDetails:
          'The client calls the Django REST API, which resolves the city with Open-Meteo Geocoding, fetches the forecast from Open-Meteo, and returns a normalized JSON response. Simplified diagram: the step list below is the exact request flow.',
      },
    ],
    architecture: {
      description:
        'Weather data comes from Open-Meteo (open-meteo.com), a free open weather API that needs no API key. The Django service sits between the app and Open-Meteo: it validates the city name, calls the Geocoding API to get coordinates, calls the Forecast API for current conditions plus 5 daily forecasts, converts WMO weather codes into text and icons, and returns one small JSON payload. Each client is limited to 30 requests per minute.',
      flow: [
        'Client Request ➔ The app sends GET /api/weather/?city=<name> to the Django API',
        'Rate Limit ➔ DRF scoped throttling allows 30 requests per minute per client',
        'Geocoding ➔ Open-Meteo Geocoding API turns the city name into latitude and longitude',
        'Forecast ➔ Open-Meteo Forecast API returns current conditions and a 5-day daily forecast',
        'Normalize ➔ WMO weather codes become readable descriptions and icons, then JSON is returned',
      ],
      metrics: [
        { label: 'Weather data source', value: 'Open-Meteo' },
        { label: 'Forecast length', value: '5 days' },
        { label: 'Rate limit', value: '30 req/min' },
        { label: 'Typical response', value: '~1.4 s' },
      ],
    },
  },
];
