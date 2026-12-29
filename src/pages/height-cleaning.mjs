// The Professional Height Cleaning page: the opening photo, what the Service
// is in a sentence, its four kinds of work (three as text beside a pair of
// upright photos, hydro-blasting as a band of three), the two ways of
// reaching the work, three reasons, and the quote band.
import { heightCleaning } from '../content/height-cleaning.mjs'
import { ui } from '../content/site.mjs'
import { pick } from '../lib/html.mjs'
import { quoteBand, shell } from './layout.mjs'
import { button, heroPhoto, icon, pageHero, pageHeroPreload, photo, sentences, t } from './parts.mjs'

/**
 * The opening photo: a technician at a glass facade, the city below. He
 * hangs at the right edge, so every crop is taken from that side, and high
 * enough for him to clear the fade the headline stands on.
 */
const HERO = heroPhoto(heightCleaning.hero.photo, { phone: [0.8, 0.5], tablet: [0.6, 0.36], wide: [0.5, 0.36] })

/** Where a photo's crop differs from the catalogue's focus point: [x, y]. */
const FOCUS = {
  'height-cleaning-02': [0.45, 0.52],
  'height-cleaning-06': [0.5, 0.45],
  'height-cleaning-05': [0.5, 0.5],
}

const focusOf = (key) => (FOCUS[key] ? { focus: FOCUS[key] } : {})

const no = (i) => String(i + 1).padStart(2, '0')

function hero({ lang }) {
  const { eyebrow, title, titleLines } = heightCleaning.hero
  return pageHero(lang, { photo: HERO, eyebrow, title, breaks: titleLines })
}

/** What the Service is, and the two ways on: to the Inquiry form and to the other Services. */
function intro({ lang, href }) {
  const { title, text } = heightCleaning.intro
  return `<section class="wrap pt-14 pb-20 lg:pt-16 lg:pb-32" aria-labelledby="intro-title">
  <div class="grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-8">
    <h2 id="intro-title" class="display claim lg:col-span-7">${t(title, lang)}</h2>
    <div class="lg:col-span-5 lg:pb-2">
      <p class="lead max-w-[34rem]">${t(text, lang)}</p>
      <div class="mt-8 flex flex-wrap gap-3.5">
        ${button(href('contact'), pick(ui.requestQuote, lang), 'signal')}
        ${button(href('services'), pick(ui.allServices, lang), 'ghost')}
      </div>
    </div>
  </div>
</section>`
}

/** A line of a kind of work: plain, or a label with a word of explanation. */
const line = (item, lang) =>
  item.label
    ? `<li class="check"><span><span class="font-semibold">${t(item.label, lang)}:</span> <span class="font-normal text-fog">${t(item.text, lang)}</span></span></li>`
    : `<li class="check">${t(item, lang)}</li>`

/** A kind of work as text beside two upright photos, the second hung lower. Every other one is mirrored. */
function workRow(item, i, lang) {
  const shot = (key) =>
    `<div>${photo(key, lang, { ratio: '3/4', ...focusOf(key), widths: [240, 360, 480, 720], sizes: '(min-width: 64rem) 23vw, 46vw' })}</div>`
  return `<article id="${item.id}" class="work${i % 2 ? ' work-flip' : ''}" aria-labelledby="${item.id}-title">
      <div class="work-copy">
        <span class="work-no display" aria-hidden="true">${no(i)}</span>
        <h3 id="${item.id}-title" class="display d-2 mt-6">${t(item.title, lang)}</h3>
        <p class="mt-5 max-w-[34rem] text-lg/relaxed text-fog">${t(item.text, lang)}</p>
        <ul class="mt-6 max-w-[34rem]">${item.items.map((entry) => line(entry, lang)).join('')}</ul>
      </div>
      <div class="work-photos">
        ${item.photos.map(shot).join('\n        ')}
      </div>
    </article>`
}

/**
 * Hydro-blasting, the industrial end of the Service, as a band of its own:
 * the text, then three photos in a row of one height. `sizes` follow the
 * shares of the row in .trio (6 : 4 : 3 on wide screens; one over two on phones).
 */
const TRIO = [
  { ratio: '3/2', sizes: '(min-width: 64rem) 43vw, 100vw', widths: [480, 750, 1080, 1400] },
  { ratio: '1/1', sizes: '(min-width: 64rem) 29vw, 57vw', widths: [320, 480, 800] },
  { ratio: '3/4', sizes: '(min-width: 64rem) 22vw, 43vw', widths: [240, 360, 480, 720] },
]

