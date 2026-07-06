export type Language = 'pt' | 'en';

export interface Project {
  id: number;
  title: string;
  descPt: string;
  descEn: string;
  tech: string[];
  image: string;
  link?: string;
  comingSoon?: boolean;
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