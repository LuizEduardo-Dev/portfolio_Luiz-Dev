import type { ReactNode } from 'react';
import { formatIndex } from '@/lib/utils/format';
import type { CaseStudyItem, Language } from '@/types/project';

interface CaseStudyGridProps {
  icon: ReactNode;
  label: string;
  title: string;
  items: readonly CaseStudyItem[];
  lang: Language;
}

export function CaseStudyGrid({ icon, label, title, items, lang }: CaseStudyGridProps) {
  return (
    <section className="cs-section mt-20">
      <div className="mb-8 flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-blue-300 uppercase">
        {icon}
        <span>{label}</span>
      </div>
      <h2 className="mb-8 text-3xl font-medium tracking-tight text-text md:text-4xl">{title}</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((item, idx) => (
          <article
            key={item.title.pt}
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface/80 p-6 transition-colors hover:border-blue-500/40"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] text-blue-300">
                {formatIndex(idx + 1)}
              </span>
              <h3 className="mt-3 text-xl font-medium tracking-tight text-text">
                {item.title[lang]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted md:text-base">
                {item.detail[lang]}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
