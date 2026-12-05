export interface NavSection {
  id: string;
  cmd: string;
}

export interface AboutHighlight {
  icon: string;
  value: string;
  label: string;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  type: string;
  project: string;
  highlights: ReadonlyArray<string>;
}

export interface Differentiator {
  context: string;
  contribution: string;
  impact: string;
}

export interface Skill {
  name: string;
  /** 0–100 */
  level: number;
}

export interface SkillCategory {
  name: string;
  skills: ReadonlyArray<Skill>;
}

export interface Project {
  hash: string;
  name: string;
  description: string;
  tech: ReadonlyArray<string>;
  url: string;
  type: string;
}

export interface ContactLink {
  command: string;
  label: string;
  url: string;
}

export const CV_FILE_NAME = 'bruno-ramires-CV.pdf';
export const CV_DOWNLOAD_URL = `uploads/${CV_FILE_NAME}`;
export const NAV_SECTIONS: ReadonlyArray<NavSection> = [
  { id: 'about', cmd: './about' },
  { id: 'experience', cmd: 'cat experience.log' },
  { id: 'skills', cmd: 'ls skills/' },
  { id: 'projects', cmd: 'git log' },
  { id: 'contact', cmd: 'ping bruno' },
];

export const HERO_ROLES: ReadonlyArray<string> = [
  'Senior Frontend Engineer',
  'Angular & React Specialist',
  'Legacy Modernization',
  'Design System Architect',
  'Open to Remote',
];

export const HERO_ASCII_NAME = `
 ██████╗ ██████╗ ██╗   ██╗███╗   ██╗ ██████╗ 
 ██╔══██╗██╔══██╗██║   ██║████╗  ██║██╔═══██╗
 ██████╔╝██████╔╝██║   ██║██╔██╗ ██║██║   ██║
 ██╔══██╗██╔══██╗██║   ██║██║╚██╗██║██║   ██║
 ██████╔╝██║  ██║╚██████╔╝██║ ╚████║╚██████╔╝
 ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═══╝ ╚═════╝ 
`.trim();

export const ABOUT_HIGHLIGHTS: ReadonlyArray<AboutHighlight> = [
  { icon: '⚡', value: '7+', label: 'Years' },
  { icon: '🏢', value: '15+', label: 'Clients Served' },
  { icon: '🎓', value: '2', label: 'Degrees' },
  { icon: '🌍', value: 'EN/PT', label: 'Bilingual' },
];

