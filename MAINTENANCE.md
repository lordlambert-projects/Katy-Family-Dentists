# Katy Family Dentists — Maintenance Guide

This project uses plain HTML generation, CSS, vanilla JavaScript, and esbuild. Edit the source files under `src/`, then run `npm run build`; do not hand-edit the generated route files at the project root or inside `dist/`.

## Clinic information

Edit the `brand` object in `src/data/content.js` for the clinic name, phone number, address, directions link, official scheduler, and hours notice. Keep the visible phone number and its `tel:` value together. Do not add an email address or opening hours unless they have been verified from an official source.

## Services and search

- Service records: `src/data/content.js` → `services`
- Patient-language synonyms: `src/data/content.js` → `serviceSearchAliases`
- Concern buttons: `src/data/content.js` → `concernFilters`
- Search normalization and combined filtering: `src/js/service-search.js`

Each service needs a stable slug, name, category, summary, expectation copy, and relevant keywords. When adding a service, add its synonyms and concern associations in the same file. The interface always applies search query, concern, and category together.

## AI concierge

- Knowledge and structured contact actions: `src/js/ai-knowledge.js`
- Panel behavior, speech, scrolling, and interruption handling: `src/js/app.js`
- AI layout and responsive styling: `src/css/site.css`

AI links are created through structured actions rather than raw HTML. Keep medical answers general and direct personal questions to a dental professional. Do not add fake diagnosis, availability, prices, or appointment confirmation.

## Pages and assets

- Page composition and routes: `src/pages/render.js`
- Shared template: `src/index.template.html`
- Images and logo: `public/`
- Production output: `dist/`

Use optimized local images in `public/images/`. Important above-the-fold images should remain eager; below-the-fold imagery can use lazy loading when added.

## Build and QA

```bash
npm install
npm run build
npm test
```

`npm run build` generates all routes in `dist/` and refreshes the Live Server-ready files at the project root. `npm test` validates service queries, combined filters, AI contact actions, generated routes, phone links, local assets, and legacy-brand removal.

## VS Code and deployment

- Live Server: right-click the root `index.html` after running the build.
- Vercel build command: `npm run build`
- Vercel output directory: `dist`
- Sites configuration: `.openai/hosting.json`

Keep `.openai/hosting.json`, `package.json`, `package-lock.json`, and `scripts/build.mjs`. Do not commit `node_modules`, private credentials, or temporary caches.
