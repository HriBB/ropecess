// Kontor's Services page: the hero, an index of the page, then the five
// Services as sections whose photo and text change sides, each with its
// Specialist Capabilities beneath it, and the quote band.
import { capabilities, capabilitiesOf, services, servicesPage } from '../../content/services.mjs'
import { cx } from '../../lib/html.mjs'
import { shell } from './layout.mjs'
import { SLOT, heroPic, heroPreload, icon, lines, pic, quoteBand, t } from './parts.mjs'
import { words } from './text.mjs'

const HERO = 'steel-beam-pair'

/**
 * The two photos of each Service's section, and the corner of the large one
 * the small one is set into: the corner that hides nothing that matters.
 */
const PHOTOS = {
  'industrial-rope-access': { main: 'racking-interior', inset: 'racking-hi-vis', corner: 'left' },
  'photovoltaic-module-installation': { main: 'pv-array', inset: 'pv-roof-road', corner: 'left' },
  rigging: { main: 'arena-rigger', inset: 'hoist-control', corner: 'right' },
  'stage-building': { main: 'stage-technician', inset: 'stage-arch', insetFocus: [0.5, 0.72], corner: 'right' },
  'professional-height-cleaning': { main: 'height-cleaning-04', inset: 'height-cleaning-12', corner: 'left' },
}

/**
 * The hero and the page's index: the five Services in a row under the hero,
 * and under them every Specialist Capability. On a phone the five Services
 * come straight after the text, before the photo.
 */
function hero({ lang }) {
  const text = t(lang)
  const { eyebrow, title, lead } = servicesPage.hero
  const items = services
    .map(
      (service, i) => `<li class="${cx('border-b border-line lg:border-b-0', i > 0 && 'lg:border-l lg:pl-6')}">
        <a class="flex min-h-14 items-center justify-between gap-4 py-3 font-display text-[1.3125rem] leading-tight font-semibold tracking-tight decoration-rope decoration-2 underline-offset-[0.2em] hover:underline lg:h-full lg:flex-col lg:items-start lg:justify-between lg:py-0 lg:pt-6 lg:pr-4" href="#${service.id}">
          <span>${text(service.title)}</span>
          <span class="text-rope lg:mt-5">${icon.down}</span>
        </a>
      </li>`,
    )
    .join('')
  const also = capabilities
    .map(
      (capability) =>
        `<li><a class="inline-flex min-h-11 items-center underline decoration-muted/50 underline-offset-[0.3em] hover:decoration-rope lg:min-h-9" href="#${capability.id}">${text(capability.title)}</a></li>`,
    )
    .join('')
  return `<section class="pt-10 lg:pt-[4.25rem]" aria-labelledby="hero-title">
  <div class="hero-grid">
    <div class="hero-copy lg:self-center lg:pb-6">
      <p class="eyebrow">${text(eyebrow)}</p>
      <h1 id="hero-title" class="display-1 mt-5">${lines(lang)(title)}</h1>
      <p class="lead mt-6 max-w-[34rem] lg:mt-7">${text(lead)}</p>
    </div>
    <nav class="hero-row" aria-label="${text(words.onThisPage)}">
      <ul class="border-t border-ink lg:grid lg:grid-cols-5">${items}</ul>
    </nav>
    <div class="hero-photo bg-panel lg:[--hero-focus:22%_55%]">${heroPic(HERO, lang)}</div>
  </div>
  <nav class="wrap mt-9 grid gap-x-16 gap-y-3 lg:mt-12 lg:grid-cols-12 lg:border-t lg:border-line lg:pt-9" aria-labelledby="capabilities-index">
    <div class="lg:col-span-4">
      <p id="capabilities-index" class="label lg:pt-2.5">${text(servicesPage.capabilities.title)}</p>
      <p class="mt-2 text-soft lg:mt-3">${text(servicesPage.capabilities.lead)}</p>
    </div>
    <ul class="flex flex-wrap content-start gap-x-7 lg:col-span-7 lg:col-start-6">${also}</ul>
  </nav>
</section>`
}

