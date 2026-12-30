// The site's pages and the design they share: bold and photographic.
// Graphite, steel greys, poster headlines in condensed capitals, signal orange.
//
//   layout.mjs     skip link, header, menu for narrow screens, quote band, footer
//   parts.mjs      photos by key, icons, the wordmark, headlines set in lines, the opening photo of an inner page
//   form.mjs       the Inquiry form
//   og.mjs         the sharing pictures
//   base.css       colours, the type scale and everything every page shares
//   <page>.mjs     one page, with <page>.css beside it for its own sections
//
// A page module's default export is:
//
//   meta          { title, description } as L() pairs, from the page's content file
//   stylesheet    path of its Tailwind entry file, from the repo root
//   scripts       names of the scripts in src/js it needs besides site.js, e.g. ['inquiry']
//   render        (context) => { body, preload?, bodyClass? }
//   card          its sharing picture: see og.mjs. A page without one shares the homepage's
//
// `context` is what build.mjs hands every page:
//
//   config        see resolveConfig() in lib/seo.mjs
//   lang          'en' or 'sl'
//   key           the page's key in PAGES
//   year          of the build, for the copyright line
//   href          (pageKey, hash = '') => path of a page in this language, e.g. href('services', '#rigging')
//   languages     [{ lang, name, current, href }] for the language switcher

/** The tab icon: the wordmark's first letter (Archivo Condensed, drawn as an outline) behind its orange bar. */
const icon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#101214"/><rect x="9" y="10" width="5" height="28" fill="#ff6a1a"/><path fill="#f3f4f2" d="M19.5 38L19.5 10L28.87 10Q31.93 10 33.66 11.1Q35.4 12.2 36.09 14.1Q36.78 15.99 36.78 18.31Q36.78 20.76 36.19 22.76Q35.6 24.75 34.13 25.98L37.72 38L31.28 38L28.63 28.06L25.7 28.06L25.7 38ZM25.7 23L27.98 23Q29.44 23 30.02 21.84Q30.59 20.68 30.59 18.93Q30.59 17.7 30.34 16.87Q30.1 16.03 29.53 15.6Q28.96 15.18 27.9 15.18L25.7 15.18Z"/></svg>'

export const design = {
  /** Colour of the browser's interface around the page. */
  themeColor: '#101214',
  icon,
  /** The font faces: see lib/fonts.mjs. */
  fonts: [
    // Headlines: one width and one weight, only ever large, so no hinting.
    // The fallback is measured on lower case; in capitals it runs 1.3% wide.
    // `adjust` sets it a little narrower than the web font instead, so a
    // headline line that fits in Archivo always fits in the fallback too.
    {
      family: 'Archivo Condensed',
      file: 'archivo.ttf',
      axes: { wdth: 62, wght: 800 },
      fallback: 'sans',
      adjust: 0.97,
      hinting: false,
      preload: true,
    },
    // Text and interface.
    { family: 'Archivo', file: 'archivo.ttf', axes: { wdth: 100, wght: [400, 700] }, fallback: 'sans', preload: true },
  ],
}

/**
 * The pages by their key in PAGES. Each is loaded when it is built, so a
 * build of some pages (PAGES=home,contact) never reads the others.
 */
export const pages = {
  home: () => import('./home.mjs'),
  services: () => import('./services.mjs'),
  heightCleaning: () => import('./height-cleaning.mjs'),
  about: () => import('./about.mjs'),
  spacenet: () => import('./spacenet.mjs'),
  contact: () => import('./contact.mjs'),
  privacy: () => import('./privacy.mjs'),
}

/** The page for an address that does not exist: /404.html and /sl/404.html. */
export const notFound = () => import('./not-found.mjs')
