'use client';

import { useRef } from 'react';
import { ArrowUpRight, FileText, Github } from 'lucide-react';
import { Magnetic } from '@/components/animations/Magnetic';
import { TransitionLink } from '@/components/animations/TransitionLink';
import { useLanguage } from '@/context/LanguageContext';
import { useIsDesktop } from '@/lib/motion/hooks/useMediaQuery';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';
import { useTilt } from '@/lib/motion/hooks/useTilt';
import { formatIndex } from '@/lib/utils/format';
import { saveProjectIndex } from '@/lib/utils/scrollNavigation';
import type { ProjectCardProps } from '@/types/project';
import { ProjectDevCard } from './projects/ProjectDevCard';
import { ProjectMedia } from './projects/ProjectMedia';

const SPOTLIGHT_BG =
  'radial-gradient(460px circle at var(--spot-x, 50%) var(--spot-y, 50%), color-mix(in srgb, var(--blue-300) 20%, transparent), transparent 65%)';

export function ProjectCard({ project, index, lang }: ProjectCardProps) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const interactive = desktop && !reduced;

  useTilt(cardRef);

  const indexLabel = formatIndex(index + 1);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const handlePointerEnter = () => {
    if (!interactive || !videoRef.current) return;
    videoRef.current.play().catch(() => undefined);
  };

  const handlePointerLeave = () => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  if (project.status === 'development') {
    return (
      <ProjectDevCard
        cardRef={cardRef}
        project={project}
        indexLabel={indexLabel}
        lang={lang}
        devBadge={t.projectsUi.dev}
        devTitle={t.projectsUi.devTitle}
        spotlightBg={SPOTLIGHT_BG}
        onPointerMove={handlePointerMove}
      />
    );
  }

  return (
    <article
      ref={cardRef}
      data-cursor="view"
      data-cursor-label={t.projectsUi.cursorView}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className="group relative flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-line bg-surface/90 shadow-[0_32px_100px_rgba(5,7,11,0.85)] backdrop-blur-xl transition-colors duration-300 hover:border-blue-500/45 will-change-transform"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: SPOTLIGHT_BG }}
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-line/70 px-6 py-4 font-mono text-xs text-text-muted md:px-8">
        <span className="text-blue-300">{`${indexLabel} // ${project.category[lang]}`}</span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/35 bg-blue-900/50 px-3 py-0.5 text-[10px] tracking-[0.16em] text-blue-300 uppercase">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-blue-300" />
            {t.projectsUi.live}
          </span>
          <span>{project.year}</span>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-6 p-6 md:grid-cols-12 md:gap-8 md:p-8">
        <ProjectMedia
          project={project}
          videoRef={videoRef}
          interactive={interactive}
          mockupHint={t.projectsUi.mockupHint}
        />

        <div className="flex flex-col justify-between md:col-span-6">
          <div>
            <h3 className="text-3xl font-medium tracking-tight text-text md:text-5xl">
              {project.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-text-muted md:text-lg">
              {project.summary[lang]}
            </p>

            <div className="mt-6">
              <span className="mb-3 block font-mono text-[10px] tracking-[0.22em] text-text-muted uppercase">
                {t.projectsUi.stackLabel}
              </span>
              <ul className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-surface-2/80 px-3 py-1 font-mono text-xs text-text"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line/70 pt-6">
            {project.caseStudy && (
              <Magnetic strength={0.2}>
                <TransitionLink
                  href={`/projects/${project.slug}`}
                  onClick={() => saveProjectIndex(index)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-blue-500 px-5 text-sm font-medium text-text transition-colors hover:bg-blue-300 hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
                >
                  <FileText aria-hidden="true" size={15} />
                  <span>{t.projectsUi.caseStudy}</span>
                </TransitionLink>
              </Magnetic>
            )}

            {project.liveUrl && (
              <Magnetic strength={0.2}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-blue-500/40 bg-blue-900/40 px-5 text-sm font-medium text-text transition-colors hover:border-blue-300 hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
                >
                  <span>{t.projectsUi.visitLive}</span>
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </Magnetic>
            )}

            {project.repoUrl && (
              <Magnetic strength={0.2}>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface-2 px-5 font-mono text-xs tracking-[0.14em] text-text uppercase transition-colors hover:border-blue-500/60 hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
                >
                  <Github aria-hidden="true" size={15} />
                  <span>{t.projectsUi.viewCode}</span>
                </a>
              </Magnetic>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
