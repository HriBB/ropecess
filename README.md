# Ropecess

The website of Ropecess, a rope access and work-at-height contractor: [ropecess.eu](https://ropecess.eu/).

Plain static HTML, vanilla JS and Tailwind CSS v4, built by one Node script and deployed to Netlify. The vocabulary is in [CONTEXT.md](CONTEXT.md), the decisions behind the architecture in [docs/adr/](docs/adr/).

## Working on it

Needs Node 24 and pnpm 11.

```bash
pnpm install
pnpm dev        # build, serve http://127.0.0.1:4310 and rebuild on every change
pnpm build      # build once into dist/
pnpm preview    # serve dist/ as Netlify will, response headers included
pnpm test       # build, then run the Playwright checks
```

## Where things are

| Path | What |
| --- | --- |
| `build.mjs` | The build: renders every page and writes `dist/` |
| `src/content/` | All text, in English and Slovenian, and the company's verified facts (`site.mjs`) |
| `src/templates/` | The Templates: candidate designs, built from the same content |
| `src/preview/` | The Template Preview: the launcher page and the bar for switching between Templates |
| `src/lib/` | Shared helpers: HTML, responsive pictures, `<head>` and SEO files |
| `assets/photos/` | Photo masters; the build makes the WebP files pages ask for |
| `public/` | Files copied to the site as they are |
| `scripts/` | `serve.mjs` (local server), `import-photos.mjs` (original photo to master) |

## Current stage: Template Preview

The branch builds three Templates (homepage and Services page, in English) at `/1/`, `/2/` and `/3/`, with a launcher at `/`, so the owner can compare them on one Netlify Deploy Preview. Every response carries `X-Robots-Tag: noindex`. Once a Template is picked it moves to `/`, the other pages and Slovenian are built, and production is made indexable (see `netlify.toml`).
