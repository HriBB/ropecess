// Small pieces every Kontor page is built from: pictures by key, icons, and
// the quote band that closes each page.
import { home } from '../../content/home.mjs'
import { photo } from '../../content/photos.mjs'
import { site } from '../../content/site.mjs'
import { esc, pick } from '../../lib/html.mjs'
import { img, picture, preloadLinks } from '../../lib/images.mjs'

/** t(lang) gives a function that picks a text in that language and escapes it for HTML. */
export const t = (lang) => (value) => esc(pick(value, lang))

/**
 * A headline of several sentences with each sentence on a line of its own:
 * "Planned on the ground. Delivered at height." reads as two statements.
 */
export const lines = (lang) => (value) =>
  pick(value, lang)
    .split(/(?<=[.?!])\s+/)
    .map((sentence) => `<span class="block">${esc(sentence)}</span>`)
    .join(' ')

/** The options of img() or picture() for a photo: its alt text and focus point, then yours. */
function pictureOptions(key, lang, options) {
  const entry = photo(key)
  const focus = options.focus ?? entry.focus
  return {
    alt: pick(entry.alt, lang),
    ...options,
    focus,
    ...(options.sources && { sources: options.sources.map((source) => ({ focus, ...source })) }),
  }
}

/** A photo by key: an <img>, or a <picture> when `sources` gives it other shapes for wider screens. */
export function pic(key, lang, options = {}) {
  const all = pictureOptions(key, lang, options)
  return all.sources ? picture(key, all) : img(key, all)
}

/**
 * A page's hero photo. From 64rem it stands beside the text and is the
 * largest thing on the first screen; on narrower screens it lies below the
 * first screen. So it is fetched at once but claims no priority of its own:
 * the preload tag, which applies from 64rem only, gives it that where it is
 * due, and on a phone the fonts and the text come first.
 */
export const heroPic = (key, lang) => pic(key, lang, SLOT.hero)

/** The preload tag of the hero photo, for screens from 64rem. */
export const heroPreload = (key, lang) => preloadLinks(key, pictureOptions(key, lang, SLOT.hero)).slice(0, 1)

/**
 * The places a photo is drawn in, as options of pic(): the shape, how wide
 * the layout draws it (`sizes`) and the file widths to choose from. The widths
 * sit close to what the layout needs at one and two device pixels, so no
 * screen downloads much more picture than it shows.
 *
 * The layout they follow (see styles.css): the content is 90vw wide, 78rem at
 * most, which it reaches at a screen of 87rem; from 64rem it is a grid of
 * twelve columns with 4rem gaps, below 40rem a single column.
 */
