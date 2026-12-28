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

`node scripts/og-images.mjs` remakes the sharing pictures in `public/og/` after a Template's card, text or photo changed.

## Where things are

| Path | What |
| --- | --- |
| `build.mjs` | The build: renders every page and writes `dist/` |
| `src/content/` | All text, in English and Slovenian, the company's verified facts (`site.mjs`) and the photo catalogue (`photos.mjs`) |
| `src/templates/` | The Templates: candidate designs, built from the same content. The contract is at the top of `index.mjs` |
| `src/preview/` | The Template Preview: the launcher page and the bar for switching between Templates |
| `src/lib/` | Shared helpers: HTML, responsive pictures, fonts, icons, `<head>` and SEO files |
| `assets/photos/` | Photo masters; the build makes the WebP files pages ask for |
| `assets/fonts/` | Font masters and their licences; the build makes the subset WOFF2 files |
| `public/` | Files copied to the site as they are: the sharing pictures |
| `scripts/` | `serve.mjs` (local server), `import-photos.mjs` (original photo to master), `og-images.mjs` (sharing pictures) |
| `tests/` | Playwright checks on the built site, run under its real response headers |

## Current stage: Template Preview

The branch builds three Templates (homepage and Services page, in English) with a launcher at `/`, so the owner can compare them on one Netlify Deploy Preview:

| Address | Template | Character |
| --- | --- | --- |
| `/1/` | Kontor | Restrained and corporate: warm paper, serif headlines, one red |
| `/2/` | Datum | Precise and technical: a ruled sheet, spec tables, hi-vis yellow |
| `/3/` | Truss | Bold and photographic: graphite, poster headlines, signal orange |

The other four pages are stand-ins that say so. Every response carries `X-Robots-Tag: noindex`, so a Lighthouse run against the preview reports the SEO category below 100 for that one reason; `PUBLIC_INDEXABLE=true pnpm build` gives the build production will get.

Once a Template is picked it moves to `/`, the other two and the Template Preview are removed, the remaining pages and Slovenian are built, and production is made indexable (see `netlify.toml`).

## Building a part of it

```bash
TEMPLATES=kontor OUT_DIR=dist-kontor pnpm build    # one Template, into its own folder
OUT_DIR=dist-kontor PORT=4331 pnpm test:only       # check that folder on its own port
OUT_DIR=dist-kontor SHOTS_DIR=test-results/shots pnpm test:only   # and save a full-page picture of every page
```
