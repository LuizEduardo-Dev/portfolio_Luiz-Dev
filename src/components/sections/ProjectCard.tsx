'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight, FileText, Github, Lock } from 'lucide-react';
import { Magnetic } from '@/components/animations/Magnetic';
import { TransitionLink } from '@/components/animations/TransitionLink';
import { useLanguage } from '@/context/LanguageContext';
import { useIsDesktop } from '@/lib/motion/hooks/useMediaQuery';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';
import { useTilt } from '@/lib/motion/hooks/useTilt';
import type { ProjectCardProps } from '@/types/project';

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

  const isDev = project.status === 'development';
  const indexLabel = String(index + 1).padStart(2, '0');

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

  if (isDev) {
    return (
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        className="group relative flex w-full max-w-5xl flex-col justify-between overflow-hidden rounded-3xl border border-line/80 bg-surface/85 p-6 backdrop-blur-xl md:min-h-[28rem] md:p-10 will-change-transform"
      >
        {/* Spotlight sutil no desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: SPOTLIGHT_BG }}
        />

        {/* Grade técnica discreta de fundo */}
        <div
          aria-hidden="true"
          className="tech-grid pointer-events-none absolute inset-0 opacity-50"
        />

        <div className="relative z-10 flex items-center justify-between border-b border-line/70 pb-4 font-mono text-xs text-text-muted">
          <span className="text-blue-300">
            {`${indexLabel} // ${project.category[lang]}`}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1 text-[10px] tracking-[0.18em] uppercase">
            <Lock aria-hidden="true" size={12} className="text-blue-300" />
            {t.projectsUi.dev}
          </span>
        </div>

        <div className="relative z-10 my-12 flex flex-col items-center justify-center text-center md:my-auto">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-surface-2/80 text-blue-300">
            <Lock aria-hidden="true" size={22} />
          </div>
          <h3 className="text-2xl font-medium tracking-tight text-text md:text-4xl">
            {t.projectsUi.devTitle}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-text-muted md:text-base">
            {project.summary[lang]}
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-line/70 pt-4 font-mono text-[11px] text-text-muted">
          <span>SLOT_{indexLabel}</span>
          <span>{project.year}</span>
        </div>
      </article>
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
      {/* Spotlight border/glow seguindo o ponteiro (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: SPOTLIGHT_BG }}
      />

      {/* Barra superior de metadados */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-line/70 px-6 py-4 font-mono text-xs text-text-muted md:px-8">
        <span className="text-blue-300">
          {`${indexLabel} // ${project.category[lang]}`}
        </span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/35 bg-blue-900/50 px-3 py-0.5 text-[10px] tracking-[0.16em] text-blue-300 uppercase">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-blue-300" />
            {t.projectsUi.live}
          </span>
          <span>{project.year}</span>
        </div>
      </div>

      {/* Corpo principal: mídia/mockup à esquerda, detalhes à direita */}
      <div className="relative z-10 grid grid-cols-1 gap-6 p-6 md:grid-cols-12 md:gap-8 md:p-8">
        {/* Preview: imagem/vídeo oficial ou mockup visual limpo */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-bg md:col-span-6 md:aspect-auto md:min-h-[21rem]">
          {project.coverImage ? (
            <>
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 92vw, 45vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {project.previewVideo && interactive && (
                <video
                  ref={videoRef}
                  src={project.previewVideo}
                  poster={project.coverImage}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            /* Mockup visual temporário até o arquivo oficial ser adicionado em public/projects/ */
            <div className="relative flex h-full w-full flex-col justify-between p-5">
              <div
                aria-hidden="true"
                className="tech-grid pointer-events-none absolute inset-0 opacity-70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-700/25 blur-3xl"
              />

              {/* Barra de URL simulada */}
              <div className="relative z-10 flex items-center justify-between rounded-xl border border-line/80 bg-surface/90 px-3.5 py-2 font-mono text-[10px] text-text-muted">
                <span className="truncate text-blue-300">
                  {project.liveUrl?.replace(/^https?:\/\//, '') ?? project.slug}
                </span>
                <span className="ml-2 shrink-0 text-[9px] uppercase tracking-widest text-text-muted/70">
                  HTTPS
                </span>
              </div>

              {/* Grade visual minimalista representando cards de ofertas */}
              <div aria-hidden="true" className="relative z-10 my-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-blue-500/25 bg-surface/80 p-3">
                  <div className="mb-2 h-2 w-12 rounded-full bg-blue-500/50" />
                  <div className="h-2.5 w-3/4 rounded-full bg-text/20" />
                  <div className="mt-2 h-2 w-1/2 rounded-full bg-text-muted/20" />
                </div>
                <div className="rounded-xl border border-line/80 bg-surface/60 p-3">
                  <div className="mb-2 h-2 w-10 rounded-full bg-blue-300/35" />
                  <div className="h-2.5 w-2/3 rounded-full bg-text/15" />
                  <div className="mt-2 h-2 w-1/2 rounded-full bg-text-muted/20" />
                </div>
                <div className="col-span-2 flex items-center justify-between rounded-xl border border-line/70 bg-surface/70 px-3.5 py-2.5">
                  <div className="h-2 w-1/3 rounded-full bg-text/20" />
                  <div className="h-5 w-16 rounded-full bg-blue-500/30" />
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-text-muted/80 uppercase">
                <span>{t.projectsUi.mockupHint}</span>
                <span>16:10</span>
              </div>
            </div>
          )}
        </div>

        {/* Informações de engenharia */}
        <div className="flex flex-col justify-between md:col-span-6">
          <div>
            <h3 className="text-3xl font-medium tracking-tight text-text md:text-5xl">
              {project.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-text-muted md:text-lg">
              {project.summary[lang]}
            </p>

            {/* Stack */}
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

          {/* Ações */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line/70 pt-6">
            {project.caseStudy && (
              <Magnetic strength={0.2}>
                <TransitionLink
                  href={`/projects/${project.slug}`}
                  onClick={() => sessionStorage.setItem('scroll_project_index', String(index))}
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
