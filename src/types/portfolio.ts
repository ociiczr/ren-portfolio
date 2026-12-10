export type Lang = 'zh' | 'en';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface BilingualArray {
  zh: string[];
  en: string[];
}

export interface MetricCard {
  id: string;
  value: string;
  label: BilingualText;
  detail: BilingualText;
  accent?: 'cobalt' | 'emerald' | 'amber' | 'neutral';
  projectSlug?: string;
}

export interface ExperienceItem {
  id: string;
  role: BilingualText;
  organization: BilingualText;
  period: BilingualText;
  location: BilingualText;
  highlights: BilingualText[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: BilingualText;
  school: BilingualText;
  period: BilingualText;
  highlights: BilingualText[];
}

export interface SkillGroup {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  items: {
    name: string;
    note: BilingualText;
  }[];
}

export interface CredentialItem {
  id: string;
  category: 'certification' | 'language' | 'honor';
  title: BilingualText;
  issuer: BilingualText;
  date: string;
  credentialNote: BilingualText;
}

export type ProjectDomain =
  | 'data'
  | 'strategy'
  | 'product'
  | 'tech'
  | 'marketing'
  | 'design';

export interface ProjectKPI {
  value: string;
  label: BilingualText;
  tone?: 'cobalt' | 'emerald' | 'rose' | 'amber' | 'neutral';
}

export interface ProjectLink {
  label: BilingualText;
  url: string;
  kind: 'slides' | 'video' | 'portfolio' | 'external';
}

export interface ProjectGalleryItem {
  src: string;
  alt: BilingualText;
  caption: BilingualText;
  aspect?: 'portrait' | 'landscape';
}

export interface ProjectCaseStudy {
  slug: string;
  order: number;
  icon: string;
  type: BilingualText;
  domains: ProjectDomain[];
  title: BilingualText;
  shortTitle: BilingualText;
  role: BilingualText;
  period: BilingualText;
  organization: BilingualText;
  oneLiner: BilingualText;
  kpis: ProjectKPI[];
  tools: string[];
  situationTask: {
    context: BilingualText;
    painPoints: BilingualText[];
    objectives: BilingualText[];
  };
  actionSteps: {
    title: BilingualText;
    detail: BilingualText;
  }[];
  resultHighlights: BilingualText[];
  resumeBullets: BilingualText[];
  reflection: {
    takeaways: BilingualText[];
    nextOptimization: BilingualText;
  };
  links: ProjectLink[];
  gallery: ProjectGalleryItem[];
  visualKind:
    | 'cm512'
    | 'starlink'
    | 'labubu'
    | 'saltedfish'
    | 'collateral'
    | 'os-systems';
}
