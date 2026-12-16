# Portfólio Interativo — Zózimo Guilherme (Next.js)

Portfólio interativo desenvolvido em **Next.js 15 (App Router + TypeScript)** e React 19, reunindo todos os **12 projetos publicados no Behance** (`behance.net/zozimoguilherme`) e o histórico profissional completo do currículo.

## Como rodar localmente

Certifique-se de ter o **Node.js 20+** instalado (se usar `nvm-windows`, selecione sua versão ou inclua no `PATH`):

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000` no navegador.

Para gerar e testar o build de produção:

```bash
npm run typecheck
npm run build
npm run start
```

## Estrutura do projeto

- `src/app/layout.tsx` — Configuração global, metadados e fontes (`Syne`, `Instrument Serif`, `Plus Jakarta Sans` e `JetBrains Mono` via `next/font/google`).
- `src/app/page.tsx` — Página principal renderizando o portfólio interativo.
- `src/app/projetos/[slug]/page.tsx` — Páginas dedicadas e pré-geradas estaticamente para cada um dos 12 projetos (`/projetos/m15-podcast`, `/projetos/hospital-oftalmologico-rp`, etc.).
- `src/app/globals.css` — Design system *Atelier Obsidian / Editorial Studio* com tema escuro (padrão), tema claro e `@media print` para impressão do currículo.
- `src/data/portfolio.ts` — Fonte única e tipada de dados (perfil, traduções PT/EN, projetos do Behance, experiências, competências e etapas do processo).
- `src/components/` — Componentes modulares (`Header`, `HeroSection`, `ProjectsSection`, `ProcessSection`, `TimelineSection`, `ContactSection`, `CaseStudyDrawer`, `ImageLightbox`, `CvModal`, `PortfolioClient`, `ProjectPageClient`, `SmartImage`).

## Como adicionar ou editar projetos

Abra `src/data/portfolio.ts` e edite o array `projects`. Cada projeto gera automaticamente:
- card na grade bento e linha na lista índice;
- estudo de caso no drawer lateral;
- rota estática permanente em `/projetos/<slug>`.

## Publicação (Deploy)

Projeto pronto para deploy gratuito na **Vercel**, **Netlify** ou **Cloudflare Pages** conectando o repositório Git (sem configuração extra).
