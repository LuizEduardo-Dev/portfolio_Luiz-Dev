import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface SocialNodeProps {
  href: string;
  icon: ReactNode;
  label: string;
  address: string;
  status: string;
}

export function SocialNode({ href, icon, label, address, status }: SocialNodeProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="contact-reveal group flex items-center justify-between rounded-2xl border border-line bg-surface/75 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-blue-500/45 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-2 text-text-muted transition-colors group-hover:border-blue-500/40 group-hover:text-blue-300">
          {icon}
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <span className="text-lg font-medium tracking-tight text-text transition-colors group-hover:text-blue-300 md:text-xl">
              {label}
            </span>
            <span className="rounded-full border border-line bg-surface-2 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-text-muted">
              {status}
            </span>
          </div>
          <span className="mt-0.5 font-mono text-xs text-text-muted">{address}</span>
        </div>
      </div>

      <ArrowUpRight
        aria-hidden="true"
        size={18}
        className="text-text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-300"
      />
    </a>
  );
}
