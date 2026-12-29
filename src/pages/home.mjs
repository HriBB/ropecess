// The homepage: a hero that is mostly photograph, the five Services as a
// mosaic of photo tiles, How We Work as a timeline, the Professional Height
// Cleaning spotlight, where the company works, and the quote band.
import { home } from '../content/home.mjs'
import { capabilities, services } from '../content/services.mjs'
import { site } from '../content/site.mjs'
import { esc, pick } from '../lib/html.mjs'
import { quoteBand, shell } from './layout.mjs'
import { PHONE, button, icon, lines, photo, photoPreload, photoSet, sentences, t } from './parts.mjs'

/** The hero photo: the same picture for <picture> and for its preload. */
const HERO = {
  key: 'arena-rigger',
  options: {
    // Phones: the photo fills the top of the screen. Much of it lies under the
    // header's scrim and the fade the headline starts on, so a file as sharp as
    // the screen would only cost time: PHONE asks for a little less.
    ratio: '5/4',
    focus: [0.42, 0.36],
    widths: [480, 640, 750],
    sizes: PHONE,
    quality: 66,
    sources: [
      // Wide screens: it fills the right half, top to bottom.
      { media: '(min-width: 64rem)', ratio: '3/4', widths: [640, 960, 1280, 1500], sizes: '50vw' },
      // Tablets: full width again, and at their sharpness.
      { media: '(min-width: 40rem)', ratio: '7/5', focus: [0.42, 0.36], widths: [960, 1280, 1500], sizes: '100vw' },
    ],
  },
}

function hero({ lang, href }) {
  return `<section class="hero" aria-labelledby="hero-title">
  <div class="hero-photo">${photoSet(HERO.key, lang, { ...HERO.options, eager: true })}</div>
  <div class="hero-copy wrap">
    <p class="eyebrow">${t(home.hero.eyebrow, lang)}</p>
    <h1 id="hero-title" class="display d-hero mt-5">${lines(home.hero.title, lang, home.hero.titleLines)}</h1>
    <p class="lead mt-7 max-w-[32rem]">${t(home.hero.lead, lang)}</p>
    <div class="mt-9 flex flex-wrap gap-3.5">
      ${button(href('contact'), pick(home.hero.primary, lang), 'signal')}
      ${button(href('services'), pick(home.hero.secondary, lang), 'ghost')}
    </div>
  </div>
</section>
<section class="border-t border-steel" aria-label="${t(home.factsLabel, lang)}">
  <dl class="wrap facts">${home.facts
    .map(
      (fact) =>
        `<div class="fact"><dt class="display d-fact">${t(fact.value, lang)}</dt><dd class="text-[0.9375rem]/snug text-fog">${t(fact.label, lang)}</dd></div>`,
    )
    .join('')}</dl>
</section>`
}

/**
 * One tile of the mosaic per Service, in the Service catalogue's order.
 *   photo   the tile's own photo: the mosaic wants one tall, one narrow and three wide
 *   focus   class that keeps the subject in view however the tile is cropped
 *   sizes   how wide the tile is drawn from 48rem; below that it spans the screen (PHONE)
 */
const TILES = {
  'industrial-rope-access': {
    place: 'tile-a',
    photo: 'steel-climb',
    ratio: '4/5',
    focus: 'object-[50%_30%]',
    sizes: '(min-width: 80rem) 41vw, (min-width: 48rem) 50vw',
  },
  'photovoltaic-module-installation': {
    place: 'tile-b',
    photo: 'pv-array',
    ratio: '3/2',
    focus: 'object-center',
    sizes: '(min-width: 80rem) 33vw, (min-width: 48rem) 50vw',
  },
  rigging: {
    place: 'tile-c',
    photo: 'arena-truss-rigger',
    ratio: '3/4',
    focus: 'object-[58%_30%]',
    sizes: '(min-width: 80rem) 25vw, (min-width: 48rem) 50vw',
  },
  'stage-building': {
    place: 'tile-d',
    photo: 'stage-arch-cranes',
    ratio: '3/2',
    focus: 'object-center',
    sizes: '(min-width: 80rem) 33vw, (min-width: 48rem) 50vw',
  },
  'professional-height-cleaning': {
    place: 'tile-e',
    photo: 'height-cleaning-banner',
    ratio: '3/2',
    focus: 'object-[75%_50%]',
    sizes: '(min-width: 80rem) 58vw, (min-width: 48rem) 50vw',
  },
}

