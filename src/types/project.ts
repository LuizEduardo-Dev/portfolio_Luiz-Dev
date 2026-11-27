export type Language = 'pt' | 'en';

export interface LocalizedText {
  pt: string;
  en: string;
}

export type ProjectStatus = 'live' | 'development';

export interface CaseStudyItem {
  title: LocalizedText;
  detail: LocalizedText;
}

export interface CaseStudyMetric {
  label: string;
  value: LocalizedText;
}

export interface ProjectCaseStudy {
  overview: LocalizedText;
  metrics: readonly CaseStudyMetric[];
  architecture: readonly CaseStudyItem[];
  challenges: readonly CaseStudyItem[];
  decisions: readonly CaseStudyItem[];
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  year: string;
  status: ProjectStatus;
  category: LocalizedText;
  summary: LocalizedText;
  tech: readonly string[];
  coverImage?: string;
  previewVideo?: string;
  repoUrl?: string;
  liveUrl?: string;
  caseStudy?: ProjectCaseStudy;
}

export interface ProjectCardProps {
  project: Project;
  index: number;
  lang: Language;
}

export interface TraceItemData {
  year: string;
  title: string;
  desc: string;
}
