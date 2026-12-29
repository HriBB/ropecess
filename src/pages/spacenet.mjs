// The Space Net page: a product line with a page of its own (see CONTEXT.md).
// The opening photo, what a Space Net is, how the team sets it up, the nets
// under UV light, what it is for, and the Space Net Inquiry form. No quote
// band: that sells work at height, and here the form is the call to action.
import { site, ui } from '../content/site.mjs'
import { spacenet } from '../content/spacenet.mjs'
import { esc } from '../lib/html.mjs'
import { inquiryForm } from './form.mjs'
import { shell } from './layout.mjs'
import { heroPhoto, icon, pageHero, pageHeroPreload, photo, photoSet, sentences, t } from './parts.mjs'

/**
 * Four people talking on a net among the trees. The wide crop sits a little
 * low in the photo, so their faces stand between the header's scrim and the
 * fade the headline starts on.
 */
const crops = heroPhoto(spacenet.hero.photo, { phone: [0.56, 0.5], wide: [0.5, 0.54] })
// A forest is all fine detail, which makes a heavy file. The phone's picture
// lies under two scrims, so it can give some of that detail up and arrive sooner.
const HERO = { ...crops, options: { ...crops.options, quality: 54 } }

/**
 * The photos of the first two sections, set inside the page's margins: four
 * fifths of a phone's screen, two fifths of a wide one. They are the first
 * files fetched after the opening photo, so they are cut to what a screen can
 * show: a phone of 1.75 dots per pixel takes the 580 px file, and one of 3
 * the 750 px file, not the 1080 px one its arithmetic would ask for.
 */
const INSET = { widths: [480, 580, 750, 1080], sizes: '(min-width: 64rem) 40vw, (min-resolution: 2.5dppx) 56vw, 80vw' }

function hero({ lang }) {
  const { eyebrow, title, button } = spacenet.hero
  return pageHero(lang, {
    photo: HERO,
    eyebrow,
    title,
    size: 'd-name',
    after: `
    <p class="mt-8"><a class="btn btn-signal sn-jump" href="#${spacenet.rent.id}">${t(button, lang)}${icon.down()}</a></p>`,
  })
}

/** Paragraphs of a section's text, set as the lead. */
const paragraphs = (list, lang) =>
  list.map((paragraph, i) => `<p class="${i ? 'lead mt-4' : 'lead'}">${t(paragraph, lang)}</p>`).join('\n        ')

/** What a Space Net is, beside the weave from close up and the people weaving it. */
function what({ lang }) {
  const { eyebrow, title, text, photos } = spacenet.what
  return `<section class="wrap py-20 lg:py-32" aria-labelledby="what-title">
  <div class="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
    <div class="lg:col-span-6">
      <p class="eyebrow">${t(eyebrow, lang)}</p>
      <h2 id="what-title" class="display d-1 mt-4">${sentences(title, lang)}</h2>
      <div class="mt-8 max-w-[34rem]">
        ${paragraphs(text, lang)}
      </div>
    </div>
    <div class="sn-duo lg:col-span-6">
      ${photo(photos[0], lang, { ratio: '4/3', ...INSET })}
      <div class="sn-duo-b">${photo(photos[1], lang, { ratio: '4/3', widths: [320, 640], sizes: '(min-width: 64rem) 21vw, 42vw' })}</div>
    </div>
  </div>
</section>`
}

/** How the team sets the nets up: three lines of the old copy, set large. */
function ways({ lang }) {
  const { eyebrow, title, text, items, photos } = spacenet.ways
  return `<section class="bg-raised py-20 lg:py-32" aria-labelledby="ways-title">
  <div class="wrap grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
    <div class="lg:col-span-5">
      <p class="eyebrow">${t(eyebrow, lang)}</p>
      <h2 id="ways-title" class="display d-1 mt-4">${t(title, lang)}</h2>
      <p class="lead mt-7 max-w-[34rem]">${t(text, lang)}</p>
      <ul class="sn-ways mt-10">${items
        .map(
          (item) =>
            `<li class="sn-way"><span class="eyebrow">${t(item.when, lang)}</span> <span class="display d-3">${t(item.what, lang)}</span></li>`,
        )
        .join('')}</ul>
    </div>
    <div class="sn-pair lg:col-span-6 lg:col-start-7">
      <div>${photo(photos[0], lang, { ratio: '16/9', ...INSET })}</div>
      <div>${photo(photos[1], lang, { ratio: '16/9', focus: [0.5, 0.58], ...INSET })}</div>
    </div>
  </div>
</section>`
}