function servicesMosaic({ lang, href }) {
  const tile = (service) => {
    const spec = TILES[service.id]
    return `<li class="tile ${spec.place}">
      ${photo(spec.photo, lang, { ratio: spec.ratio, sizes: `${spec.sizes}, ${PHONE}`, widths: [480, 640, 750, 1200], quality: 70, cls: spec.focus })}
      <div class="tile-body">
        <h3 class="display d-3"><a class="tile-link" href="${href('services', `#${service.id}`)}">${t(service.title, lang)}</a></h3>
        <p class="mt-3 max-w-[30rem] text-[0.9375rem]/normal text-chalk">${t(service.summary, lang)}</p>
      </div>
      <span class="tile-arrow">${icon.arrow()}</span>
    </li>`
  }
  return `<section class="py-20 lg:py-32" aria-labelledby="services-title">
  <div class="wrap">
    <div class="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
      <div class="lg:col-span-7">
        <p class="eyebrow">${t(home.services.eyebrow, lang)}</p>
        <h2 id="services-title" class="display d-1 mt-4">${t(home.services.title, lang)}</h2>
      </div>
      <p class="lead max-w-[30rem] lg:col-span-5 lg:justify-self-end lg:pb-2">${t(home.services.lead, lang)}</p>
    </div>
  </div>
  <ul class="mosaic mt-10 lg:mt-16">
    ${services.map(tile).join('\n    ')}
    <li class="tile-f">
      <h3 class="display d-3">${t(home.services.capabilitiesTitle, lang)}</h3>
      <ul class="mt-6 grid gap-x-8 sm:grid-cols-2">${capabilities
        .map(
          (capability) =>
            `<li><a class="cap-link" href="${href('services', `#${capability.id}`)}">${t(capability.title, lang)}${icon.arrow('icon icon-sm')}</a></li>`,
        )
        .join('')}</ul>
      <p class="mt-8">${button(href('services'), pick(home.services.link, lang), 'ghost', { arrow: true, cls: 'w-full text-left sm:w-auto' })}</p>
    </li>
  </ul>
</section>`
}

/** The photo of each step. The hero is the arena rigger, so Execution shows other work. */
const STEP_PHOTOS = {
  'work-plan': { key: 'work-plan-drawing' },
  'access-plan': { key: 'rope-descender-facade' },
  execution: { key: 'steel-rigger-low-angle', focus: [0.45, 0.3] },
}

function howWeWork({ lang }) {
  const step = (item, i) => {
    const { key, focus } = STEP_PHOTOS[item.id]
    return `<li class="step">
      <span class="step-no display" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <div class="min-w-0">
        <h3 class="display d-2">${t(item.title, lang)}</h3>
        <p class="mt-4 max-w-[34rem] text-lg/relaxed text-fog">${t(item.text, lang)}</p>
        <div class="mt-8">${photo(key, lang, { ratio: '16/10', ...(focus && { focus }), widths: [480, 640, 960, 1280], sizes: '(min-width: 64rem) 42vw, 84vw', cls: 'block h-auto w-full' })}</div>
      </div>
    </li>`
  }
  return `<section class="bg-raised py-20 lg:py-32" aria-labelledby="how-title">
  <div class="wrap grid gap-14 lg:grid-cols-12 lg:gap-8">
    <div class="lg:col-span-5">
      <div class="lg:sticky lg:top-24">
        <p class="eyebrow">${t(home.howWeWork.eyebrow, lang)}</p>
        <h2 id="how-title" class="display d-1 mt-4">${sentences(home.howWeWork.title, lang)}</h2>
        <p class="lead mt-7 max-w-[26rem]">${t(home.howWeWork.lead, lang)}</p>
      </div>
    </div>
    <ol class="timeline lg:col-span-7">
      ${home.howWeWork.steps.map(step).join('\n      ')}
    </ol>
  </div>
</section>`
}

function heightCleaning({ lang, href }) {
  const spot = home.heightCleaning
  return `<section class="spot" aria-labelledby="cleaning-title">
  <div class="spot-photo">${photo(spot.photos[0], lang, { ratio: '4/5', focus: [0.6, 0.45], widths: [480, 750, 1200], sizes: '(min-width: 64rem) 50vw, 100vw' })}</div>
  <div class="spot-copy">
    <p class="eyebrow">${t(spot.eyebrow, lang)}</p>
    <h2 id="cleaning-title" class="display d-1 mt-4">${t(spot.title, lang)}</h2>
    <p class="lead mt-7 max-w-[34rem]">${t(spot.text, lang)}</p>
    <ul class="mt-9 grid max-w-[40rem] gap-x-8 sm:grid-cols-2">${spot.items
      .map((item) => `<li class="check">${t(item, lang)}</li>`)
      .join('')}</ul>
    <p class="mt-10">${button(href('heightCleaning'), pick(spot.link, lang), 'signal', { arrow: true })}</p>
    <div class="mt-12 grid max-w-[40rem] grid-cols-2 gap-1.5">
      ${spot.photos
        .slice(1)
        .map((key) =>
          photo(key, lang, { ratio: '4/3', widths: [320, 480, 640], sizes: '(min-width: 64rem) 20rem, calc(50vw - 1.5rem)', cls: 'block h-auto w-full' }),
        )
        .join('\n      ')}
    </div>
  </div>
</section>`
}

function markets({ lang }) {
  // In the order the hero's facts name them, then the rest of the EU.
  const list = ['DE', 'NL', 'BE', 'SI']
    .map((code) => site.markets.find((market) => market.code === code))
    .map((market) => ({ code: market.code, name: pick(market.name, lang) }))
  list.push({ code: 'EU', name: pick(home.markets.widerEu, lang) })
  return `<section aria-labelledby="markets-title">
  <div class="band">
    ${photoSet('racking-sunrise', lang, {
      ratio: '4/3',
      focus: [0.62, 0.5],
      widths: [480, 750, 1080],
      sizes: '100vw',
      sources: [{ media: '(min-width: 64rem)', ratio: '16/9', widths: [1280, 1600, 2000], sizes: '100vw' }],
    })}
    <div class="band-copy wrap">
      <p class="eyebrow">${t(home.markets.eyebrow, lang)}</p>
      <h2 id="markets-title" class="display d-1 mt-4">${sentences(home.markets.title, lang)}</h2>
      <p class="lead mt-7 max-w-[36rem] text-chalk">${t(home.markets.text, lang)}</p>
    </div>
  </div>
  <ul class="wrap markets">${list
    .map(
      (market) =>
        `<li class="market"><span class="display d-fact" aria-hidden="true">${esc(market.code)}</span><span class="text-[0.9375rem]/snug text-fog first-letter:uppercase">${esc(market.name)}</span></li>`,
    )
    .join('')}</ul>
</section>`
}

export default {
  meta: home.meta,
  stylesheet: 'src/pages/home.css',
  card: {
    title: home.hero.title,
    breaks: home.hero.titleLines,
    // The Slovenian headline runs to five lines.
    size: { sl: 'og-title-long' },
    photo: { key: 'arena-rigger', ratio: '5/6' },
  },
  render(context) {
    return {
      body: shell(context, {
        main: [hero, servicesMosaic, howWeWork, heightCleaning, markets, quoteBand].map((section) => section(context)).join('\n'),
      }),
      preload: photoPreload(HERO.key, HERO.options),
    }
  },
}
