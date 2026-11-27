import type { PointerEvent, RefObject } from 'react';
import { Lock } from 'lucide-react';
import type { Language, Project } from '@/types/project';

interface ProjectDevCardProps {
  cardRef: RefObject<HTMLElement | null>;
  project: Project;
  indexLabel: string;
  lang: Language;
  devBadge: string;
  devTitle: string;
  spotlightBg: string;
  onPointerMove: (e: PointerEvent<HTMLElement>) => void;
}

export function ProjectDevCard({
  cardRef,
  project,
  indexLabel,
  lang,
  devBadge,
  devTitle,
  spotlightBg,
  onPointerMove,
}: ProjectDevCardProps) {
  return (
    <article
      ref={cardRef}
      onPointerMove={onPointerMove}
      className="group relative flex w-full max-w-5xl flex-col justify-between overflow-hidden rounded-3xl border border-line/80 bg-surface/85 p-6 backdrop-blur-xl md:min-h-[28rem] md:p-10 will-change-transform"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightBg }}
      />
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 flex items-center justify-between border-b border-line/70 pb-4 font-mono text-xs text-text-muted">
        <span className="text-blue-300">{`${indexLabel} // ${project.category[lang]}`}</span>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1 text-[10px] tracking-[0.18em] uppercase">
          <Lock aria-hidden="true" size={12} className="text-blue-300" />
          {devBadge}
        </span>
      </div>

      <div className="relative z-10 my-12 flex flex-col items-center justify-center text-center md:my-auto">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-surface-2/80 text-blue-300">
          <Lock aria-hidden="true" size={22} />
        </div>
        <h3 className="text-2xl font-medium tracking-tight text-text md:text-4xl">{devTitle}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-text-muted md:text-base">
          {project.summary[lang]}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-line/70 pt-4 font-mono text-[11px] text-text-muted">
        <span>{`SLOT_${indexLabel}`}</span>
        <span>{project.year}</span>
      </div>
    </article>
  );
}
