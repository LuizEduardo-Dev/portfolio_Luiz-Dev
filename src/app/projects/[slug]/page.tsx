import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudyView } from '@/components/sections/CaseStudyView';
import { getLiveProjects, getProjectBySlug } from '@/lib/projects';
import { SITE_META, SITE_URL } from '@/lib/site';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getLiveProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || project.status !== 'live' || !project.caseStudy) {
    return { title: 'Projeto não encontrado' };
  }

  // Metadados do servidor sempre em PT-BR (estratégia definida no AGENTS.md).
  const title = `${project.title} — Case Study`;
  const description = project.summary.pt;
  const url = `${SITE_URL}/projects/${project.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: SITE_META.locale,
      url,
      title: `${title} | ${SITE_META.name}`,
      description,
      siteName: SITE_META.name,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_META.name}`,
      description,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || project.status !== 'live' || !project.caseStudy) {
    notFound();
  }

  return <CaseStudyView project={project} />;
}
