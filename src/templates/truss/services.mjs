// The Services page: five chapters, each opened by a photo as wide as the
// screen, with the Service's Specialist Capabilities beneath it.
import { capabilities, capabilitiesOf, services, servicesPage } from '../../content/services.mjs'
import { pick } from '../../lib/html.mjs'
import { quoteBand, shell } from './layout.mjs'
import { PHONE, button, icon, lines, photo, photoPreload, photoSet, t } from './parts.mjs'
import { text } from './text.mjs'

/** The page's opening photo: the crew on a steel frame. */
const HERO = {
  key: 'steel-frame-crew',
  options: {
    // Phones. As on the homepage, the headline's fade lies over it: see PHONE.
    ratio: '1/1',
    focus: [0.4, 0.45],
    widths: [480, 640, 750],
    sizes: PHONE,
    // Wider screens crop lower, so the crew stands above the fade the headline sits on.
    sources: [
      { media: '(min-width: 64rem)', ratio: '21/9', focus: [0.5, 0.62], widths: [1280, 1600, 2000], sizes: '100vw' },
      { media: '(min-width: 40rem)', ratio: '16/9', focus: [0.5, 0.58], widths: [800, 1200, 1600], sizes: '100vw' },
    ],
  },
}

/**
 * How each chapter is illustrated.
 *   opener   the photo as wide as the screen; `focus` for the wide crop, `tall` for the phone's
 *   strip    more photos in a row of equal height: [key, place, focus], where the place is
 *            'l' for landscape or 'p' for portrait and the focus is only given to move the crop
 */
const CHAPTERS = {
  'industrial-rope-access': {
    opener: { key: 'racking-technician', focus: [0.3, 0.6], tall: [0.27, 0.6] },
    strip: [
      ['steel-climb', 'p'],
      ['lattice-tower-climb', 'p'],
      ['racking-hi-vis', 'p'],
    ],
  },
  'photovoltaic-module-installation': {
    opener: { key: 'pv-array', focus: [0.5, 0.45], tall: [0.45, 0.5] },
    strip: [
      ['pv-roof-road', 'l', [0.5, 0.62]],
      ['pv-flat-roof', 'p', [0.72, 0.5]],
    ],
  },
  rigging: {
    opener: { key: 'arena-floor', focus: [0.5, 0.3], tall: [0.5, 0.4] },
    strip: [
      ['arena-rigger', 'p'],
      ['hoist-control', 'p'],
      ['arena-grid', 'p'],
    ],
  },
  'stage-building': {
    opener: { key: 'stage-technician', focus: [0.42, 0.72], tall: [0.36, 0.72] },
    strip: [
      ['stage-arch-cranes', 'p'],
      ['stage-roof-truss', 'l'],
      ['stage-arch', 'p', [0.5, 0.6]],
    ],
  },
  'professional-height-cleaning': {
    opener: { key: 'height-cleaning-04', focus: [0.6, 0.55], tall: [0.85, 0.6] },
    strip: [
      ['height-cleaning-banner', 'l'],
      ['height-cleaning-12', 'p'],
    ],
  },
}

/**
 * The two places of a strip. On phones every photo is 19rem tall, so a place
 * has a fixed width; on wide screens the row is as wide as the page and each
 * place takes a share of it in proportion to its `grow` (see .strip in styles.css).
 */
const STRIP = {
  l: { ratio: '3/2', cls: 'strip-l', grow: 1.5, narrow: '28.5rem' },
  p: { ratio: '3/4', cls: 'strip-p', grow: 0.75, narrow: '14.25rem' },
}

function hero({ lang }) {
  const page = servicesPage.hero
  return `<section class="shero" aria-labelledby="page-title">
  <div class="shero-photo">${photoSet(HERO.key, lang, { ...HERO.options, eager: true })}</div>
  <div class="shero-copy wrap">
    <p class="eyebrow">${t(page.eyebrow, lang)}</p>
    <h1 id="page-title" class="display d-hero-short mt-4">${lines(page.title, lang, text.servicesTitleLines)}</h1>
  </div>
</section>`
}

