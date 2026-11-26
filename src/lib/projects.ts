import type { Project } from '@/types/project';

/**
 * Fonte única dos projetos da V3 (Home + Case Studies em /projects/[slug]).
 * Para adicionar imagem/vídeo ao Sonin Links, coloque os arquivos em
 * `public/projects/` e preencha `coverImage` e/ou `previewVideo`.
 */
export const PROJECTS: readonly Project[] = [
  {
    id: 1,
    slug: 'sonin-links',
    title: 'Sonin Links',
    year: '2026',
    status: 'live',
    category: {
      pt: 'WEB APP // OFERTAS & CURADORIA',
      en: 'WEB APP // DEALS & CURATION',
    },
    summary: {
      pt: 'Site de ofertas e achados.',
      en: 'Deals and curated finds website.',
    },
    tech: ['Next.js', 'Supabase', 'Netlify'],
    repoUrl: 'https://github.com/LuizEduardo-Dev/achadosdosonin',
    liveUrl: 'https://soninlinks.netlify.app/',
  },
  {
    id: 2,
    slug: 'in-development-02',
    title: 'Slot 02',
    year: '2026',
    status: 'development',
    category: {
      pt: 'SISTEMA // EM DESENVOLVIMENTO',
      en: 'SYSTEM // IN DEVELOPMENT',
    },
    summary: {
      pt: 'Novo projeto em desenvolvimento. Em breve disponível para exploração.',
      en: 'New project in development. Coming soon for exploration.',
    },
    tech: [],
  },
  {
    id: 3,
    slug: 'in-development-03',
    title: 'Slot 03',
    year: '2026',
    status: 'development',
    category: {
      pt: 'SISTEMA // EM DESENVOLVIMENTO',
      en: 'SYSTEM // IN DEVELOPMENT',
    },
    summary: {
      pt: 'Novo projeto em desenvolvimento. Em breve disponível para exploração.',
      en: 'New project in development. Coming soon for exploration.',
    },
    tech: [],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getLiveProjects(): readonly Project[] {
  return PROJECTS.filter((p) => p.status === 'live');
}
