# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (Next.js, port 3000)
npm run build    # Production build
npm run lint     # ESLint check
```

No test suite is configured.

## Architecture

Single-page marketing website for **Master Engenharia Condominial** (condominium engineering consultancy in São Paulo, Brazil). Built with Next.js 19 App Router, Tailwind CSS v4, and shadcn/ui.

**Page structure:** `src/app/page.tsx` composes all sections in order: `SiteHeader → Hero → About → Services → Process → Projects → Testimonials → Blog → CtaBand → Contact → SiteFooter → WhatsappFloat`. Each section is its own component in `src/components/`.

**Content layer:** All site-wide config (business name, phone, WhatsApp number, email, address, nav links) lives in `src/lib/site.ts`. Blog articles (stored as structured data, not markdown files) are in `src/lib/articles.ts` — each article has `slug`, `image`, `category`, `date`, `title`, `excerpt`, and an array of `ArticleSection` objects with optional `heading` and `body`. Article detail pages render at `/artigos/[slug]` via `src/app/artigos/[slug]/page.tsx`.

**Styling:** Tailwind CSS v4 with CSS variables for theming defined in `src/app/globals.css`. The `@/lib/utils.ts` exports a `cn()` helper (clsx + tailwind-merge). shadcn components go in `src/components/ui/`. Icons via lucide-react.

**Key details:**
- TypeScript errors are ignored during build (`ignoreBuildErrors: true` in `next.config.mjs`) — don't rely on the build to catch type issues, run `tsc --noEmit` manually.
- Vercel Analytics is only enabled in production (`process.env.NODE_ENV === 'production'`).
- Language is **Brazilian Portuguese** — all user-facing text must be in pt-BR.
- To add a new blog article, append to the `articles` array in `src/lib/articles.ts`.
- To update contact info or nav links, edit `src/lib/site.ts`.
