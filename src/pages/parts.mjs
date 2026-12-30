// Small pieces the pages share: photos by key, icons, the wordmark, headlines
// set in lines, and the opening photo of an inner page.
import { photo as catalogue } from '../content/photos.mjs'
import { attrs, esc, pick } from '../lib/html.mjs'
import { img, picture, preloadLinks } from '../lib/images.mjs'

/** Text of an L() pair, escaped for HTML. */
export const t = (value, lang) => esc(pick(value, lang))

/**
 * The `sizes` of a photo that spans a phone's screen under a scrim or a
 * headline. Less than the truth on purpose: a phone of 1.75 dots per pixel
 * then takes a 640 px file and a phone of 3 a 750 px one, which no eye tells
 * from a sharper file there, and the first screen arrives a good deal sooner.
 * Give such a photo the widths 480, 640 and 750.
 */
export const PHONE = '(min-resolution: 2.5dppx) 62vw, 88vw'

/** A photo by key, with the catalogue's alt text and focus point unless the options say otherwise. */
export function photo(key, lang, options = {}) {
  const entry = catalogue(key)
  return img(key, { alt: pick(entry.alt, lang), focus: entry.focus, ...options })
}

/** As photo(), for a picture that changes shape with the screen. See picture() in lib/images.mjs. */
export function photoSet(key, lang, { sources = [], ...options }) {
  const entry = catalogue(key)
  const focused = (source) => ({ focus: entry.focus, ...source })
  return picture(key, { alt: pick(entry.alt, lang), ...focused(options), sources: sources.map(focused) })
}

/** The preload tags for a photoSet() drawn with the same options. */
export function photoPreload(key, { sources = [], ...options }) {
  const entry = catalogue(key)
  const focused = (source) => ({ focus: entry.focus, ...source })
  return preloadLinks(key, { ...focused(options), sources: sources.map(focused) })
}

