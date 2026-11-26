export type Language = 'pt' | 'en';

export interface LocalizedText {
  pt: string;
  en: string;
}

export type ProjectStatus = 'live' | 'development';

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