/** The nets under UV light: a band as wide as the screen with the text on its dark side, then two more. */
function night({ lang }) {
  const { eyebrow, title, text, photo: band, photos } = spacenet.night
  return `<section aria-labelledby="night-title">
  <div class="sn-night">
    ${photoSet(band, lang, {
      ratio: '4/3',
      focus: [0.42, 0.45],
      widths: [480, 750, 1080],
      sizes: '100vw',
      // Wide screens: a low band; the net keeps to its left, the text stands on the dark right.
      sources: [{ media: '(min-width: 64rem)', ratio: '21/9', focus: [0.4, 0.42], widths: [1280, 1600, 2000], sizes: '100vw' }],
    })}
    <div class="sn-night-copy wrap">
      <div class="sn-night-text">
        <p class="eyebrow">${t(eyebrow, lang)}</p>
        <h2 id="night-title" class="display d-1 mt-4">${t(title, lang)}</h2>
        <p class="lead mt-7 text-chalk">${t(text, lang)}</p>
      </div>
    </div>
  </div>
  <div class="sn-glow">
    ${photoSet(photos[0], lang, {
      // Phones: two upright pictures side by side. Wider screens: this one lies wide beside the other.
      ratio: '3/4',
      focus: [0.45, 0.5],
      widths: [480, 640],
      sizes: '50vw',
      sources: [{ media: '(min-width: 48rem)', ratio: '3/2', widths: [1000, 1400, 1824], sizes: '67vw' }],
    })}
    ${photo(photos[1], lang, { ratio: '3/4', widths: [480, 640, 960], sizes: '(min-width: 48rem) 33vw, 50vw' })}
  </div>
</section>`
}

/** What a Space Net is for: half text, half photo. */
function events({ lang }) {
  const { eyebrow, title, text, items, photo: key } = spacenet.events
  return `<section class="sn-events" aria-labelledby="events-title">
  <div class="sn-events-copy">
    <p class="eyebrow">${t(eyebrow, lang)}</p>
    <h2 id="events-title" class="display d-1 mt-4">${t(title, lang)}</h2>
    <p class="lead mt-7 max-w-[34rem]">${t(text, lang)}</p>
    <ul class="mt-9 grid max-w-[34rem] gap-x-8 sm:grid-cols-2">${items
      .map((item) => `<li class="check">${t(item, lang)}</li>`)
      .join('')}</ul>
  </div>
  <div class="sn-events-photo">${photo(key, lang, { ratio: '1/1', focus: [0.3, 0.6], widths: [480, 750, 1200], sizes: '(min-width: 64rem) 50vw, 100vw' })}</div>
</section>`
}

/** Rent or buy: the words, the direct ways to reach the company, and the Space Net Inquiry form. */
function rent(context) {
  const { lang } = context
  const { id, eyebrow, title, text, direct, formTitle } = spacenet.rent
  return `<section id="${id}" class="wrap py-20 lg:py-32" aria-labelledby="rent-title">
  <div class="grid gap-14 lg:grid-cols-12 lg:gap-8">
    <div class="lg:col-span-5">
      <p class="eyebrow">${t(eyebrow, lang)}</p>
      <h2 id="rent-title" class="display d-1 mt-4">${t(title, lang)}</h2>
      <div class="mt-7 max-w-[34rem]">
        ${paragraphs(text, lang)}
      </div>
      <h3 class="eyebrow mt-12">${t(direct, lang)}</h3>
      <p class="mt-4"><a class="display d-2 inline-flex min-h-11 items-center" href="${site.phone.href}"><span class="sr-only">${t(ui.phone, lang)}: </span>${esc(site.phone.display)}</a></p>
      <p class="mt-1"><a class="link inline-flex min-h-11 items-center text-lg font-semibold [overflow-wrap:anywhere]" href="mailto:${esc(site.email)}"><span class="sr-only">${t(ui.email, lang)}: </span>${esc(site.email)}</a></p>
    </div>
    <div class="lg:col-span-6 lg:col-start-7">
      <div class="bg-raised px-5 py-8 sm:p-10 lg:p-12">
        <h3 class="display d-3">${t(formTitle, lang)}</h3>
        <div class="mt-8">
  ${inquiryForm(context, 'spacenet')}
        </div>
      </div>
    </div>
  </div>
</section>`
}

export default {
  meta: spacenet.meta,
  stylesheet: 'src/pages/spacenet.css',
  scripts: ['inquiry'],
  card: {
    title: spacenet.hero.title,
    size: 'og-title-short',
    photo: { key: spacenet.hero.photo, ratio: '5/6', focus: [0.56, 0.5] },
  },
  render(context) {
    return {
      body: shell(context, {
        main: [hero, what, ways, night, events, rent].map((section) => section(context)).join('\n'),
      }),
      preload: pageHeroPreload(HERO),
    }
  },
}
