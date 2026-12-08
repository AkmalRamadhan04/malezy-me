# malezy.me — Akmal Ramadhan Portfolio & Research Hub

A 100% static, portable personal portfolio and research hub built with **React + Vite + TypeScript + Tailwind CSS**. Designed for zero backend dependencies and instant deployment to **Cloudflare Pages** (or any static host) from the standalone `dist/` output folder.

## Features
- **Single-File Content Management:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update bio, project URLs, research papers, technical stack tags, and contact links.
- **Refined Editorial-Technical Theme:** Crisp dark obsidian slate default with light editorial paper toggle (zero FOUC, persisted in `localStorage`) plus subtle emerald & warm amber accents.
- **Subtle Bilingual Toggle (`EN | ID`):** Clean English academic/developer default with idiomatic Indonesian switch.
- **Interactive Research Portfolio:** Filter papers by status (`All`, `Under Review`, `In Preparation`, `Roadmap`), expand methodological briefs, and copy formatted BibTeX citations in one click.
- **Self-Hosted Fonts & Privacy-First:** Bundled variable WOFF2 fonts (`Inter`, `Newsreader`, `JetBrains Mono`) via `@fontsource-variable` — zero tracking cookies, zero Google Font pings, zero proprietary APIs.

## Quick Start

```bash
npm install
npm run dev
```

## Build Static Output (`dist/`)

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Pages

### Option A — GitHub Integration (Recommended)
1. Push this directory to a GitHub repository.
2. In Cloudflare Pages, connect the repository:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Bind custom domain `malezy.me` (and optionally `www.malezy.me` → redirect).

### Option B — Direct CLI Upload (Wrangler)
```bash
npm run build
npx wrangler pages deploy dist --project-name malezy-me
```

## Editing Content
All projects, paper titles, abstracts, method tags, and contact details live in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- Replace `contact.academicEmail` with your preferred institutional email.
- Populate `contact.orcidUrl`, `contact.googleScholarUrl`, or `contact.linkedinUrl` to automatically show additional academic profile links in the footer.
- Add `paperUrl` to any entry in `papers[]` to display a direct Preprint / DOI button.