function hydro(item, i, lang) {
  return `<article id="${item.id}" class="hydro" aria-labelledby="${item.id}-title">
    <div class="wrap grid gap-8 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-7">
        <span class="work-no display" aria-hidden="true">${no(i)}</span>
        <h3 id="${item.id}-title" class="display d-1 mt-6">${t(item.title, lang)}</h3>
      </div>
      <div class="lg:col-span-5 lg:pb-2">
        <p class="lead max-w-[34rem] text-chalk">${t(item.text, lang)}</p>
        <p class="mt-4 max-w-[34rem] text-fog">${t(item.more, lang)}</p>
      </div>
    </div>
    <div class="trio mt-10 lg:mt-16" role="group" aria-label="${t(ui.photos, lang)}: ${t(item.title, lang)}">
      ${item.photos.map((key, n) => `<div>${photo(key, lang, { ...TRIO[n], ...focusOf(key) })}</div>`).join('\n      ')}
    </div>
  </article>`
}

function work({ lang }) {
  const { eyebrow, title, indexLabel, items } = heightCleaning.work
  const rows = items.slice(0, -1)
  const last = items.at(-1)
  return `<section aria-labelledby="work-title">
  <div class="wrap">
    <div class="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
      <div class="lg:col-span-6">
        <p class="eyebrow">${t(eyebrow, lang)}</p>
        <h2 id="work-title" class="display d-1 mt-4">${t(title, lang)}</h2>
      </div>
      <nav aria-label="${t(indexLabel, lang)}" class="lg:col-span-5 lg:col-start-8">
        <ol>${items
          .map(
            (item, i) =>
              `<li><a class="cap-link" href="#${item.id}"><span class="flex gap-3.5"><span class="font-semibold text-signal" aria-hidden="true">${no(i)}</span><span>${t(item.title, lang)}</span></span>${icon.down('icon icon-sm')}</a></li>`,
          )
          .join('')}</ol>
      </nav>
    </div>
    <div class="mt-14 lg:mt-24">
    ${rows.map((item, i) => workRow(item, i, lang)).join('\n    ')}
    </div>
  </div>
  ${hydro(last, items.length - 1, lang)}
</section>`
}

/** Rope access and lift platforms, side by side: a photo of each at work, then what it is for. */
function howWeWork({ lang }) {
  const { eyebrow, title, text, methods } = heightCleaning.howWeWork
  const method = (item) => `<li class="method">
        <div class="method-photo">${photo(item.photo, lang, { ratio: '16/15', ...focusOf(item.photo), widths: [480, 750, 1080], sizes: '(min-width: 48rem) 46vw, 90vw' })}</div>
        <div class="method-copy">
          <p class="eyebrow">${t(item.label, lang)}</p>
          <h3 class="display d-2 mt-3">${t(item.title, lang)}</h3>
          <p class="mt-5 max-w-[36rem] text-lg/relaxed text-fog">${t(item.text, lang)}</p>
        </div>
      </li>`
  return `<section class="py-20 lg:py-32" aria-labelledby="how-title">
  <div class="wrap">
    <div class="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
      <div class="lg:col-span-7">
        <p class="eyebrow">${t(eyebrow, lang)}</p>
        <h2 id="how-title" class="display d-1 mt-4">${t(title, lang)}</h2>
      </div>
      <p class="lead max-w-[32rem] lg:col-span-5 lg:justify-self-end lg:pb-2">${t(text, lang)}</p>
    </div>
    <ul class="methods mt-10 lg:mt-16">
      ${methods.map(method).join('\n      ')}
    </ul>
  </div>
</section>`
}

function whyChoose({ lang }) {
  const { eyebrow, title, items } = heightCleaning.whyChoose
  return `<section class="border-t border-steel py-20 lg:py-32" aria-labelledby="why-title">
  <div class="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
    <div class="lg:col-span-6">
      <p class="eyebrow">${t(eyebrow, lang)}</p>
      <h2 id="why-title" class="display d-poster mt-4">${sentences(title, lang)}</h2>
    </div>
    <ul class="reasons lg:col-span-5 lg:col-start-8">${items
      .map(
        (item) => `
      <li class="reason">
        <h3 class="display d-3">${t(item.title, lang)}</h3>
        <p class="mt-4 max-w-[30rem] text-fog">${t(item.text, lang)}</p>
      </li>`,
      )
      .join('')}
    </ul>
  </div>
</section>`
}

export default {
  meta: heightCleaning.meta,
  stylesheet: 'src/pages/height-cleaning.css',
  card: {
    title: heightCleaning.hero.title,
    breaks: heightCleaning.hero.cardLines,
    size: 'og-title-short',
    photo: { key: heightCleaning.hero.photo, ratio: '5/6', focus: [0.8, 0.5] },
  },
  render(context) {
    return {
      body: shell(context, {
        main: [hero, intro, work, howWeWork, whyChoose, quoteBand].map((section) => section(context)).join('\n'),
      }),
      preload: pageHeroPreload(HERO),
    }
  },
}
