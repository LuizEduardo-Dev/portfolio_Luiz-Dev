import { Terminal, CheckCircle2 } from 'lucide-react';
import type { TraceItemData } from '@/types/project';

interface SystemTraceItemProps {
  item: TraceItemData;
  index: number;
  activeLabel: string;
  executedLabel: string;
}

export function SystemTraceItem({
  item,
  index,
  activeLabel,
  executedLabel,
}: SystemTraceItemProps) {
  const commitHash = `SYS_LOG // 0x${item.year}`;
  const isLatest = index === 0;

  return (
    <article className="system-trace-item group relative pl-0 md:pl-8 will-change-transform">
      {/* Nó indicador na linha vertical (desktop) */}
      <span
        aria-hidden="true"
        className={`absolute -left-[5px] top-8 hidden h-2.5 w-2.5 rounded-full border md:block ${
          isLatest
            ? 'border-blue-300 bg-blue-500'
            : 'border-line bg-surface transition-colors group-hover:border-blue-300'
        }`}
      />

      <div
        className={`rounded-2xl border p-6 transition-colors duration-300 md:p-8 ${
          isLatest
            ? 'border-blue-500/40 bg-surface'
            : 'border-line bg-surface/50 hover:border-blue-500/30 hover:bg-surface/80'
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-line/70 pb-4 font-mono text-xs">
          <div className="flex items-center gap-2 text-text-muted">
            <Terminal
              aria-hidden="true"
              size={14}
              className={isLatest ? 'text-blue-300' : 'text-text-muted'}
            />
            <span>{commitHash}</span>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium tracking-[0.16em] uppercase ${
                isLatest
                  ? 'border-blue-500/40 bg-blue-900/60 text-blue-300'
                  : 'border-line bg-surface-2 text-text-muted'
              }`}
            >
              {item.year}
            </span>
            <span className="flex items-center gap-1.5 text-[10px] tracking-[0.14em] text-text-muted uppercase">
              <CheckCircle2 aria-hidden="true" size={12} className="text-blue-300" />
              {isLatest ? activeLabel : executedLabel}
            </span>
          </div>
        </div>

        <h3 className="text-2xl font-medium tracking-tight text-text transition-colors group-hover:text-blue-300 md:text-3xl">
          {item.title}
        </h3>

        <p className="mt-4 border-l border-line pl-4 text-sm leading-relaxed text-text-muted transition-colors group-hover:border-blue-500/50 md:text-base">
          {item.desc}
        </p>
      </div>
    </article>
  );
}
