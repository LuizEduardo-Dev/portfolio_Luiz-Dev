# AGENTS.md — Portfólio Luiz Dev · V3

Guia para agentes (e humanos) trabalhando neste repositório. Leia inteiro antes de qualquer alteração.

## 1. Visão

A V3 **evolui** a V2 (não a apaga) com foco em **animações e coreografia de scroll**, inspirada em **Lando Norris (OFFBrand)** e **Aether 1** (Awwwards): scroll fluido, animações coreografadas e transições contínuas entre seções e páginas.

- Tom: **tech/produto moderno** (dominante) com **toques pontuais de WebGL/shaders** de alto impacto.
- Leitura limpa, foco em engenharia. Estética industrial, sem neon exagerado.
- **Dark-only** (sem tema claro). **Sem blog.** **Sem preloader/intro bloqueante.**

## 2. Estado atual (V2)

Next.js 15.3 (App Router), React 19, TypeScript, Tailwind v4, shadcn/radix, GSAP + ScrollTrigger + `@gsap/react`, Lenis, Three.js, simplex-noise, i18n PT/EN via `LanguageContext`, rota `api/whatsapp`.

Estrutura: `src/components/{animations,sections,ui}`, `src/context`, `src/lib`, `src/types`, `src/app`.

## 3. Workflow do repositório

- Todo o trabalho da V3 acontece na **branch `v3`**. Nunca commitar direto na `main`.
- Commits pequenos, convencionais (`feat:`, `fix:`, `refactor:`, `chore:`).
- Cada etapa só é considerada concluída após **aprovação explícita do Luiz**.
- Não instalar dependências novas sem avisar e justificar.

## 4. Stack e restrições

| Item | Decisão |
|---|---|
| Framework | **Next.js 15** (não migrar de major durante o redesign) |
| Animação | **GSAP + ScrollTrigger + Lenis** (única engine de animação do DOM) |
| 3D/Shaders | **Three.js puro** (sem R3F/OGL), GLSL próprio |
| Proibido | Framer Motion / Motion (evita duas engines disputando o DOM) |
| Linguagem | TypeScript **strict**, **zero `any`** |
| Estilo | Tailwind v4; dark-only |

### Bundle
- Three.js e shaders carregados via `dynamic import` / lazy loading, só no cliente e só onde necessário.
- Seções abaixo da dobra carregam sob demanda.
- Preferir Server Components; `"use client"` apenas onde há interação/animação.

## 5. Design system

- **Paleta:** preto + azul escuro (industrial/tech). Definir tokens como CSS variables em `globals.css` (ex.: `--bg`, `--surface`, `--blue-*`, `--text`, `--muted`). A cor de acento deve ser contida, sem neon.
- **Tipografia (decidido):** **Space Grotesk** para títulos/UI + **JetBrains Mono** para dados/telemetria. A **Anton itálica da V2 é aposentada**. Carregar via `next/font`.
- Hero: **sem blades** (descartadas na Fase 2). Atmosfera em shader com **névoa azul que reage ao mouse como um fluido** (simulação de fluido em resolução reduzida, referência Aether 1).

## 6. Escopo de animações

### Manter / refazer / descartar
| Item | Ação |
|---|---|
| Hero com blades | **Descartar** blades/pin → hero estático com shader de fluido interativo |
| ProfileReveal | Refazer |
| Partículas de fundo | **Descartar** → substituir por shader |
| Cursor customizado | Refazer (somente desktop) |
| Carrossel de projetos | Refazer |
| Navbar | Refazer |
| About | Refazer |
| Contact | Refazer |

### Técnicas aprovadas
1. **Shaders GLSL (Three.js)** para a atmosfera da Hero; opcionalmente efeito sutil nas imagens dos projetos.
2. **Split text** por linha/palavra para títulos e textos-chave.
3. **Parallax suave** no scroll entre seções.
4. **Magnetic buttons** + **cards com spotlight border** e micro-tilt (**máx. 2°–4°**).
5. **View Transitions / transição fluida de rota** entre Home e `/projects/[slug]`.

### Fora de escopo
Preloader/intro, scroll horizontal, cards 3D exagerados, Framer Motion.

## 7. Sistema base de animação (Fase 1)

Construído **antes** de qualquer seção:

- `src/lib/motion/tokens.ts`: durações, easings (custom eases do GSAP) e distâncias padrão. **Nenhum valor mágico de duração/easing nos componentes.**
- Setup central de GSAP (plugins registrados uma vez) e Lenis integrado ao ticker do GSAP/ScrollTrigger.
- Hooks reutilizáveis (ex.: `useReducedMotion`, `useIsDesktop`/`useMediaQuery`, `useSplitReveal`, `useParallax`, `useMagnetic`, `useTilt`).
- `gsap.matchMedia()` para separar desktop / mobile / reduced-motion.
- Cleanup obrigatório (`useGSAP` com `scope`, `revertOnUpdate`, kill de ScrollTriggers, dispose de Three: geometries, materials, renderer, listeners).