export const EXPERIENCES: ReadonlyArray<Experience> = [
  {
    period: 'Jul 2026 – Present',
    role: 'Software Developer',
    company: 'ilegra',
    type: 'Remote',
    project:
      'Fundacred — Credit portal for students, guarantors, and financial responsibles',
    highlights: [
      'Delivered <strong>6+ modal components</strong> in React with backend integration, async state, and error handling',
      'Standardized the monorepo with ESLint/Prettier running across all workspace packages via a single command',
      'Added unit tests for core flows, reaching <strong>92% coverage</strong> on tested modules',
      'Modernized the legacy codebase and fixed shared-component bugs to prevent regressions',
    ],
  },
  {
    period: 'Jan 2026 – Jul 2026',
    role: 'Software Developer',
    company: 'ilegra',
    type: 'Remote',
    project: 'Krutch — BI product with AI capabilities for sales teams',
    highlights: [
      'Defined frontend architecture from scratch (<strong>Angular 19</strong>, standalone, PWA, Clean Architecture + DDD/CQRS)',
      'Built token-based design system with light/dark/high-contrast theming',
      'Set up design-to-code and AI-assisted workflows: Figma MCP Agent, GitHub Copilot, Claude Code',
      'English-speaking international team',
    ],
  },
  {
    period: 'Jun 2025 – Dec 2025',
    role: 'Software Developer',
    company: 'ilegra',
    type: 'Remote',
    project: 'Thomson Reuters — CPV (Cross Partner Visibility) – Catalyst Team',
    highlights: [
      'Architected project from zero using <strong>Saffron design system</strong>',
      'Achieved <strong>100% unit test coverage</strong>; WCAG accessibility compliance',
      'Used Copilot Chat and Agents for test generation, refactoring, and feature implementation',
    ],
  },
  {
    period: 'Dec 2021 – Jun 2025',
    role: 'Software Developer',
    company: 'ilegra',
    type: 'Remote',
    project: 'Thomson Reuters — Legacy Modernization (3.5 years)',
    highlights: [
      'Modernized legacy frontend systems with <strong>Angular ecosystem</strong>',
      'Built code generators using <strong>Visitor Pattern</strong> (JSON → code pipeline)',
      'Developed Convertible/Non-Convertible screens bridging legacy (CenturAngular) to modern architecture',
      'Pioneered AI adoption by creating Copilot usage guidelines for legacy codebases',
    ],
  },
  {
    period: 'Nov 2020 – Dec 2021',
    role: 'Software Developer PL',
    company: 'ilegra',
    type: 'Hybrid',
    project: 'Banco Agibank — Portal Corban',
    highlights: [
      'Built financial features with <strong>React</strong>, design systems, and third-party libraries',
      'Led frontend feature definition; prototyped in Figma based on UX principles',
      'Scrum/Kanban in cross-functional teams',
    ],
  },
  {
    period: 'Apr 2019 – Nov 2020',
    role: 'Software Developer Intern',
    company: 'ilegra',
    type: 'On-site',
    project: 'Multiple projects — React, Vue.js, Angular',
    highlights: [
      'Worked across React, Vue.js, and Angular on multiple projects',
      'Financial project (Acerta Promotora): React + custom design system',
      'Unit tests (Jest) and integration tests (Cypress)',
    ],
  },
];

export const DIFFERENTIATORS: ReadonlyArray<Differentiator> = [
  {
    context: 'Architecture ownership',
    contribution:
      'Built production frontends from scratch — Angular 19, standalone, PWA, Clean Architecture + DDD/CQRS — and architected another project from zero on a design system.',
    impact: 'Greenfield delivery with structure that scales.',
  },
  {
    context: 'Legacy modernization',
    contribution:
      '3.5 years migrating legacy systems to a modern Angular architecture, including code generators that bridge legacy and modern code.',
    impact: 'Modernization without delivery freezes.',
  },
  {
    context: 'Quality standards',
    contribution:
      '100% unit-test coverage, WCAG accessibility compliance, CI/CD and SonarQube enforced as practice.',
    impact: 'Predictable, production-ready releases.',
  },
  {
    context: 'Technical leadership',
    contribution:
      'Acted as tech lead through code reviews and best practices; created AI-usage guidelines adopted across the team.',
    impact: 'Consistent quality and practices across the team.',
  },
  {
    context: 'Bilingual collaboration',
    contribution:
      'Effective in English and Portuguese, used daily with international clients and distributed teams.',
    impact: 'Fluent communication in remote settings.',
  },
];

