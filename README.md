# Aquires Help

Statické help centrum pre help.aquires.ai (Next.js static export + Tailwind + MDX, hosting na GitHub Pages).

## Spustenie

```bash
npm install
npm run dev
```

## Pridanie článku

Vytvor súbor `content/<kategoria>/<slug>.mdx`:

```mdx
---
title: Názov článku
description: Krátky popis
order: 2
---

Text článku v Markdown/MDX.
```

Kategórie sa definujú v `lib/content.ts`. Vyhľadávanie sa generuje pri builde automaticky.

## shadcn

```bash
npx shadcn@latest init
npx shadcn@latest add button accordion
```

`lib/utils.ts` (`cn`) už existuje, shadcn ho nepreskočí.

## Deploy

Push na `main` spustí `.github/workflows/deploy.yml`. V repozitári nastav Settings → Pages → Source: GitHub Actions a custom domain `help.aquires.ai`. DNS: CNAME `help` → `<github-user-alebo-org>.github.io`.
