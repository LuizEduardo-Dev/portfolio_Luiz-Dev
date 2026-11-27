# Luiz Eduardo — Interactive Portfolio V3

![Next.js](https://img.shields.io/badge/Next.js-15-05070b?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-0b1f3a?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-123a6b?style=for-the-badge&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-GLSL-2563b8?style=for-the-badge&logo=threedotjs)
![GSAP](https://img.shields.io/badge/GSAP-3.14-0a0f18?style=for-the-badge&logo=greensock)

Portfólio pessoal de engenharia de software com estética industrial **dark-only** (preto + azul escuro), coreografia cinematográfica dirigida por scroll e páginas dedicadas de **Case Study** por projeto.

## Destaques da V3

- **Stage 3D Persistente (Three.js puro + GLSL):** escultura procedural (`IcosahedronGeometry` + shell geodésico wireframe + anéis orbitais) com Vertex Shader (3D Simplex Noise e recálculo de normais) e Fragment Shader (profundidade metálica + Fresnel consumindo os tokens CSS da paleta). Carregada sob demanda (`dynamic import`) somente no desktop sem `prefers-reduced-motion`, com DPR limitado a `1.5`, pausa automática em `visibilitychange` e `dispose()` completo no unmount.
- **Scroll-Driven Camera Rig (5 Atos):** Master Timeline no GSAP (`ScrollTrigger` + `Lenis` sincronizados no mesmo ticker) com labels `hero → profile → projects → about → contact`, ancorada dinamicamente nas seções reais do DOM e recalculada na troca de idioma.
- **Sistema Base de Motion:** tokens centralizados em `src/lib/motion/tokens.ts` (durações, `CustomEase`, distâncias, `CAMERA_PITCH`), `gsap.matchMedia()` via `useMotionContext`, `SplitReveal` compatível com i18n PT/EN, `<Magnetic>`, `useTilt` (máx. 3°), spotlight border e transições de rota com **View Transitions API** (`<TransitionLink>`).
- **Case Studies (`/projects/[slug]`):** páginas geradas estaticamente via `generateStaticParams` com arquitetura, desafios técnicos e decisões de engenharia, além de `generateMetadata` dinâmico, imagens OpenGraph geradas via `next/og`, `sitemap.xml` e `robots.txt`.
- **Acessibilidade, Mobile e Segurança:** respeito integral a `prefers-reduced-motion` (fallback CSS estático sem baixar Three.js, sem pin/scrub/tilt), versão mobile adaptada sem cursor customizado nem WebGL pesado, i18n PT/EN em tempo real e rota `/api/whatsapp` protegendo o número de contato.

## Stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Linguagem:** TypeScript (`strict`, zero `any`)
- **Estilo & Tipografia:** Tailwind CSS v4, Space Grotesk + JetBrains Mono (`next/font`)
- **Animações:** GSAP 3.14 (`ScrollTrigger`, `SplitText`, `CustomEase`, `@gsap/react`) + Lenis
- **3D / Shaders:** Three.js puro + GLSL próprio

## Estrutura principal

```text
src/
├── app/
│   ├── api/whatsapp/          # Route Handler protegido para redirecionamento WhatsApp
│   ├── projects/[slug]/       # Case Studies (SSG + generateMetadata + OG dinâmico)
│   ├── opengraph-image.tsx    # Card OpenGraph global (next/og)
│   ├── robots.ts / sitemap.ts # SEO técnico automático
│   ├── globals.css            # Design tokens V3 + View Transitions CSS
│   └── layout.tsx / page.tsx
├── components/
│   ├── animations/            # SceneStage, SmoothScroll, SplitReveal, Magnetic, TransitionLink, ScrollIndicator
│   ├── sections/              # Hero, ProfileReveal, ProjectCarousel, ProjectCard, About, Contact, CaseStudyView
│   └── ui/                    # Navbar, CustomCursor, SectionHeader, BackToTop
├── context/
│   └── LanguageContext.tsx    # i18n PT/EN no cliente
├── lib/
│   ├── motion/                # tokens.ts, media.ts e hooks reutilizáveis
│   ├── webgl/                 # sceneStage.ts, rig.ts e shaders/core.ts
│   ├── gsap.ts                # Registro central de plugins e CustomEase
│   ├── projects.ts            # Fonte única tipada dos projetos e Case Studies
│   └── site.ts                # SITE_URL e metadados base PT-BR
└── types/
    └── project.ts
```

## Desenvolvimento local

```bash
npm install
npm run dev
```

Validação de produção:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Variáveis de ambiente opcionais:
- `NEXT_PUBLIC_SITE_URL`: URL canônica usada em `metadataBase`, `sitemap.xml` e `robots.txt` (padrão: `https://portfolio-luiz-dev.vercel.app`).
- `WHATSAPP_NUMBER`: número usado pela rota `/api/whatsapp`.