function capabilityList(service, { lang, tinted }) {
  const text = t(lang)
  const list = capabilitiesOf(service.id)
  if (!list.length) return ''
  // Four stand side by side as small cards; two lie flat, photo beside text.
  const flat = list.length <= 2
  const items = list
    .map(
      (capability) => `<li id="${capability.id}" class="${cx(
        'grid scroll-mt-6 grid-cols-[6.5rem_1fr] items-start gap-x-5 sm:block',
        flat && 'lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-8',
      )}">
        <div class="bg-panel">${pic(capability.photo, lang, SLOT.capability)}</div>
        <div class="${cx('sm:mt-5', flat && 'lg:mt-0')}">
          <h4 class="text-[1.1875rem] leading-snug tracking-tight lg:text-[1.3125rem]">${text(capability.title)}</h4>
          <p class="mt-1.5 text-base text-soft lg:mt-2">${text(capability.text)}</p>
        </div>
      </li>`,
    )
    .join('')
  return `<div class="${cx('mt-12 border-t pt-7 lg:mt-20 lg:pt-9', tinted ? 'border-ink/15' : 'border-line')}">
      <h3 class="label">${text(servicesPage.capabilities.title)}</h3>
      <ul class="${cx('mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2 sm:gap-y-10 lg:mt-8', flat ? 'lg:gap-x-16' : 'lg:grid-cols-4')}">${items}</ul>
    </div>`
}

function serviceSection(service, i, { lang, href }) {
  const text = t(lang)
  const photos = PHOTOS[service.id]
  // The photo leads on the left, then on the right, and so on down the page.
  const photoRight = i % 2 === 1
  // Professional Height Cleaning stands on the tinted panel, as on the homepage.
  const tinted = Boolean(service.page)
  const rule = tinted ? 'border-ink/15' : 'border-line'
  const scope = service.scope
    .map(
      (item) =>
        `<li class="flex items-baseline gap-3 border-b ${rule} py-3"><span class="size-1.5 flex-none -translate-y-0.5 bg-rope" aria-hidden="true"></span>${text(item)}</li>`,
    )
    .join('')
  // A link to the section lands a little inside its top padding, so the headline is near the top of the screen.
  return `<section id="${service.id}" class="${cx('-scroll-mt-10 lg:-scroll-mt-16', tinted && 'bg-panel')}" aria-labelledby="${service.id}-title">
  <div class="${cx('wrap py-[4.5rem] lg:py-28', !tinted && i > 0 && 'border-t border-line')}">
    <div class="grid gap-x-16 gap-y-9 lg:grid-cols-12 lg:items-start">
      <div class="${cx('pair lg:sticky lg:top-8 lg:col-span-7', photos.corner === 'left' && 'pair-left', photoRight && 'lg:order-last', tinted && '[--pair-edge:var(--color-panel)]')}">
        <div class="bg-panel">${pic(photos.main, lang, SLOT.pairSeven)}</div>
        <div class="pair-inset">${pic(photos.inset, lang, { ...SLOT.inset, ...(photos.insetFocus && { focus: photos.insetFocus }) })}</div>
      </div>
      <div class="lg:col-span-5 lg:pt-1">
        <h2 id="${service.id}-title" class="display-2">${text(service.title)}</h2>
        <div class="mt-5 grid gap-4 text-[1.0625rem] text-soft lg:mt-6 lg:text-lg">${service.description.map((p) => `<p>${text(p)}</p>`).join('')}</div>
        <h3 class="label mt-8 lg:mt-10">${text(servicesPage.scopeLabel)}</h3>
        <ul class="mt-4 border-t ${rule}">${scope}</ul>
        ${
          service.page
            ? `<p class="mt-8"><a class="btn btn-outline w-full sm:w-auto" href="${href(service.page)}">${text(servicesPage.ownPage)}${icon.arrow}</a></p>`
            : ''
        }
      </div>
    </div>
    ${capabilityList(service, { lang, tinted })}
  </div>
</section>`
}

export function servicesPageBody(context) {
  return {
    body: shell(
      context,
      [
        hero(context),
        ...services.map((service, i) => serviceSection(service, i, context)),
        quoteBand(context),
      ].join('\n'),
    ),
    preload: heroPreload(HERO, context.lang),
  }
}
