import type { ServiceItem } from '../types/studio';

export const services: ServiceItem[] = [
  {
    id: 'web-software',
    code: '01',
    title: 'Web & Software Development',
    shortExplanation:
      'Clean, fast, and maintainable web experiences built from first principles—from brand-defining sites to custom web applications.',
    deliverables: [
      'Business websites',
      'Web applications',
      'E-commerce websites',
      'Custom software',
    ],
    idealFor: 'Founders & growing businesses needing a reliable digital flagship or tailored tool.',
    ctaLabel: 'Enquire about Web & Software',
  },
  {
    id: 'ai-solutions',
    code: '02',
    title: 'AI & Intelligent Solutions',
    shortExplanation:
      'Practical machine learning and LLM integrations designed around real workflows—focused on clarity, accuracy, and measurable utility.',
    deliverables: [
      'AI/ML applications',
      'Chatbots',
      'Computer vision',
      'AI integrations',
    ],
    idealFor: 'Teams ready to embed intelligent document processing, assistants, or vision models.',
    ctaLabel: 'Enquire about AI Solutions',
  },
  {
    id: 'automation-analytics',
    code: '03',
    title: 'Automation & Analytics',
    shortExplanation:
      'Turn scattered spreadsheets and manual handoffs into streamlined automations, clear dashboards, and decision-ready reporting.',
    deliverables: [
      'Workflow automation',
      'Dashboards',
      'Reporting',
      'Data analytics',
    ],
    idealFor: 'Operations that want fewer repetitive tasks and clearer visibility into key metrics.',
    ctaLabel: 'Enquire about Automation',
  },
  {
    id: 'creative-digital',
    code: '04',
    title: 'Creative Digital Services',
    shortExplanation:
      'Cohesive visual storytelling that matches the quality of your product—across brand systems, social assets, and short-form video.',
    deliverables: [
      'Graphics',
      'Social media content',
      'Video',
      'Digital branding',
    ],
    idealFor: 'Brands launching a new product or refreshing how they show up online.',
    ctaLabel: 'Enquire about Creative',
  },
];
