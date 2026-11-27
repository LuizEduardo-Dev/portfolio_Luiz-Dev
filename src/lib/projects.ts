import type { Project } from '@/types/project';

/**
 * Fonte única dos projetos da V3 (Home + Case Studies em /projects/[slug]).
 * Para adicionar imagem/vídeo ao Sonin Links, coloque os arquivos em
 * `public/projects/` e preencha `coverImage` e/ou `previewVideo`.
 */
export const PROJECTS: readonly Project[] = [
  {
    id: 1,
    slug: 'sonin-links',
    title: 'Sonin Links',
    year: '2026',
    status: 'live',
    coverImage: '/projects/sonin-links.png',
    previewVideo: '/projects/sonin-links.mp4',
    category: {
      pt: 'WEB APP // OFERTAS & CURADORIA',
      en: 'WEB APP // DEALS & CURATION',
    },
    summary: {
      pt: 'Site de ofertas e achados em produção, operando com custo zero de infraestrutura e otimizado para tráfego mobile de redes sociais.',
      en: 'Production deals and curated finds platform running on zero infrastructure cost and optimized for social media mobile traffic.',
    },
    tech: ['Next.js', 'Supabase', 'Netlify'],
    repoUrl: 'https://github.com/LuizEduardo-Dev/achadosdosonin',
    liveUrl: 'https://soninlinks.netlify.app/',
    caseStudy: {
      overview: {
        pt: 'Construído do zero para operar um site real de achados e ofertas em produção com custo zero de infraestrutura (free tier do Netlify + Supabase), priorizando carregamento rápido em conexões 4G e compatibilidade com navegadores embutidos do Instagram e TikTok.',
        en: 'Built from scratch to run a real production deals and finds website at zero infrastructure cost (Netlify + Supabase free tiers), prioritizing fast loading on 4G networks and compatibility with Instagram and TikTok in-app browsers.',
      },
      metrics: [
        {
          label: 'INFRASTRUCTURE',
          value: { pt: 'Custo Zero (Free Tier)', en: 'Zero Cost (Free Tier)' },
        },
        {
          label: 'EDGE_CACHE',
          value: { pt: 'CDN s-maxage=30', en: 'CDN s-maxage=30' },
        },
        {
          label: 'MEDIA_BUDGET',
          value: { pt: 'WebP < 150 KB (800×800)', en: 'WebP < 150 KB (800×800)' },
        },
        {
          label: 'SECURITY',
          value: { pt: 'PostgreSQL RLS (Zero service_role)', en: 'PostgreSQL RLS (Zero service_role)' },
        },
      ],
      architecture: [
        {
          title: {
            pt: 'Camada única em Next.js (App Router)',
            en: 'Single-Layer Next.js (App Router)',
          },
          detail: {
            pt: 'Hospedado no Netlify atuando como frontend e backend sem API separada: Server Components para leitura pública e Server Actions para mutações.',
            en: 'Hosted on Netlify acting as both frontend and backend without a separate API: Server Components for public reads and Server Actions for mutations.',
          },
        },
        {
          title: {
            pt: 'Supabase (PostgreSQL + Auth + Storage)',
            en: 'Supabase (PostgreSQL + Auth + Storage)',
          },
          detail: {
            pt: 'Autenticação padrão para o painel /admin com controle de acesso delegado diretamente ao banco via RLS (Row-Level Security) validando app_metadata.role = "admin", sem expor ou depender da chave service_role.',
            en: 'Standard authentication for the /admin panel with access control delegated directly to the database via RLS (Row-Level Security) validating app_metadata.role = "admin", without exposing or relying on the service_role key.',
          },
        },
        {
          title: {
            pt: 'Cache de borda, PWA e OpenGraph dinâmico',
            en: 'Edge Cache, PWA & Dynamic OpenGraph',
          },
          detail: {
            pt: 'Páginas públicas cacheadas na borda da CDN com s-maxage=30, Service Worker (sw.js) para assets estáticos ignorando rotas sensíveis (/admin e /grupo) e previews sociais gerados dinamicamente via opengraph-image.tsx.',
            en: 'Public pages cached at the CDN edge with s-maxage=30, Service Worker (sw.js) caching static assets while bypassing sensitive routes (/admin and /grupo), plus dynamic social previews via opengraph-image.tsx.',
          },
        },
      ],
      challenges: [
        {
          title: {
            pt: 'Links interceptados em webviews do Instagram/TikTok',
            en: 'Broken Links in Instagram/TikTok Webviews',
          },
          detail: {
            pt: 'Navegadores embutidos desses apps costumam interceptar links do WhatsApp e redirecionar o usuário para a loja de aplicativos. Foi criada uma rota ponte fixa (/grupo) que nunca precisa ser alterada na bio, intercepta o acesso e força a abertura no Chrome via intent: no Android (ou exibe instrução rápida no iOS).',
            en: 'In-app browsers often intercept WhatsApp links and redirect users to the app store. A permanent bridge route (/grupo) was created so the bio link never has to change, intercepting requests to force Chrome via Android intent: URIs (or showing a quick guide on iOS).',
          },
        },
        {
          title: {
            pt: 'Limites de payload e execução do free tier serverless',
            en: 'Serverless Free Tier Payload & Timeout Limits',
          },
          detail: {
            pt: 'Enviar imagens brutas pelo servidor estouraria o timeout e o limite de payload das funções gratuitas, além de degradar a experiência de quem acessa pelo 4G.',
            en: 'Uploading raw images through serverless functions would hit payload and timeout limits on the free tier while degrading performance on 4G connections.',
          },
        },
        {
          title: {
            pt: 'Equilíbrio entre custo de banco e frescor das ofertas',
            en: 'Balancing Database Cost with Deal Freshness',
          },
          detail: {
            pt: 'Era preciso segurar picos de tráfego vindos das redes sociais sem esgotar conexões ou banda do plano gratuito, garantindo que ofertas recém-publicadas aparecessem quase imediatamente.',
            en: 'The system needed to absorb social media traffic spikes without exhausting free-tier database connections or bandwidth, while making newly published deals visible almost immediately.',
          },
        },
      ],
      decisions: [
        {
          title: {
            pt: 'Zero service_role + segurança no banco (RLS)',
            en: 'Zero service_role + Database-Level Security (RLS)',
          },
          detail: {
            pt: 'Evitar a chave mestra do Supabase reduz a superfície de ataque; toda autorização de escrita e administração é garantida diretamente pelo PostgreSQL via app_metadata.role = "admin".',
            en: 'Avoiding Supabase’s master key shrinks the attack surface; all write and admin authorization is enforced directly by PostgreSQL via app_metadata.role = "admin".',
          },
        },
        {
          title: {
            pt: 'Processamento de imagem no navegador (Client-side Canvas)',
            en: 'Client-Side Image Processing (Canvas)',
          },
          detail: {
            pt: 'Antes do upload, o próprio browser redimensiona a foto em um <canvas> de 800×800, comprime para WebP abaixo de 150 KB e envia direto ao Supabase Storage — zero custo de CPU/tempo no servidor e carregamento rápido no 4G.',
            en: 'Before uploading, the browser resizes photos on an 800×800 <canvas>, compresses them to WebP under 150 KB, and uploads directly to Supabase Storage — zero server CPU cost and fast loading on 4G.',
          },
        },
        {
          title: {
            pt: 'Cache de borda curto (s-maxage=30)',
            en: 'Short Edge Caching (s-maxage=30)',
          },
          detail: {
            pt: 'Como as páginas públicas não dependem de sessão, a CDN absorve picos de acesso reutilizando o HTML por 30 segundos, economizando leituras no banco enquanto qualquer nova oferta entra no ar em menos de 1 minuto.',
            en: 'Because public pages are session-independent, the CDN absorbs traffic spikes by reusing HTML for 30 seconds, saving database reads while keeping new deals live in under a minute.',
          },
        },
      ],
    },
  },
  {
    id: 2,
    slug: 'in-development-02',
    title: 'Slot 02',
    year: '2026',
    status: 'development',
    category: {
      pt: 'SISTEMA // EM DESENVOLVIMENTO',
      en: 'SYSTEM // IN DEVELOPMENT',
    },
    summary: {
      pt: 'Novo projeto em desenvolvimento. Em breve disponível para exploração.',
      en: 'New project in development. Coming soon for exploration.',
    },
    tech: [],
  },
  {
    id: 3,
    slug: 'in-development-03',
    title: 'Slot 03',
    year: '2026',
    status: 'development',
    category: {
      pt: 'SISTEMA // EM DESENVOLVIMENTO',
      en: 'SYSTEM // IN DEVELOPMENT',
    },
    summary: {
      pt: 'Novo projeto em desenvolvimento. Em breve disponível para exploração.',
      en: 'New project in development. Coming soon for exploration.',
    },
    tech: [],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getLiveProjects(): readonly Project[] {
  return PROJECTS.filter((p) => p.status === 'live');
}