export const SKILL_CATEGORIES: ReadonlyArray<SkillCategory> = [
  {
    name: 'Angular',
    skills: [
      { name: 'Standalone Components', level: 95 },
      { name: 'RxJS', level: 92 },
      { name: 'NgRx / Signals', level: 88 },
      { name: 'Angular Material', level: 90 },
      { name: 'PrimeNG', level: 85 },
      { name: 'CDK', level: 87 },
      { name: 'Angular 19', level: 95 },
    ],
  },
  {
    name: 'React',
    skills: [
      { name: 'React 18+', level: 88 },
      { name: 'Next.js', level: 82 },
      { name: 'Redux Toolkit', level: 85 },
      { name: 'Zustand', level: 83 },
      { name: 'React Query', level: 85 },
      { name: 'React Hook Form', level: 87 },
    ],
  },
  {
    name: 'Styling',
    skills: [
      { name: 'SCSS/Sass', level: 95 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Design Tokens', level: 90 },
      { name: 'Styled Components', level: 85 },
      { name: 'Emotion', level: 82 },
      { name: 'CSS Custom Props', level: 93 },
      { name: 'BEM', level: 90 },
      { name: 'Atomic Design', level: 88 },
    ],
  },
  {
    name: 'Testing',
    skills: [
      { name: 'Jest', level: 92 },
      { name: 'Cypress', level: 88 },
      { name: 'Playwright', level: 85 },
      { name: 'Testing Library', level: 90 },
      { name: 'Jasmine', level: 88 },
      { name: 'Storybook', level: 83 },
    ],
  },
  {
    name: 'Infra & Quality',
    skills: [
      { name: 'Webpack / Vite', level: 88 },
      { name: 'Nx', level: 82 },
      { name: 'Docker', level: 78 },
      { name: 'GitHub Actions', level: 90 },
      { name: 'GitLab CI', level: 85 },
      { name: 'ESLint', level: 93 },
      { name: 'SonarQube', level: 85 },
      { name: 'Husky + Commitlint', level: 90 },
    ],
  },
  {
    name: 'AI Tooling',
    skills: [
      { name: 'GitHub Copilot', level: 95 },
      { name: 'Claude Code', level: 90 },
      { name: 'Cursor', level: 85 },
      { name: 'Prompt Engineering', level: 88 },
      { name: 'AI Pair-Programming', level: 92 },
    ],
  },
];

export const PROJECTS: ReadonlyArray<Project> = [
  {
    hash: 'f9c84b1',
    name: 'brunormferreira.github.io',
    description:
      'Terminal-style portfolio built with Angular 19, matrix rain effects, and automated GitHub Pages deployment.',
    tech: [
      'Angular 19',
      'SCSS',
      'Canvas API',
      'GitHub Actions',
      'GitHub Pages',
    ],
    url: 'https://github.com/brunormferreira/brunormferreira.github.io',
    type: 'Featured',
  },
  {
    hash: 'd2a61e9',
    name: 'nodejs-docker',
    description:
      'REST API baseline with Node.js/Express and Docker, emphasizing environment parity and container-first setup.',
    tech: ['Node.js', 'Express', 'Docker', 'REST API'],
    url: 'https://github.com/brunormferreira/nodejs-docker',
    type: 'Backend',
  },
  {
    hash: 'b74ce2d',
    name: 'rxjs-mastering',
    description:
      'Reactive programming lab focused on RxJS operators, observable composition, and event-stream architecture.',
    tech: ['TypeScript', 'RxJS', 'Reactive Patterns'],
    url: 'https://github.com/brunormferreira/rxjs-mastering',
    type: 'Architecture',
  },
  {
    hash: 'a6d19f0',
    name: 'nextjs-jest-cypress-scss-setup',
    description:
      'Production-ready Next.js starter with Jest, Testing Library, Cypress, and SCSS modules for quality-first delivery.',
    tech: ['Next.js', 'TypeScript', 'Jest', 'Cypress', 'SCSS'],
    url: 'https://github.com/brunormferreira/nextjs-jest-cypress-scss-setup',
    type: 'Testing',
  },
  {
    hash: 'c18ea43',
    name: 'swapi.dev',
    description:
      'React Hooks application consuming SWAPI with focused UX and deployed live demo.',
    tech: ['React', 'Hooks', 'API Integration', 'Vercel'],
    url: 'https://github.com/brunormferreira/swapi.dev',
    type: 'Frontend',
  },
];

export const CONTACT_LINKS: ReadonlyArray<ContactLink> = [
  {
    command: 'open linkedin',
    label: 'linkedin.com/in/bruno-ramires',
    url: 'https://www.linkedin.com/in/bruno-ramires-80395517b/',
  },
  {
    command: 'open github',
    label: 'github.com/brunormferreira',
    url: 'https://github.com/brunormferreira',
  },
  {
    command: 'mailto',
    label: 'brunormferreira@hotmail.com',
    url: 'mailto:brunormferreira@hotmail.com',
  },
  {
    command: 'call',
    label: '+55 51 9 8946-7135',
    url: 'tel:+5551989467135',
  },
];
