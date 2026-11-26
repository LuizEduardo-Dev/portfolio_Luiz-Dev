'use client';

import type { ComponentProps, MouseEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useReducedMotion } from '@/lib/motion/hooks/useReducedMotion';

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & {
  href: string;
};

/**
 * Link de navegação entre rotas que aciona a View Transitions API nativa
 * quando disponível e `prefers-reduced-motion` não está ativo.
 */
export function TransitionLink({
  href,
  scroll = true,
  onClick,
  children,
  ...rest
}: TransitionLinkProps) {
  const router = useRouter();
  const reduced = useReducedMotion();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }

    if (reduced || typeof document.startViewTransition !== 'function') return;

    e.preventDefault();
    document.startViewTransition(() => {
      router.push(href, { scroll });
    });
  };

  return (
    <Link href={href} scroll={scroll} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
