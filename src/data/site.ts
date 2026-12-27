// Every fact shown on the site lives here. The wording follows the LinkedIn
// profile, so change both together. Only software work belongs here: leave out
// other jobs, degrees and certificates even where LinkedIn lists them.

export const site = {
  url: 'https://www.jamesalem.dev',
  name: 'Iyanuoluwa Akeju',
  title: 'Iyanuoluwa Akeju, full-stack and AI engineer',
  description:
    'Full-stack and AI engineer, and founder of Jamesalem Ltd. I design, build and run web apps, mobile apps and AI systems.',
  email: 'founder@jamesalem.com',
  linkedin: 'https://www.linkedin.com/in/iyanuoluwa-akeju/',
  github: 'https://github.com/Jamesalem',
  company: 'https://jamesalem.com',
  product: 'https://www.cbtpracticon.com',
}

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Open source', href: '#open-source' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

// Drawn in the opening panel. Each row passes work down to the next one, and
// every part named here was checked against the code.
export const systems = [
  {
    name: 'CBTPracticon',
    note: 'An online testing platform. Opens 29 January 2027.',
    rows: [
      [
        { part: 'Web app', tech: 'React' },
        { part: 'Mobile app', tech: 'React Native' },
      ],
      [{ part: 'Server', tech: 'Node.js, Express, Socket.IO' }],
      [
        { part: 'Database', tech: 'PostgreSQL' },
        { part: 'AI services', tech: 'Python, FastAPI' },
      ],
    ],
  },
  {
    name: 'EvalPulse',
    note: 'Compares language models on quality and cost. Open source.',
    rows: [
      [{ part: 'Dashboard and API', tech: 'React, Go' }],
      [{ part: 'Job queue', tech: 'Redis Streams' }],
      [{ part: 'Workers', tech: 'Go' }],
      [{ part: 'Models', tech: 'Gemini, OpenAI, Claude, Ollama' }],
    ],
  },
  {
    name: 'SyncPulse',
    note: 'A shared canvas that keeps working offline. Open source.',
    rows: [
      [{ part: 'Canvas', tech: 'TypeScript, PixiJS' }],
      [{ part: 'Shared document', tech: 'Yjs' }],
      [
        { part: 'Copy on the device', tech: 'IndexedDB' },
        { part: 'Sync server', tech: 'Node.js, WebSockets' },
      ],
    ],
  },
]

export const services = [
  {
    title: 'Full-stack engineering',
    text: 'Web and mobile products, from the interface to the API and the database behind it.',
    tools: 'React, Next.js, React Native, TypeScript, Node.js, Express, PostgreSQL, Redis, MongoDB',
  },
  {
    title: 'AI engineering',
    text: 'Features built on language models, with testing, limits and a person in control where it matters.',
    tools: 'Python, FastAPI, retrieval (RAG), agent workflows, evaluation, guardrails',
  },
  {
    title: 'Cloud and delivery',
    text: 'Packaging, releasing and running software so that changes reach users safely.',
    tools: 'Google Cloud, AWS, Azure, Docker, CI/CD',
  },
]

export const openSource = [
  {
    name: 'RepoPulse',
    text: 'Maps how a Python codebase fits together, finds circular imports and leaked secrets, and passes a trimmed summary to AI coding tools. It runs on your own machine.',
    stack: 'Python, MCP',
    code: 'https://github.com/Jamesalem/repo-pulse',
  },
  {
    name: 'FlowPulse',
    text: 'A workflow engine that stops for a person to approve risky steps and keeps a hash-chained audit log. Its AI step is simulated in this version.',
    stack: 'TypeScript, Next.js, PostgreSQL, Redis',
    code: 'https://github.com/Jamesalem/flow-pulse',
    demo: 'https://flow-pulse-rouge.vercel.app',
  },
  {
    name: 'EvalPulse',
    text: 'Tests language models side by side, tracks what each run costs, and warns when quality drops against a baseline.',
    stack: 'Go, Redis Streams, React',
    code: 'https://github.com/Jamesalem/eval-pulse',
  },
  {
    name: 'SyncPulse',
    text: 'A shared drawing canvas that keeps working offline and merges everyone’s changes when they reconnect.',
    stack: 'TypeScript, Yjs, PixiJS',
    code: 'https://github.com/Jamesalem/sync-pulse',
  },
  {
    name: 'Expense Tracker',
    text: 'An Android app for money and time. It has no internet permission, so what you record stays on your phone.',
    stack: 'Kotlin',
    code: 'https://github.com/Jamesalem/ExpenseTracker',
  },
]

export const experience = [
  {
    role: 'Founder and Director',
    place: 'Jamesalem Ltd',
    dates: 'December 2026 to present',
    text: 'A UK software company that builds its own products and takes on software projects for clients. I lead product, engineering and strategy, and I am responsible for data protection, online safety and the responsible use of AI.',
  },
  {
    role: 'Founder',
    place: 'Jamesalem Nigeria Limited',
    dates: 'December 2026 to present',
    text: 'A Nigerian software company that builds, sells and supports software for clients in Nigeria. It is run by its managing director and board.',
  },
  {
    role: 'Lead Software Developer',
    place: 'Jamesalem Group, self-employed',
    dates: 'August 2022 to September 2025',
    text: 'Designed and deployed web applications and SaaS platforms with React, Node.js, TypeScript and PostgreSQL. Built multi-tenant systems with role-based access, and packaged and released them with Docker and CI/CD.',
  },
  {
    role: 'Software Engineer, internship',
    place: 'Dev Programming Hub',
    dates: 'August 2021 to August 2022',
    text: 'Built responsive interfaces and REST APIs with React, Node.js and Express, and made existing sites faster and more consistent across browsers.',
  },
]

export const certificates = [
  { title: 'Claude Code 101', detail: 'Anthropic, 2026' },
  { title: 'Foundational C#', detail: 'freeCodeCamp with Microsoft, 2025' },
  { title: 'Full-Stack Web Development Bootcamp', detail: 'Udemy, 2024' },
]
