import type { Decision } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const SEED_DECISIONS: Decision[] = [
  {
    id: uuidv4(),
    title: 'Use React + Vite as the frontend stack',
    context:
      'We needed a fast, modern frontend toolchain that the whole team is familiar with. We evaluated CRA, Remix, and Next.js.',
    decision:
      'Adopt React 18 with Vite as the build tool for all new frontend projects.',
    rationale:
      'Vite provides near-instant HMR and faster cold starts compared to webpack-based setups. React is already the team standard. Next.js was over-engineered for our primarily SPA use-case.',
    consequences:
      'We lose SSR out of the box. SEO-critical pages will need a separate static-generation strategy if the product grows.',
    status: 'active',
    date: '2026-01-15',
    tags: ['frontend', 'tooling'],
    author: 'Sarah K.',
  },
  {
    id: uuidv4(),
    title: 'Store decision log data in local React state (no backend)',
    context:
      'MVP scope demanded speed. A full backend would add weeks of work for authentication, deployment, and data modelling.',
    decision:
      'Persist all data in-memory using React state seeded with demo data. No API, no database.',
    rationale:
      'Getting a working prototype in front of stakeholders quickly outweighs durability concerns at this stage.',
    consequences:
      'All data resets on page refresh. This is acceptable for the MVP but will need to change before beta launch.',
    status: 'active',
    date: '2026-01-20',
    tags: ['architecture', 'mvp'],
    author: 'Tom R.',
  },
  {
    id: uuidv4(),
    title: 'Use Redux Toolkit for global state management',
    context:
      'Early in the project we anticipated complex shared state across many feature modules.',
    decision: 'Adopt Redux Toolkit as the global state manager.',
    rationale:
      'Redux Toolkit reduces boilerplate versus plain Redux and the team had existing expertise.',
    consequences:
      'Added bundle size (~15 kB). Superseded because the app turned out not to need cross-cutting state.',
    status: 'superseded',
    date: '2025-11-05',
    tags: ['state', 'frontend'],
    author: 'Aida M.',
  },
  {
    id: uuidv4(),
    title: 'Use CSS Modules for component styling',
    context:
      'Global CSS was causing style collisions as the team grew. We evaluated Tailwind, CSS Modules, and styled-components.',
    decision: 'Adopt CSS Modules for all new components going forward.',
    rationale:
      'CSS Modules require no runtime, work natively with Vite, and scope styles locally without a separate dependency.',
    consequences:
      'Class names are harder to read in DevTools. Shared design tokens need a separate variables file.',
    status: 'active',
    date: '2026-02-03',
    tags: ['styling', 'frontend'],
    author: 'Sarah K.',
  },
  {
    id: uuidv4(),
    title: 'Adopt REST over GraphQL for the API layer',
    context:
      'We briefly explored GraphQL for our data-fetching layer during Q4 2025.',
    decision: 'Stick with a conventional REST API.',
    rationale:
      'The team lacked GraphQL expertise. REST is simpler to cache, document, and secure. Our data access patterns did not require fine-grained field selection.',
    consequences:
      'Some endpoints may over-fetch data. We accept this trade-off at current scale.',
    status: 'active',
    date: '2025-12-10',
    tags: ['api', 'backend'],
    author: 'Tom R.',
  },
  {
    id: uuidv4(),
    title: 'Use Jest for unit testing',
    context: 'We needed a test runner for the frontend codebase.',
    decision: 'Adopt Jest with React Testing Library.',
    rationale:
      'Widely adopted, excellent ecosystem, deep integration with Create React App which we were using at the time.',
    consequences:
      'Deprecated when we migrated to Vite. Vitest is a drop-in replacement that runs inside Vite and is significantly faster.',
    status: 'deprecated',
    date: '2025-09-01',
    tags: ['testing', 'tooling'],
    author: 'Aida M.',
  },
];
