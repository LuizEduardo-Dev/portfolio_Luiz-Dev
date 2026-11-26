const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portfolio-luiz-dev.vercel.app';

export const SITE_URL = rawUrl.replace(/\/$/, '');

export const SITE_META = {
  name: 'Luiz Eduardo',
  title: 'Luiz Eduardo — Engenharia de Software Full Stack',
  description:
    'Portfólio de engenharia de software de Luiz Eduardo. Sistemas escaláveis, arquitetura multitenant, Next.js, Java/Spring e interfaces web de alta performance.',
  locale: 'pt_BR',
} as const;
