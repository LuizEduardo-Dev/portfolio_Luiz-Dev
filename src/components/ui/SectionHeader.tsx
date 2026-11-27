'use client';

import { SplitReveal } from '@/components/animations/SplitReveal';

interface SectionHeaderProps {
  step: string;
  subtitle: string;
  title: string;
  status?: string;
}

export function SectionHeader({
  step,
  subtitle,
  title,
  status = 'ONLINE',
}: SectionHeaderProps) {
  return (
    <div className="mb-16">
      <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.24em] uppercase md:text-sm">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-blue-300"
        />
        <span className="font-semibold text-blue-300">{step}.</span>
        <span className="text-text-muted">{subtitle}</span>
        <span className="ml-auto hidden rounded-full border border-line bg-surface px-3 py-0.5 text-[10px] tracking-[0.18em] text-text-muted md:inline-block">
          STATUS: {status}
        </span>
      </div>

      <SplitReveal
        as="h2"
        text={title}
        className="text-4xl font-medium tracking-tight text-text md:text-6xl"
      />
    </div>
  );
}