/** Under the hero: the lead, the five Services as a running order, and the Specialist Capabilities by name. */
function index({ lang }) {
  return `<section class="wrap pt-10 pb-20 lg:pt-14 lg:pb-28">
  <p class="lead max-w-[44rem]">${t(servicesPage.hero.lead, lang)}</p>
  <nav aria-label="${t(text.serviceIndex, lang)}" class="mt-12 lg:mt-16">
    <ul class="order">${services
      .map(
        (service) =>
          `<li><a class="order-link" href="#${service.id}"><span class="display d-3">${t(service.title, lang)}</span>${icon.down()}</a></li>`,
      )
      .join('')}</ul>
  </nav>
  <div class="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
    <div class="lg:col-span-4">
      <h2 class="eyebrow">${t(servicesPage.capabilities.title, lang)}</h2>
      <p class="mt-3 max-w-[24rem] text-fog">${t(servicesPage.capabilities.lead, lang)}</p>
    </div>
    <ul class="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">${capabilities
      .map(
        (capability) =>
          `<li><a class="cap-link" href="#${capability.id}">${t(capability.title, lang)}${icon.down('icon icon-sm')}</a></li>`,
      )
      .join('')}</ul>
  </div>
</section>`
}

function chapter(service, { lang, href }) {
  const { opener, strip } = CHAPTERS[service.id]
  const own = service.page
    ? `<p class="mt-8">${button(href(service.page), pick(servicesPage.ownPage, lang), 'signal', { arrow: true, cls: 'w-full text-left sm:w-auto' })}</p>`
    : ''
  const caps = capabilitiesOf(service.id)
  const capability = (item) => `<li id="${item.id}" class="cap">
          <div class="cap-photo">${photoSet(item.photo, lang, {
            // Phones: a narrow upright picture beside the text. Wider screens: a landscape one.
            ratio: '3/4',
            widths: [240, 360],
            sizes: '7rem',
            sources: [{ media: '(min-width: 40rem)', ratio: '4/3', widths: [320, 480, 800], sizes: '(min-width: 64rem) 22vw, 40vw' }],
          })}</div>
          <div class="cap-copy">
            <p class="text-[0.8125rem] font-medium tracking-[0.04em] text-muted">${t(servicesPage.capabilities.partOf, lang)} ${t(service.title, lang)}</p>
            <h4 class="display d-4 mt-2">${t(item.title, lang)}</h4>
            <p class="mt-3 text-fog">${t(item.text, lang)}</p>
          </div>
        </li>`
  return `<article id="${service.id}" class="chapter" aria-labelledby="${service.id}-title">
  <div class="chapter-open">${photoSet(opener.key, lang, {
    ratio: '4/3',
    focus: opener.tall,
    widths: [480, 640, 750, 1080],
    sizes: PHONE,
    sources: [{ media: '(min-width: 48rem)', ratio: '21/9', focus: opener.focus, widths: [960, 1280, 1600, 2000], sizes: '100vw' }],
  })}</div>
  <div class="wrap">
    <h2 id="${service.id}-title" class="display d-poster chapter-title">${t(service.title, lang)}</h2>
    <div class="mt-10 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
      <div class="space-y-6 text-xl/relaxed text-fog lg:col-span-7 lg:text-[1.375rem]/relaxed">
        ${service.description.map((paragraph) => `<p>${t(paragraph, lang)}</p>`).join('\n        ')}
      </div>
      <div class="lg:col-span-4 lg:col-start-9">
        <h3 class="eyebrow">${t(servicesPage.scopeLabel, lang)}</h3>
        <ul class="mt-4">${service.scope.map((item) => `<li class="check">${t(item, lang)}</li>`).join('')}</ul>
        ${own}
      </div>
    </div>
  </div>
  <div class="strip" role="group" aria-label="${t(text.photos, lang)}: ${t(service.title, lang)}" tabindex="0">
    ${strip
      .map(([key, shape, focus]) => {
        const place = STRIP[shape]
        // The row is 92% of a wide screen; this place's share of it.
        const share = Math.round((92 * place.grow) / strip.reduce((sum, [, s]) => sum + STRIP[s].grow, 0))
        const sizes = `(min-width: 64rem) ${share}vw, ${place.narrow}`
        return `<div class="${place.cls}">${photo(key, lang, { ratio: place.ratio, ...(focus && { focus }), widths: [480, 800, 1200], sizes })}</div>`
      })
      .join('\n    ')}
  </div>
  ${
    caps.length
      ? `<div class="wrap mt-16 lg:mt-24">
    <h3 class="display d-2">${t(servicesPage.capabilities.title, lang)}</h3>
    <ul class="caps mt-8">
        ${caps.map(capability).join('\n        ')}
    </ul>
  </div>`
      : ''
  }
</article>`
}

export function servicesPageBody(context) {
  return {
    body: shell(context, {
      main: [hero(context), index(context), ...services.map((service) => chapter(service, context)), quoteBand(context)].join('\n'),
    }),
    preload: photoPreload(HERO.key, HERO.options),
  }
}
