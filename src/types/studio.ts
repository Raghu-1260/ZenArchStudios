export type ServiceCategoryId =
  | 'spatial-3d'
  | 'saas-ai'
  | 'web-commerce'
  | 'web-apps'
  | 'ai-video'
  | '3d-video';

export interface ServicePillar {
  id: ServiceCategoryId;
  index: string;
  tag: string;
  title: string;
  shortTitle: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  stack: string[];
  image: string;
  fallbackBadge: string;
  spanClass: string;
  metrics: { label: string; value: string }[];
}

export interface CaseStudy {
  id: string;
  code: string;
  category: 'Spatial 3D' | 'SaaS & AI' | 'Web Apps' | 'Video & 3D';
  title: string;
  client: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  impactMetric: string;
  impactLabel: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  liveLabel?: string;
}

export interface PipelineStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  artifacts: string[];
  latency: string;
}

export interface EngagementModel {
  code: string;
  title: string;
  duration: string;
  idealFor: string;
  deliverables: string[];
}
