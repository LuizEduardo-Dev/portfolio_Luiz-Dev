import type { RefObject } from 'react';
import Image from 'next/image';
import { stripProtocol } from '@/lib/utils/format';
import type { Project } from '@/types/project';

interface ProjectMediaProps {
  project: Project;
  videoRef: RefObject<HTMLVideoElement | null>;
  interactive: boolean;
  mockupHint: string;
}

/**
 * Preview do projeto: renderiza imagem oficial (+ vídeo no hover no desktop)
 * ou o mockup visual temporário enquanto `coverImage` não estiver preenchido em `projects.ts`.
 */
export function ProjectMedia({ project, videoRef, interactive, mockupHint }: ProjectMediaProps) {
  return (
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
        <div className="relative flex h-full w-full flex-col justify-between p-5">
          <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-70" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-700/25 blur-3xl"
          />

          <div className="relative z-10 flex items-center justify-between rounded-xl border border-line/80 bg-surface/90 px-3.5 py-2 font-mono text-[10px] text-text-muted">
            <span className="truncate text-blue-300">
              {project.liveUrl ? stripProtocol(project.liveUrl) : project.slug}
            </span>
            <span className="ml-2 shrink-0 text-[9px] tracking-widest text-text-muted/70 uppercase">
              HTTPS
            </span>
          </div>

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
            <span>{mockupHint}</span>
            <span>16:10</span>
          </div>
        </div>
      )}
    </div>
  );
}
