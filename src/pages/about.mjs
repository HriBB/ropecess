// The About page: two of the crew on a roof beam to open, one large
// paragraph, the story as four passages beside a tall photo that stays in
// view, three photos of the work, the company's facts as a ledger, the two
// ways on, and the quote band.
import { about } from '../content/about.mjs'
import { home } from '../content/home.mjs'
import { service } from '../content/services.mjs'
import { site, ui } from '../content/site.mjs'
import { esc, pick } from '../lib/html.mjs'
import { quoteBand, shell } from './layout.mjs'
import { PHONE, heroPhoto, icon, pageHero, pageHeroPreload, photo, photoSet, t } from './parts.mjs'

/**
 * The opening photo: two technicians on a roof beam, a town behind them. They
 * are at its left edge, one above the other, further apart than the clear
 * band between the header's scrim and the fade the headline stands on. Phones
 * and tablets show both; the wide crop sets the upper one in that band and
 * lets the lower one go under the headline, so no face is half faded.
 * (about.css keeps the left edge in view where the screen crops the sides.)
 */
const HERO = heroPhoto(about.hero.photo, { phone: [0.2, 0.5], tablet: [0.5, 0.5], wide: [0.5, 0.4] })

const LOCALES = { en: 'en-GB', sl: 'sl-SI' }

function hero({ lang }) {
  const { eyebrow, title, titleLines } = about.hero
  return pageHero(lang, { photo: HERO, eyebrow, title, breaks: titleLines })
}

function standfirst({ lang }) {
  return `<section class="wrap pt-10 pb-16 lg:pt-14 lg:pb-24">
  <p class="max-w-[58rem] text-[clamp(1.375rem,2.3vw,2.125rem)]/[1.3] font-medium">${t(about.standfirst, lang)}</p>
</section>`
}

function story({ lang }) {
  const { label, photo: key, passages } = about.story
  const passage = (item) => `<div class="passage">
      <h2 class="display d-2">${t(item.title, lang)}</h2>
      <p class="mt-5 max-w-[36rem] text-lg/relaxed text-fog">${t(item.text, lang)}</p>
    </div>`
  // The photo in the two shapes about.css gives its place: upright beside the
  // passages on wide screens, a band across the screen on narrower ones.
  // A rock face is the costliest thing there is to store as a picture, and on
  // a phone this one is fetched along with the opening photo. So it is kept
  // light: the band is less than half the upright photo's size, PHONE asks
  // for a smaller file, no file is wider than its place needs on an ordinary
  // screen, and the quality is a step down, which rock hides well.
  const quality = 66
  return `<section class="story" aria-label="${t(label, lang)}">
  <div class="story-photo">${photoSet(key, lang, {
    ratio: '3/2',
    focus: [0.5, 0.58],
    widths: [480, 640, 750, 1000, 1500],
    sizes: `(min-width: 40rem) 100vw, ${PHONE}`,
    quality,
    sources: [
      { media: '(min-width: 64rem)', ratio: '2/3', focus: [0.45, 0.5], widths: [640, 800, 1000], sizes: '42vw', quality },
    ],
  })}</div>
  <div class="story-copy">
    <p class="eyebrow mb-8">${t(label, lang)}</p>
    ${passages.map(passage).join('\n    ')}
  </div>
</section>`
}

function photos({ lang }) {
  const { wide, tall } = about.photos
  return `<div class="trio" role="group" aria-label="${t(ui.photos, lang)}">
  <div class="trio-wide">${photo(wide, lang, { ratio: '3/2', widths: [480, 800, 1200, 1600], sizes: '(min-width: 48rem) 50vw, 100vw' })}</div>
  ${tall
    .map(
      (key) =>
        `<div class="trio-tall">${photo(key, lang, { ratio: '3/4', widths: [320, 480, 800], sizes: '(min-width: 48rem) 25vw, 50vw' })}</div>`,
    )
    .join('\n  ')}
</div>`
}

function facts({ lang }) {
  const { eyebrow, title, lead, labels, certification, widerEu, stages } = about.facts
  const { street, postalCode, city, country } = site.address
  const founded = new Intl.DateTimeFormat(LOCALES[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(site.founded))
  const markets = `${site.markets.map((market) => pick(market.name, lang)).join(', ')} ${pick(widerEu, lang)}`
  /** [label, value as HTML] */
  const rows = [
    [labels.legalName, esc(site.legalName)],
    [labels.founder, esc(site.founder)],
    [labels.founded, `<time datetime="${site.founded}">${esc(founded)}</time>`],
    [labels.address, `${esc(street)}, ${esc(postalCode)} ${esc(city)}, ${t(country, lang)}`],
    [ui.vatId, esc(site.vatId)],
    [ui.registrationNo, esc(site.registrationNo)],
    [labels.certification, t(certification, lang)],
    [labels.markets, esc(markets)],
    [labels.stages, t(stages, lang)],
  ]
  return `<section class="bg-raised py-20 lg:py-32" aria-labelledby="facts-title">
  <div class="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
    <div class="lg:col-span-5">
      <p class="eyebrow">${t(eyebrow, lang)}</p>
      <h2 id="facts-title" class="display d-1 mt-4">${t(title, lang)}</h2>
      <p class="lead mt-7 max-w-[26rem]">${t(lead, lang)}</p>
    </div>
    <dl class="ledger lg:col-span-6 lg:col-start-7">
      ${rows.map(([label, value]) => `<div><dt>${t(label, lang)}</dt><dd>${value}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>`
}

/** The ways on: the Services, and the one Service with a page of its own. Their words are the homepage's and the catalogue's. */
function next({ lang, href }) {
  const cleaning = service('professional-height-cleaning')
  const doors = [
    { href: href('services'), title: home.services.title, text: home.services.lead, more: ui.allServices },
    { href: href(cleaning.page), title: cleaning.title, text: cleaning.summary, more: home.heightCleaning.link },
  ]
  return `<section class="wrap py-20 lg:py-32" aria-labelledby="next-title">
  <h2 id="next-title" class="eyebrow">${t(about.next.title, lang)}</h2>
  <ul class="doors mt-8">
    ${doors
      .map(
        (door) => `<li class="door">
      <h3 class="display d-2"><a class="door-link" href="${door.href}">${t(door.title, lang)}</a></h3>
      <p class="mt-5 max-w-[32rem] text-fog">${t(door.text, lang)}</p>
      <p class="door-more" aria-hidden="true">${t(door.more, lang)}${icon.arrow()}</p>
    </li>`,
      )
      .join('\n    ')}
  </ul>
</section>`
}

export default {
  meta: about.meta,
  stylesheet: 'src/pages/about.css',
  card: {
    title: about.hero.title,
    breaks: about.hero.titleLines,
    photo: { key: about.story.photo, ratio: '2/3', focus: [0.45, 0.5] },
  },
  render(context) {
    return {
      body: shell(context, {
        main: [hero, standfirst, story, photos, facts, next, quoteBand].map((section) => section(context)).join('\n'),
      }),
      preload: pageHeroPreload(HERO),
    }
  },
}