const block = 'block h-auto w-full'
// On a phone a photo spans the content. A screen of three device pixels gets about two: finer is not seen in a photo.
const phone = { sizes: '(min-resolution: 2.5dppx) 64vw, 90vw', widths: [480, 672, 800, 1040] }
const third = '(min-width: 87rem) 24.7rem, (min-width: 64rem) calc(30vw - 1.34rem), calc(45vw - 1rem)'
const half = '(min-width: 87rem) 38rem, calc(45vw - 1rem)'
export const SLOT = {
  /** The hero photo: half the screen from 64rem, the full width below. Phones with very dense screens get two device pixels, not three. */
  hero: {
    ratio: '3/2',
    widths: [480, 640, 736, 864, 1024, 1280],
    sizes: '(min-resolution: 2.5dppx) 70vw, 100vw',
    sources: [{ media: '(min-width: 64rem)', widths: [640, 736, 864, 1024, 1280, 1600, 2000], sizes: '50vw' }],
    eager: true,
    priority: false,
  },
  /** A Service card in the row of three. */
  cardThird: {
    ...phone,
    ratio: '16/9',
    sources: [{ media: '(min-width: 40rem)', ratio: '4/3', widths: [320, 400, 480, 640, 800], sizes: third }],
    cls: block,
  },
  /** The fourth Service card: half the content from 64rem, one of two columns below. */
  cardHalf: {
    ...phone,
    ratio: '16/9',
    sources: [
      { media: '(min-width: 64rem)', ratio: '16/9', widths: [480, 640, 800, 1040, 1216], sizes: half },
      { media: '(min-width: 40rem)', ratio: '4/3', widths: [320, 400, 480, 640, 800], sizes: 'calc(45vw - 1rem)' },
    ],
    cls: block,
  },
  /** The fifth Service card: half the content from 64rem, the whole of it below. */
  cardWide: {
    ...phone,
    ratio: '16/9',
    sources: [
      {
        media: '(min-width: 40rem)',
        ratio: '16/9',
        widths: [480, 640, 800, 1040, 1216, 1600],
        sizes: '(min-width: 87rem) 38rem, (min-width: 64rem) calc(45vw - 1rem), 90vw',
      },
    ],
    cls: block,
  },
  /** A photo across the whole content. */
  wide: {
    ...phone,
    ratio: '3/2',
    sources: [{ media: '(min-width: 40rem)', ratio: '21/9', widths: [800, 1040, 1248, 1600, 2000], sizes: '(min-width: 87rem) 78rem, 90vw' }],
    cls: block,
  },
  /** The large photo of a pair, six columns wide. */
  pairSix: {
    widths: [480, 640, 800, 1040, 1200, 1600],
    sizes: `(min-width: 87rem) 37rem, (min-width: 64rem) calc(45vw - 2rem), ${phone.sizes}`,
    cls: block,
  },
  /** The large photo of a pair, seven columns wide. */
  pairSeven: {
    ratio: '4/3',
    widths: [480, 672, 720, 960, 1200, 1440],
    sizes: `(min-width: 87rem) 43.8rem, (min-width: 64rem) calc(52.5vw - 1.67rem), ${phone.sizes}`,
    cls: block,
  },
  /** The small photo set into the corner of a pair. */
  inset: {
    ratio: '1/1',
    widths: [240, 320, 480, 640],
    sizes: '(min-width: 87rem) 16.7rem, (min-width: 64rem) 20vw, 32vw',
    cls: block,
  },
  /** A Specialist Capability's photo: a quarter of the content from 64rem, half of it from 40rem, a thumbnail below. */
  capability: {
    ratio: '4/3',
    widths: [208, 288, 416, 576, 800],
    sizes: '(min-width: 87rem) 18rem, (min-width: 64rem) calc(22.5vw - 1.5rem), (min-width: 40rem) calc(45vw - 1rem), 6.5rem',
    cls: block,
  },
}

const svg = (paths, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">${paths}</svg>`

export const icon = {
  arrow: svg('<path d="M4.5 12h14.5M13 6l6 6-6 6"/>', 'icon arrow'),
  down: svg('<path d="M12 4.5V19M6 13l6 6 6-6"/>'),
  phone: svg(
    '<path d="M5 4h4l1.5 4.5-2.2 1.6a12 12 0 0 0 5.6 5.6l1.6-2.2L20 15v4a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z"/>',
  ),
  mail: svg('<path d="M3.5 6h17v12h-17zM4 6.5l8 6.5 8-6.5"/>'),
  menu: svg('<path d="M4 8h16M4 16h16"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
}

/** The phone number and the email address as links, one per line. */
export const contactLinks = (cls = '') => `<a class="${cls}" href="${site.phone.href}">${icon.phone}<span>${esc(site.phone.display)}</span></a>
<a class="${cls}" href="mailto:${site.email}">${icon.mail}<span>${esc(site.email)}</span></a>`

/** The charcoal band that closes a page: the invitation, the button to Contact, phone and email. */
export function quoteBand({ lang, href }) {
  const text = t(lang)
  const line = 'flex min-h-11 items-center gap-3 text-lg font-medium text-paper hover:underline underline-offset-4'
  return `<section class="on-ink bg-ink text-paper" aria-labelledby="quote-title">
  <div class="wrap grid gap-x-16 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
    <div class="lg:col-span-7">
      <h2 id="quote-title" class="display-2">${text(home.cta.title)}</h2>
      <p class="mt-5 max-w-xl text-lg leading-relaxed text-stone lg:text-[1.21875rem]">${text(home.cta.text)}</p>
    </div>
    <div class="lg:col-span-5 lg:border-l lg:border-seam lg:pl-16">
      <a class="btn btn-primary w-full sm:w-auto" href="${href('contact')}">${text(home.cta.button)}${icon.arrow}</a>
      <address class="mt-8 grid gap-1 not-italic">
        ${contactLinks(line)}
      </address>
    </div>
  </div>
</section>`
}