const svg = (body, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">${body}</svg>`

export const icon = {
  arrow: (cls) => svg('<path d="M4 12h15M13 6l6 6-6 6"/>', cls),
  down: (cls) => svg('<path d="M12 4v15M6 13l6 6 6-6"/>', cls),
  menu: (cls) => svg('<path d="M3 8h18M3 16h18"/>', cls),
  close: (cls) => svg('<path d="M5 5l14 14M19 5L5 19"/>', cls),
}

/**
 * "ROPECESS" in Archivo at its widest and heaviest, outlined once so the name
 * never waits for a font. The outline sits in the page once (wordmarkSymbol)
 * and each wordmark() draws it.
 */
const WORDMARK_BOX = '80 0 6565 711'
const WORDMARK_PATH =
  'M80 699L80 12L562 12Q638 12 688 42Q738 71 763 121Q788 171 788 231Q788 297 757 350Q726 402 668 432L807 699L593 699L479 464L271 464L271 699L80 699ZM271 322L512 322Q549 322 571 299Q593 276 593 237Q593 211 583 193Q573 175 555 165Q537 155 512 155L271 155L271 322ZM1320 711Q1195 711 1105 671Q1014 630 965 550Q917 471 917 356Q917 240 965 160Q1014 81 1105 41Q1195 0 1320 0Q1446 0 1537 41Q1627 81 1676 160Q1724 240 1724 356Q1724 471 1676 550Q1627 630 1537 671Q1446 711 1320 711ZM1320 566Q1369 566 1407 553Q1446 540 1473 515Q1500 490 1514 454Q1528 418 1528 373L1528 338Q1528 293 1514 257Q1500 221 1473 196Q1446 171 1407 158Q1369 145 1320 145Q1272 145 1234 158Q1195 171 1168 196Q1141 221 1127 257Q1113 293 1113 338L1113 373Q1113 418 1127 454Q1141 490 1168 515Q1195 540 1234 553Q1272 566 1320 566ZM1884 699L1884 12L2335 12Q2403 12 2454 41Q2504 70 2531 122Q2559 173 2559 242Q2559 311 2531 364Q2503 416 2452 445Q2401 474 2332 474L2075 474L2075 699L1884 699ZM2075 329L2283 329Q2326 329 2349 307Q2372 284 2372 243Q2372 215 2362 196Q2352 177 2332 167Q2313 157 2283 157L2075 157L2075 329ZM2690 699L2690 12L3330 12L3330 157L2882 157L2882 280L3273 280L3273 421L2882 421L2882 554L3337 554L3337 699L2690 699ZM3855 711Q3728 711 3642 672Q3555 632 3512 553Q3468 474 3468 356Q3468 181 3567 90Q3667 0 3856 0Q3961 0 4041 33Q4122 67 4167 130Q4213 194 4213 284L4026 284Q4026 241 4005 210Q3984 179 3945 162Q3907 145 3854 145Q3790 145 3748 169Q3706 192 3685 235Q3664 279 3664 338L3664 373Q3664 432 3685 475Q3706 519 3748 542Q3790 566 3852 566Q3909 566 3949 550Q3989 534 4011 504Q4032 473 4032 430L4213 430Q4213 519 4169 582Q4125 645 4045 678Q3965 711 3855 711ZM4371 699L4371 12L5011 12L5011 157L4563 157L4563 280L4954 280L4954 421L4563 421L4563 554L5018 554L5018 699L4371 699ZM5503 711Q5429 711 5364 701Q5299 690 5251 664Q5202 639 5174 595Q5146 551 5146 486Q5146 483 5146 479Q5146 475 5147 472L5333 472Q5332 475 5332 480Q5332 484 5332 488Q5332 519 5351 538Q5371 556 5407 564Q5443 572 5491 572Q5513 572 5535 570Q5557 568 5576 564Q5594 560 5609 553Q5624 546 5632 535Q5640 524 5640 510Q5640 487 5620 473Q5600 460 5566 451Q5531 442 5489 435Q5446 427 5400 418Q5355 409 5312 394Q5269 379 5235 356Q5201 332 5181 296Q5161 260 5161 208Q5161 154 5186 114Q5211 75 5256 49Q5301 24 5362 12Q5422 0 5491 0Q5561 0 5620 12Q5679 25 5722 50Q5766 75 5790 114Q5814 153 5814 206L5814 219L5630 219L5630 211Q5630 189 5615 172Q5600 155 5570 145Q5541 135 5498 135Q5451 135 5419 142Q5387 150 5372 163Q5356 176 5356 192Q5356 213 5376 226Q5397 239 5431 248Q5465 256 5508 263Q5550 270 5596 279Q5642 289 5684 303Q5727 317 5761 340Q5795 363 5816 398Q5836 432 5836 482Q5836 564 5793 615Q5750 665 5674 688Q5599 711 5503 711ZM6312 711Q6238 711 6173 701Q6108 690 6060 664Q6011 639 5983 595Q5955 551 5955 486Q5955 483 5955 479Q5955 475 5956 472L6142 472Q6141 475 6141 480Q6141 484 6141 488Q6141 519 6160 538Q6180 556 6216 564Q6252 572 6300 572Q6322 572 6344 570Q6366 568 6385 564Q6403 560 6418 553Q6433 546 6441 535Q6449 524 6449 510Q6449 487 6429 473Q6409 460 6375 451Q6340 442 6298 435Q6255 427 6209 418Q6164 409 6121 394Q6078 379 6044 356Q6010 332 5990 296Q5970 260 5970 208Q5970 154 5995 114Q6020 75 6065 49Q6110 24 6171 12Q6231 0 6300 0Q6370 0 6429 12Q6488 25 6531 50Q6575 75 6599 114Q6623 153 6623 206L6623 219L6439 219L6439 211Q6439 189 6424 172Q6409 155 6379 145Q6350 135 6307 135Q6260 135 6228 142Q6196 150 6181 163Q6165 176 6165 192Q6165 213 6185 226Q6206 239 6240 248Q6274 256 6317 263Q6359 270 6405 279Q6451 289 6493 303Q6536 317 6570 340Q6604 363 6625 398Q6645 432 6645 482Q6645 564 6602 615Q6559 665 6483 688Q6408 711 6312 711Z'

export const wordmarkSymbol = `<svg class="absolute" width="0" height="0" aria-hidden="true"><symbol id="wordmark" viewBox="${WORDMARK_BOX}"><path d="${WORDMARK_PATH}"/></symbol></svg>`

export const wordmark = (cls) =>
  `<svg class="${cls}" viewBox="${WORDMARK_BOX}" fill="currentColor" aria-hidden="true"><use href="#wordmark"/></svg>`

/** The brand mark: the orange bar and the wordmark. */
export const mark = (cls = 'h-[1.0625rem]') =>
  `<span class="flex items-center gap-3"><span class="h-7 w-[5px] flex-none bg-signal"></span>${wordmark(`${cls} w-auto`)}</span>`

/**
 * A headline set in the given lines when they join back into its text;
 * otherwise as one run, which the browser breaks.
 *   breaks   { en: ['First line', 'second line'], sl: […] }
 */
export function lines(title, lang, breaks) {
  const set = setLines(title, lang, breaks)
  if (!set) return esc(pick(title, lang))
  return set.map((line) => `<span class="block">${esc(line)}</span>`).join(' ')
}

/** The lines a headline is set in, or nothing when no breaks are given or they do not join back into its text. */
function setLines(title, lang, breaks) {
  const set = breaks?.[lang]
  return set && set.join(' ') === pick(title, lang) ? set : undefined
}

/** A headline of two or more sentences, a sentence to a line. */
export function sentences(title, lang) {
  const parts = pick(title, lang).match(/[^.?!]+[.?!]+/g)
  if (!parts || parts.length < 2) return t(title, lang)
  return parts.map((part) => `<span class="block">${esc(part.trim())}</span>`).join(' ')
}

/** A link drawn as a button. `kind` is 'signal', 'ghost' or 'dark'. */
export const button = (href, label, kind = 'signal', { arrow = false, cls = '' } = {}) =>
  `<a${attrs({ href, class: `btn btn-${kind} ${cls}`.trim() })}>${esc(label)}${arrow ? icon.arrow() : ''}</a>`

/**
 * The photo an inner page opens with, in its three crops: upright (5/6) on
 * phones, 5/4 on tablets, 21/9 on wide screens. These are the shapes the
 * photo's box has there (see .phero-photo in base.css), so little of a crop
 * is cut away again. Give each crop the point it must keep in view where the
 * catalogue's own focus point does not suit it: the foot of the photo lies
 * under the fade the headline starts on.
 * Hand the result to pageHero() and to pageHeroPreload().
 */
export function heroPhoto(key, { phone, tablet, wide } = {}) {
  const at = (focus) => (focus ? { focus } : {})
  return {
    key,
    options: {
      ratio: '5/6',
      ...at(phone),
      widths: [480, 640, 750],
      sizes: PHONE,
      sources: [
        { media: '(min-width: 64rem)', ratio: '21/9', ...at(wide), widths: [1280, 1600, 2000], sizes: '100vw' },
        { media: '(min-width: 40rem)', ratio: '5/4', ...at(tablet ?? phone), widths: [800, 1200, 1600], sizes: '100vw' },
      ],
    },
  }
}

/**
 * The opening of an inner page: its photo as wide as the screen and most of
 * its height, with the eyebrow and the headline starting on the photo's foot.
 * On wide screens the headline is sized so that it ends on the first screen,
 * which takes the number of its lines: one where no breaks are given.
 *   photo     from heroPhoto()
 *   eyebrow   L() pair
 *   title     L() pair
 *   breaks    where the headline breaks, per language: see lines()
 *   size      the headline's size class on phones and tablets (default
 *             'd-hero-short': its longest line may be 8em wide)
 *   after     HTML that follows the headline, e.g. a button
 */
export function pageHero(lang, { photo: shot, eyebrow, title, breaks, size = 'd-hero-short', after = '' }) {
  const count = setLines(title, lang, breaks)?.length ?? 1
  return `<section class="phero" aria-labelledby="page-title">
  <div class="phero-photo">${photoSet(shot.key, lang, { ...shot.options, eager: true })}</div>
  <div class="phero-copy wrap">
    <p class="eyebrow">${t(eyebrow, lang)}</p>
    <h1 id="page-title" class="display ${size} lines-${count} mt-4">${lines(title, lang, breaks)}</h1>${after}
  </div>
</section>`
}

/** The preload tags of a page that opens with pageHero(): return them as the page's `preload`. */
export const pageHeroPreload = (shot) => photoPreload(shot.key, shot.options)
