# Katy Family Dentists — Cinematic Redesign Concept

A complete, editable, multi-page website built with plain HTML, CSS, vanilla JavaScript, and esbuild. The project is an independent redesign concept based on publicly supplied clinic information.

## Open instantly with VS Code Live Server

1. Extract the ZIP.
2. Open the extracted project folder in VS Code.
3. Right-click the root `index.html`.
4. Choose **Open with Live Server**.

The root contains a generated static copy so links, styles, images, and scripts work with Live Server.

## Development

```bash
npm install
npm run build
npm run dev
```

Open the local URL printed by the development server. The build command outputs the production website to `dist/` and refreshes the Live Server-ready files at the project root.

## Vercel

- Build command: `npm run build`
- Output directory: `dist`
- Framework preset: Other

## Content maintenance

- Clinic facts, services, doctors, insurance plans, gallery items, and FAQs: `src/data/content.js`
- Search synonyms and concern-to-service mappings: `src/data/content.js`
- Reusable search normalization and combined filtering: `src/js/service-search.js`
- Page composition: `src/pages/render.js`
- Visual system and responsive design: `src/css/site.css`
- Interactions, AI concierge, speech, gallery, booking guide: `src/js/app.js`
- AI knowledge and safety responses: `src/js/ai-knowledge.js`
- Images and logo: `public/`
- Detailed maintenance workflow: `MAINTENANCE.md`

## Quality checks

```bash
npm run build
npm test
```

The QA script verifies the published service-search examples, concern/category combinations, generated routes, local links, assets, and legacy-brand removal.

## Important notes

- The AI concierge is a browser-based educational guide, not a diagnostic tool.
- The appointment guide does not transmit or confirm patient information.
- Online appointment actions continue to the clinic's official scheduler.
- Confirm current hours, services, insurance participation, and payment terms with the clinic.
- The site is configured `noindex,nofollow` as an independent redesign concept.