### Split text + i18n (requisito crítico)
- Troca de idioma **não pode** quebrar layout nem **duplicar spans**.
- Ao mudar o idioma: reverter o split (`SplitText.revert()` ou equivalente) → atualizar o texto → refazer o split, tudo dentro do `useGSAP` com dependência no idioma.
- Manter `aria-label` no elemento pai com o texto completo e `aria-hidden` nos spans gerados, para leitores de tela.
- Aguardar `document.fonts.ready` antes de medir/dividir linhas; refazer no resize.

## 8. Mobile e acessibilidade

### `prefers-reduced-motion` (obrigatório)
- Desativar shaders, parallax, tilt, magnetic e scrub pesado; usar fade simples ou estado final estático.
- Lenis desativado ou simplificado.

### Mobile (versão adaptada e mais leve)
- Sem cursor customizado e sem magnetic buttons.
- Sem WebGL pesado: fallback em CSS/gradiente ou shader simplificado (DPR limitado, menos octaves).
- Sem tilt; animações mais curtas.

### WebGL
- Pausar render fora da viewport (`IntersectionObserver`) e com a aba oculta.
- Limitar DPR (`Math.min(devicePixelRatio, 1.5–2)`); fallback se WebGL indisponível.

### Metas de qualidade
- **Lighthouse 90+** em Performance, Acessibilidade e SEO (mobile).
- Evitar CLS (reservar espaço para imagens/vídeos); animar só `transform`/`opacity` sempre que possível.
- Foco visível, navegação por teclado, contraste adequado, HTML semântico, `alt` em imagens.

## 9. Conteúdo e páginas

- **Remover os projetos antigos da V2**; criar projetos novos e mais robustos, com imagens/mockups novos.
- Cards suportam **vídeo curto de preview no hover** (`muted`, `playsInline`, `preload="none"`/lazy, poster; **desligado no mobile**; respeitar reduced-motion).
- **Páginas por projeto:** `/projects/[slug]` em formato **Case Study** (arquitetura, desafios técnicos, decisões de engenharia).
- Dados dos projetos tipados em `src/types/project.ts` + fonte única (ex.: `src/lib/projects.ts`), com `generateStaticParams`.
- **SEO técnico:** `generateMetadata` dinâmico + OpenGraph por rota, `sitemap`, `robots`.
- **i18n PT/EN obrigatório**, inclusive nas páginas internas. Todo texto novo entra nos dois idiomas.
- **Estratégia de i18n:** o `LanguageContext` continua **no cliente** (sem migrar para rotas `/pt` `/en`). No servidor, `generateMetadata`/OG usam **idioma padrão fixo: PT-BR** (`lang="pt-BR"`). Os dados de projeto mantêm campos PT e EN, mas os metadados do servidor leem apenas o PT-BR.
- A rota `api/whatsapp` (proteção do número) deve ser mantida.

## 10. Convenções de código

- TypeScript strict, **sem `any`**; tipar refs, props e uniforms de shader.
- Componentes pequenos, nomeados por responsabilidade; animação em hooks, não espalhada em JSX.
- Pastas: `components/animations` (primitivas), `components/sections`, `components/ui`, `lib/motion`, `lib/webgl` (shaders `.glsl`/strings + helpers).
- Nada de `setTimeout` para sincronizar animação; usar callbacks/timelines.
- Sem `console.log` e sem código morto ao finalizar uma etapa.
- Rodar `npm run lint` e `npm run build` antes de pedir aprovação.

## 11. Fases

1. **Fundação:** branch `v3`, tokens de design (cores/fontes), tokens de motion, setup GSAP + Lenis, hooks base, utilitário de split text com i18n. *(aprovação)*
2. **Hero:** shader de atmosfera + simulação de fluido interativa no mouse (lazy), sem blades; fallback CSS (mobile/reduced-motion). Perfil provisório como seção estática. *(aprovação)*
3. **Navbar + cursor + magnetic.** *(aprovação)*
4. **ProfileReveal + About.** *(aprovação)*
5. **Projetos:** novo carrossel/lista, cards (spotlight, tilt, vídeo no hover). *(aprovação)*
6. **Case Study** `/projects/[slug]` + transições de rota + SEO/OG. *(aprovação)*
7. **Contact.** *(aprovação)*
8. **Polimento:** Lighthouse, a11y, bundle, QA mobile, README V3.

## 12. Regras para agentes

- Não codifique fora da fase atual nem faça refactors não solicitados.
- Antes de cada fase, apresente um breve plano e aguarde confirmação.
- Em dúvida sobre direção visual, pergunte; não presuma.
- Não invente conteúdo de projetos: peça os dados reais ao Luiz.
- Não adicione bibliotecas de animação além das aprovadas.
- Ao finalizar uma etapa, liste o que mudou, como validar e o que ficou pendente.

## 13. Pontos em aberto

- Valores exatos da paleta azul/preto (proposta no plano da Fase 1, pendente de aprovação).
- **Reveal da foto de perfil (Fase 4):** com as blades descartadas, definir método (emergir da névoa por máscara/displacement, revelar pelo cursor, ou clip-path orgânico).
- Lista dos novos projetos, textos dos case studies e assets (imagens, mockups, vídeos).
- Referências visuais específicas (frames/prints) dos sites do Lando Norris e Aether 1 para guiar a coreografia.
- **SplitText:** decidido usar o `SplitText` nativo do GSAP 3.14 (`gsap/SplitText`). Validar na Fase 1 que o import funciona após `npm install`.
