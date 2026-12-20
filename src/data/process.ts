import type { DifferentiatorItem, ProcessStage } from '../types/studio';

export const differentiators: DifferentiatorItem[] = [
  {
    id: 'direct-founder',
    number: '01',
    title: 'Direct Founder Collaboration',
    headline: 'Work directly with the person designing and engineering your product.',
    challengeLabel: 'The usual agency friction',
    challenge:
      'In large agencies, your vision passes through account managers, junior handoffs, and layers of translation—diluting intent and slowing down decisions.',
    solutionLabel: 'How Becora works',
    solution:
      'You collaborate directly with Rebecca Mathews from initial discovery to final launch. Faster feedback loops, clear technical trade-offs, and zero lost context.',
  },
  {
    id: 'thoughtful-engineering',
    number: '02',
    title: 'Thoughtful Engineering',
    headline: 'Grounded in Mathematics, AI & Data Science, and clean frontend craft.',
    challengeLabel: 'The fragile shortcut trap',
    challenge:
      'Rushed templates and bloated stacks look fine on day one, then become slow, hard to maintain, and expensive to extend when your business grows.',
    solutionLabel: 'How Becora works',
    solution:
      'Every system is chosen for longevity—clean TypeScript architectures, serverless reliability, and practical AI or automation only where it genuinely helps.',
  },
  {
    id: 'end-to-end-ownership',
    number: '03',
    title: 'End-to-End Project Ownership',
    headline: 'One cohesive thread from strategy and visual identity to deployment.',
    challengeLabel: 'The fragmented vendor gap',
    challenge:
      'Splitting branding, UI design, development, and SEO across separate freelancers often leaves gaps in performance, accessibility, and launch readiness.',
    solutionLabel: 'How Becora works',
    solution:
      'Becora owns the full arc: UX structure, visual polish, motion, engineering, SEO fundamentals, and deployment—so every piece works together seamlessly.',
  },
];

export const processStages: ProcessStage[] = [
  {
    step: '01',
    title: 'Discover',
    summary: 'Align on goals, users, constraints, and what success looks like before writing a single line of code.',
    details: ['Project scope & priorities', 'Technical feasibility', 'Content & asset audit'],
  },
  {
    step: '02',
    title: 'Design',
    summary: 'Shape the visual system, information hierarchy, and interactive moments with clarity and warmth.',
    details: ['Wireframes & user flows', 'Typography & brand system', 'Interactive prototyping'],
  },
  {
    step: '03',
    title: 'Develop',
    summary: 'Build with clean, modular code, responsive layouts, accessible semantics, and purposeful motion.',
    details: ['Frontend & backend build', 'AI / automation integration', 'Performance & SEO setup'],
  },
  {
    step: '04',
    title: 'Deliver & Improve',
    summary: 'Launch smoothly, verify edge cases, and iterate based on real-world usage and evolving needs.',
    details: ['Production deployment', 'Documentation & handoff', 'Ongoing refinement'],
  },
];
