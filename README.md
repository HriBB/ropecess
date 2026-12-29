# Ropecess

The website of Ropecess, a rope access and work-at-height contractor: [ropecess.eu](https://ropecess.eu/).

Plain static HTML, vanilla JS and Tailwind CSS v4, built by one Node script and deployed to Netlify, in English and Slovenian (`/sl/`). One Netlify Function receives the Inquiry forms. The vocabulary is in [CONTEXT.md](CONTEXT.md), the decisions behind the architecture in [docs/adr/](docs/adr/).

## Working on it

Needs Node 24 and pnpm 11.

```bash
pnpm install
pnpm dev        # build, serve http://127.0.0.1:4310 and rebuild on every change
pnpm build      # build once into dist/
pnpm preview    # serve dist/ as Netlify will: response headers, 404 pages and the Inquiry function
pnpm test       # build, then run the Playwright checks
```

`node scripts/og-images.mjs` remakes the sharing pictures in `public/og/` after a page's card, headline or photo changed.

## Where things are

| Path | What |
| --- | --- |
| `build.mjs` | The build: renders every page in both languages and writes `dist/` |
| `src/content/` | All text as English and Slovenian pairs, the company's verified facts (`site.mjs`), the photo catalogue (`photos.mjs`) and the Inquiry forms' fields (`inquiry.mjs`) |
| `src/pages/` | The pages and the design they share. `index.mjs` lists them and says what a page module is; each page has its own stylesheet on top of `base.css` |
| `src/js/` | The two scripts: `site.js` on every page, `inquiry.js` on the pages with a form |
| `src/lib/` | Shared helpers: HTML, responsive pictures, fonts, icons, `<head>` and the SEO and hosting files |
| `netlify/functions/inquiry.mjs` | Receives the Inquiry forms at `/api/inquiry` and emails each Inquiry to the company |
| `assets/photos/` | Photo masters; the build makes the WebP files pages ask for |
| `assets/fonts/` | Font masters and their licences; the build makes the subset WOFF2 files |
| `public/` | Files copied to the site as they are: the sharing pictures |
| `scripts/` | `serve.mjs` (local server), `import-photos.mjs` (original photo to master), `og-images.mjs` (sharing pictures) |
| `tests/` | Playwright checks on the built site, run under its real response headers |

## The pages

| Address | Page |
| --- | --- |
| `/` | Homepage |
| `/services/` | The five Services and their Specialist Capabilities |
| `/professional-height-cleaning/` | Professional Height Cleaning |
| `/about/` | About |
| `/spacenet/` | Space Net, with the Space Net Inquiry form |
| `/contact/` | Contact, with the Contact Inquiry form |
| `/privacy/` | Privacy notice |

Each exists again under `/sl/`. An address that does not exist gets `/404.html`, or `/sl/404.html` under `/sl/`.

To add or change text, edit the page's file in `src/content/`: a text without its Slovenian half fails the build. To add a photo, add a line to `scripts/import-photos.mjs`, run it, and describe the photo in `src/content/photos.mjs`. A photo must not show another company's name or logo.

While a photo loads, a blurred copy of it shows in its place: the build makes one 16 pixels long for each crop a page draws and puts it in that page's stylesheet (`placeholderCss()` in `src/lib/images.mjs`). `site.js` then brings the photo into focus.

## Inquiries

The forms post to the function, which sends the Inquiry as an email over SMTP. It reads its settings from environment variables set in the Netlify UI:

| Variable | What |
| --- | --- |
| `EMAIL_SERVICE`, or `EMAIL_HOST` and `EMAIL_PORT` | The SMTP server: a nodemailer service name such as `gmail`, or host and port |
| `EMAIL_USERNAME`, `EMAIL_PASSWORD` | Its login; the username is also the sender |
| `CONTACT_EMAIL_TO`, `SPACENET_EMAIL_TO` | Who receives each kind of Inquiry. Default: the company's address |
| `INQUIRY_SECRET` | Optional: signs the form tokens. Default: derived from `EMAIL_PASSWORD` |

Locally nothing is emailed unless those variables are set. `INQUIRY_OUTBOX=/tmp/inquiries.jsonl pnpm preview` collects Inquiries in a file instead; the tests do the same.

## Deploys

Production is indexable and counts visits (`PUBLIC_INDEXABLE` and `PUBLIC_ANALYTICS` in `netlify.toml`). A Deploy Preview sends `X-Robots-Tag: noindex` with every response and loads no analytics, so Lighthouse reports its SEO category below 100 for that one reason; `PUBLIC_INDEXABLE=true pnpm build` gives the build production gets. An Inquiry sent from a Deploy Preview is a real email, with `[Preview]` in its subject.

## Building a part of it

```bash
PAGES=home,contact OUT_DIR=dist-part pnpm build     # some pages only, into their own folder
OUT_DIR=dist-part PORT=4331 pnpm test:only          # check that folder on its own port
OUT_DIR=dist-part SHOTS_DIR=test-results/shots pnpm test:only -g "renders cleanly"   # and save a full-page picture of every page
```
