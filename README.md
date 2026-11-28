# Usersoft Wiki

Official knowledge base for software products and development history of Usersoft Incorporated.

## Stack

- Astro 5
- TypeScript
- Static output for GitHub Pages
- Markdown-ready content architecture

## Development

```bash
npm install
npm run dev
```

Build locally:

```bash
npm run build
npm run preview
```

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push to `main`.

In the repository settings, enable **Settings → Pages → Build and deployment → GitHub Actions**.

## Product catalogue

The initial catalogue is maintained in `src/data/products.ts`. Product statuses distinguish released software, active development and planned projects.

## Security

The public site is static. Do not put private tokens, credentials, or privileged publishing secrets in client-side code. A future protected editorial/admin workflow must use a separate trusted backend or serverless endpoint.

## Scope

This wiki documents Usersoft products. XSnake and XWiki are intentionally outside the scope of this project.