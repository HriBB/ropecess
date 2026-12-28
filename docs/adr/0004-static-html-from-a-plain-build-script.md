# Static HTML from a plain build script, no framework

The site is six pages in two languages whose content rarely changes, so `build.mjs` renders it to plain HTML files with template literals: the Tailwind v4 stylesheet inlined, one small vanilla script, no client-side framework and no bundler. We chose this to get the fastest possible pages for B2B visitors and search engines (Lighthouse 100 is a requirement), to have a dependency list short enough to audit (Tailwind, sharp, Playwright), and because nothing on the site needs client-side state.

## Considered Options

- **The React Router 7 app we had** (with Vite, DaisyUI, Radix, shadcn). Dropped: it shipped a runtime and hydration for pages that are static text and pictures, needed a server adapter on Netlify, and carried some forty dependencies to keep current.
- **A static-site generator** (Astro, Eleventy). A framework's conventions and upgrade path, for what is a few hundred lines of our own code.

## Consequences

- Nothing runs on a server, so the Inquiry forms need a backend of their own (a Netlify Function or Netlify Forms), decided when the Contact page is built.
- Inline styles are allowed in the Content-Security-Policy by hash, not by `'unsafe-inline'`, so page markup must not use `style=""` attributes.
- Templates are functions returning strings: there is no automatic escaping. Text that does not come from our own content files must go through `esc()`.
