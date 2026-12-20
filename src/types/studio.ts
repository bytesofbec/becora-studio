export type ServiceCategoryId = 'web-software' | 'ai-solutions' | 'automation-analytics' | 'creative-digital';

export interface ServiceItem {
  id: ServiceCategoryId;
  code: string;
  title: string;
  shortExplanation: string;
  deliverables: string[];
  idealFor: string;
  ctaLabel: string;
}

export type ProjectClassification =
  | 'Paid Client Work'
  | 'Independent Engineering'
  | 'Technical Assessment'
  | 'Academic Build'
  | 'Scoped Hackathon Concept';

export type ProjectVisualKind = 'juplu' | 'algovi' | 'hsr' | 'campus' | 'bhumap';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'repo' | 'preview';
}

export interface ProjectScreenshot {
  title: string;
  caption: string;
  type: 'architecture' | 'interface' | 'workflow';
  highlights: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  classification: ProjectClassification;
  isClientWork: boolean;
  year: string;
  status: string;
  visualKind: ProjectVisualKind;
  overview: string;
  challenge: string;
  contribution: string;
  solution: string;
  technology: string[];
  verifiedResults: string[];
  scopeNote?: string;
  links: ProjectLink[];
  screenshots: ProjectScreenshot[];
}

export interface DifferentiatorItem {
  id: string;
  number: string;
  title: string;
  headline: string;
  challengeLabel: string;
  challenge: string;
  solutionLabel: string;
  solution: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  details: string[];
}
