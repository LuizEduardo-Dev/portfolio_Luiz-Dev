import { Cpu } from 'lucide-react';

interface ContactFooterProps {
  role: string;
  built: string;
  status: string;
}

export function ContactFooter({ role, built, status }: ContactFooterProps) {
  return (
    <footer className="relative z-10 mx-auto mt-20 flex w-full max-w-6xl flex-col items-center justify-between gap-4 border-t border-line/70 pt-8 font-mono text-[11px] tracking-[0.14em] text-text-muted md:flex-row">
      <div className="flex items-center gap-2">
        <Cpu aria-hidden="true" size={14} className="text-blue-300" />
        <span>{role}</span>
      </div>
      <span>{built}</span>
      <span className="text-blue-300">{status}</span>
    </footer>
  );
}
