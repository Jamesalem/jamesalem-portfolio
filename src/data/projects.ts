import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'CareSynC',
    description: 'A secure patient care coordination platform designed for healthcare teams to seamlessly collaborate, manage patient records, and automate clinical workflows.',
    problem: 'Healthcare providers struggled with fragmented patient data and poor care coordination',
    solution: 'Built a comprehensive platform integrating patient records, appointments, and care workflows',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Prisma'],
    githubUrl: 'https://github.com/jamesalem/caresync',
    image: '/projects/caresync.png',
  },
  {
    id: '2',
    title: 'SEO Audit Tool',
    description: 'An automated SaaS application that crawls web architectures in real time, compiling deep performance reports and generating actionable SEO suggestions.',
    problem: 'Small businesses and indie hackers lacked access to expensive, user-friendly SEO tools',
    solution: 'Developed an affordable SaaS tool with automated crawler diagnostics and SEO recommendations',
    technologies: ['React', 'Node.js', 'MongoDB', 'Puppeteer', 'Express'],
    githubUrl: 'https://github.com/jamesalem/seo-audit-tool',
    image: '/projects/seo-audit.png',
  },
  {
    id: '3',
    title: 'CBTPracticon',
    description: 'A socio-educational SaaS platform enabling real-time computer-based exam practice with synchronized peer learning groups, live discussion rooms, and detailed performance analytics.',
    problem: 'Learners needed an engaging, interactive platform to practice real-time computer-based tests with peer collaboration and instant feedback',
    solution: 'Built a comprehensive socio-educational platform featuring real-time CBT practice sessions, integrated chat functionality, progress tracking, and cross-platform support',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Socket.io', 'Tailwind CSS'],
    githubUrl: 'https://github.com/jamesalem/cbtpracticon',
    image: '/projects/cbtpracticon.png',
  },
];
