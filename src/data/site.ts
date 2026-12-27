// Every fact shown on the site lives here. The wording follows the LinkedIn
// profile, so change both together.

export const site = {
  url: 'https://www.jamesalem.dev',
  name: 'Iyanuoluwa Akeju',
  title: 'Iyanuoluwa Akeju, founder and software engineer',
  description:
    'Founder and director of Jamesalem Ltd, and the engineer behind CBTPracticon, online exams and practice for schools and tutorial centres.',
  email: 'founder@jamesalem.com',
  linkedin: 'https://www.linkedin.com/in/iyanuoluwa-akeju/',
  github: 'https://github.com/Jamesalem',
  company: 'https://jamesalem.com',
  product: 'https://www.cbtpracticon.com',
}

export const nav = [
  { label: 'CBTPracticon', href: '#cbtpracticon' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const answers = [
  {
    letter: 'A',
    label: 'The founder of a software company',
    note: 'True, but not the whole answer. I founded Jamesalem Ltd, a UK software company, in December 2026.',
  },
  {
    letter: 'B',
    label: 'The engineer who writes the code',
    note: 'True, but not the whole answer. I designed and built CBTPracticon end to end.',
  },
  {
    letter: 'C',
    label: 'Someone careful about AI in education',
    note: 'True, but not the whole answer. I want clear limits by age, and a person making the decisions that matter.',
  },
  {
    letter: 'D',
    label: 'All of the above',
    note: 'Correct. Engineer first, founder since December 2026, and careful about both.',
  },
]

export const rules = [
  {
    title: 'A teacher has the last word',
    text: 'When a learner is under 18, a mark suggested by AI does not count until a teacher accepts it.',
  },
  {
    title: 'A lost connection does not lose the work',
    text: 'Answers stay on the learner’s device until they can be sent.',
  },
  {
    title: 'Young people start protected',
    text: 'Under-18 accounts begin with the most private settings.',
  },
  {
    title: 'A camera check is explained first',
    text: 'It looks for whether a face is present. It does not recognise who someone is.',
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
    text: 'Runs business workflows with AI steps, and stops for a person to approve the risky ones. Every step goes into a hash-chained audit log.',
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

export const education = [
  {
    title: 'MA, Health and Social Care Leadership',
    detail: 'Bishop Grosseteste University, 2026. Distinction',
  },
  { title: 'BSc, Microbiology', detail: 'University of Ilorin, 2023' },
]

export const certificates = [
  { title: 'Claude Code 101', detail: 'Anthropic, 2026' },
  { title: 'GDPR Data Protection, Level 5', detail: 'Apex Learning, 2026' },
  { title: 'Google Project Management', detail: 'Google, 2025' },
  { title: 'Foundational C#', detail: 'freeCodeCamp with Microsoft, 2025' },
]

export const skills = [
  { area: 'Web and mobile', list: 'React, Next.js, React Native, TypeScript, Tailwind CSS' },
  { area: 'Server', list: 'Node.js, Express, Python (FastAPI, Flask), REST APIs, WebSockets' },
  { area: 'Data', list: 'PostgreSQL, Redis, MongoDB' },
  { area: 'Cloud', list: 'Google Cloud, AWS, Azure, Docker, CI/CD' },
  { area: 'AI', list: 'Retrieval (RAG), agent workflows, evaluation and guardrails' },
]
