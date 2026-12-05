export interface NavSection {
  id: string;
  cmd: string;
}

export interface AboutHighlight {
  icon: string;
  value: string;
  label: string;
}

export interface Education {
  course: string;
  school: string;
  period: string;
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

export const CV_FILE_NAME = 'Bruno_Ramires_Frontend_Engineer.pdf';
export const CV_DOWNLOAD_URL = `uploads/${CV_FILE_NAME}`;
export const NAV_SECTIONS: ReadonlyArray<NavSection> = [
  { id: 'about', cmd: './about' },
  { id: 'experience', cmd: 'cat experience.log' },
  { id: 'skills', cmd: 'ls skills/' },
  { id: 'projects', cmd: 'git log' },
  { id: 'contact', cmd: 'ping bruno' },
];

export const HERO_ROLES: ReadonlyArray<string> = [
  'Frontend Engineer',
  'Angular, React & Design Systems',
  'Legacy Modernization',
  'AI-Assisted Delivery',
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
  { icon: '🏢', value: '6+', label: 'Clients Served' },
  { icon: '🎓', value: '2', label: 'Degrees' },
  { icon: '🌍', value: 'EN/PT', label: 'Bilingual' },
];

export const EDUCATION: ReadonlyArray<Education> = [
  {
    course: 'Systems Analysis and Development',
    school: 'Anhanguera Educacional',
    period: '2017 – 2020',
  },
  {
    course: 'Technical Degree in Business Administration',
    school: 'QI Faculdade e Escola Técnica',
    period: '2015 – 2017',
  },
];

export const EXPERIENCES: ReadonlyArray<Experience> = [
  {
    period: 'Jul 2026 – Present',
    role: 'Frontend Software Engineer',
    company: 'ilegra',
    type: 'Remote',
    project: 'Fundacred — Student Credit & Financial Portal',
    highlights: [
      'Delivered end-to-end screens and screen-level features from high-fidelity <strong>Figma</strong> prototypes using reusable, domain-oriented React components',
      'Shipped <strong>8+ multi-step financial flows</strong> (modals and wizards) with REST API integration, business-rule validation, async state, and full error/edge-state handling',
      'Implemented <strong>WCAG 2.1 AA</strong> across core journeys: keyboard navigation, WAI-ARIA, and accessible focus trapping',
      'Raised unit test coverage to <strong>92%</strong> on critical credit flows (Jest + React Testing Library) and enforced SonarQube quality gates across the monorepo',
      'Unified ESLint/Prettier across all workspace packages and used <strong>Datadog</strong> to catch runtime errors and state regressions in shared components',
    ],
  },
  {
    period: 'Jan 2026 – Jul 2026',
    role: 'Frontend Software Engineer',
    company: 'ilegra',
    type: 'Remote',
    project:
      'Krutch — AI-Powered Business Intelligence Platform for Sales Teams',
    highlights: [
      'Defined and built the greenfield frontend architecture in <strong>Angular 19</strong> (standalone components), PWA standards, Clean Architecture, and DDD/CQRS',
      'Built a token-based <strong>Design System</strong> with Light, Dark, and WCAG-compliant high-contrast themes',
      'Achieved a <strong>100% Lighthouse performance score</strong> on the Angular 19 PWA',
      'Automated design-to-code with the Figma MCP Agent and configured custom GitHub Copilot agents and skill files to enforce architectural consistency',
      'Worked in a distributed English-speaking team and accelerated prototyping with Copilot Chat and Claude Code',
    ],
  },
  {
    period: 'Jun 2025 – Dec 2025',
    role: 'Frontend Software Engineer',
    company: 'ilegra',
    type: 'Remote',
    project:
      'Thomson Reuters — Cross Partner Visibility (CPV), Catalyst Team',
    highlights: [
      'Sole frontend engineer on the squad: owned architecture, project setup from scratch, and full delivery in Angular using the internal <strong>Saffron Design System</strong>',
      'Reached <strong>100% unit test coverage</strong> on critical modules and full WCAG 2.1 AA compliance, passing SonarQube maintainability metrics and Veracode security gates',
      'Monitored production performance, RUM, and client-side errors in <strong>Datadog</strong>',
      'Used GitHub Copilot Chat and Agents for test generation, refactoring, and feature delivery alongside global squads',
    ],
  },
  {
    period: 'Dec 2021 – Jun 2025',
    role: 'Frontend Software Engineer',
    company: 'ilegra',
    type: 'Remote',
    project: 'Thomson Reuters — Legacy Frontend Modernization (3.5 years)',
    highlights: [
      'Led a 3.5-year modernization of mission-critical enterprise systems into the modern Angular ecosystem while holding SonarQube and Veracode baselines',
      'Engineered <strong>Node.js CLI code generators</strong> (Visitor Pattern, JSON-to-code) that automated migration of legacy CenturAngular screens to modern Angular components',
      'Built Convertible and Non-Convertible bridge views (<strong>strangler pattern</strong>), enabling incremental migration with zero downtime',
      'Drove team-wide AI adoption by authoring GitHub Copilot usage guidelines for safe refactoring in legacy code',
    ],
  },
  {
    period: 'Nov 2020 – Dec 2021',
    role: 'Frontend Software Engineer',
    company: 'ilegra',
    type: 'Remote',
    project: 'Banco Agibank — Portal Corban (Financial Operations)',
    highlights: [
      'Sole frontend engineer supporting multiple backend developers; architected and delivered end-to-end financial portals, operational dashboards, and interactive <strong>data-visualization charts</strong> in React',
      'Partnered with product and UX to scope features, integrate internal design systems, and build interactive Figma prototypes in Agile (Scrum/Kanban) squads',
    ],
  },
  {
    period: 'Apr 2019 – Nov 2020',
    role: 'Frontend Software Engineer',
    company: 'ilegra',
    type: 'Remote',
    project: 'Acerta Promotora & Multi-Client Web Projects',
    highlights: [
      'Delivered responsive web apps in <strong>React</strong>, including a custom component library and design system for Acerta Promotora',
      'Established automated testing pipelines combining <strong>Jest</strong> unit tests and <strong>Cypress</strong> end-to-end suites',
    ],
  },
];

export const DIFFERENTIATORS: ReadonlyArray<Differentiator> = [
  {
    context: 'Architecture ownership',
    contribution:
      'Built production frontends from scratch — an Angular 19 PWA with Clean Architecture + DDD/CQRS and a React financial portal on a token-based design system.',
    impact: 'Greenfield delivery with structure that scales.',
  },
  {
    context: 'Legacy modernization',
    contribution:
      '3.5 years migrating mission-critical CenturAngular systems, including Node.js CLI generators and strangler-pattern bridges for incremental rollout.',
    impact: 'Modernization without delivery freezes or downtime.',
  },
  {
    context: 'Quality standards',
    contribution:
      '100% unit coverage on critical modules, 90%+ on credit flows, WCAG 2.1 AA, SonarQube + Veracode gates, and Datadog observability.',
    impact: 'Predictable, production-ready releases.',
  },
  {
    context: 'Technical leadership',
    contribution:
      'OKR Champion, mentor to juniors and interns through structured code reviews, and author of GitHub Copilot guidelines adopted across the team.',
    impact: 'Consistent quality and practices across the team.',
  },
  {
    context: 'AI-assisted delivery',
    contribution:
      'Ships with GitHub Copilot agents, Claude Code, Cursor, and Figma MCP, automating design-to-code, test generation, and safe refactoring.',
    impact: 'Faster delivery without sacrificing quality.',
  },
  {
    context: 'Bilingual collaboration',
    contribution:
      'Fluent in English and Portuguese, used daily with international clients and distributed teams.',
    impact: 'Clear communication in remote settings.',
  },
];

export const SKILL_CATEGORIES: ReadonlyArray<SkillCategory> = [
  {
    name: 'Angular',
    skills: [
      { name: 'Angular 22', level: 95 },
      { name: 'Standalone Components', level: 95 },
      { name: 'Signals', level: 90 },
      { name: 'RxJS', level: 92 },
      { name: 'NgRx', level: 88 },
    ],
  },
  {
    name: 'React',
    skills: [
      { name: 'React 19', level: 90 },
      { name: 'Next.js 16', level: 85 },
      { name: 'Redux Toolkit', level: 85 },
      { name: 'Zustand', level: 83 },
      { name: 'React Query', level: 85 },
      { name: 'React Hook Form', level: 87 },
    ],
  },
  {
    name: 'Frontend & Architecture',
    skills: [
      { name: 'TypeScript', level: 95 },
      { name: 'Vue 3', level: 80 },
      { name: 'HTML5 / CSS3', level: 95 },
      { name: 'Micro-frontends', level: 85 },
      { name: 'Clean Architecture', level: 88 },
      { name: 'DDD / CQRS', level: 85 },
      { name: 'Strangler Pattern', level: 90 },
      { name: 'Design Tokens', level: 92 },
      { name: 'Atomic Design', level: 88 },
    ],
  },
  {
    name: 'Styling & Prototyping',
    skills: [
      { name: 'SCSS / Sass', level: 95 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Styled Components', level: 85 },
      { name: 'Emotion', level: 82 },
      { name: 'BEM', level: 90 },
      { name: 'Figma', level: 85 },
    ],
  },
  {
    name: 'Backend & Tooling',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express', level: 82 },
      { name: 'NestJS', level: 78 },
      { name: 'REST APIs', level: 90 },
      { name: 'BFF Integration', level: 85 },
      { name: 'CLI Code Generation', level: 88 },
    ],
  },
  {
    name: 'Testing',
    skills: [
      { name: 'Jest', level: 92 },
      { name: 'React Testing Library', level: 90 },
      { name: 'Cypress', level: 88 },
      { name: 'Playwright', level: 85 },
      { name: 'Storybook', level: 83 },
    ],
  },
  {
    name: 'Quality & Security',
    skills: [
      { name: 'WCAG 2.1 AA', level: 92 },
      { name: 'WAI-ARIA', level: 90 },
      { name: 'SonarQube', level: 88 },
      { name: 'Veracode', level: 85 },
      { name: 'ESLint / Prettier', level: 93 },
      { name: 'Husky + Commitlint', level: 90 },
    ],
  },
  {
    name: 'Observability & DevOps',
    skills: [
      { name: 'Datadog', level: 85 },
      { name: 'Lighthouse', level: 90 },
      { name: 'Core Web Vitals', level: 88 },
      { name: 'Vite', level: 88 },
      { name: 'Webpack', level: 85 },
      { name: 'Nx', level: 82 },
      { name: 'Docker', level: 78 },
      { name: 'GitHub Actions', level: 90 },
      { name: 'GitLab CI', level: 85 },
    ],
  },
  {
    name: 'AI Engineering',
    skills: [
      { name: 'GitHub Copilot', level: 95 },
      { name: 'Claude Code', level: 90 },
      { name: 'Cursor', level: 85 },
      { name: 'Figma MCP', level: 88 },
      { name: 'Prompt Engineering', level: 90 },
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
    label: '+55 51 98946-7135',
    url: 'tel:+5551989467135',
  },
];
