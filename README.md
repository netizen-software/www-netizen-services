# Netizen Services Website

The Next.js source for the Netizen Services landing page and the Netizen Software subsidiary page.

## Routes

- `/` — Netizen Services introduction
- `/software` — Netizen Software subsidiary and project portfolio

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run lint
npm run build
```

The build produces a static export in `out/`, ready for a static host such as Cloudflare Pages.

## Cloudflare Workers deployment

The repository includes a Wrangler configuration for static assets.

```bash
npm run build
npm run preview
npm run deploy
```
