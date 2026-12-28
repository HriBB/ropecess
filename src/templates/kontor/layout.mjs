// What every Kontor page shares: the skip link, the header with its menu for
// small screens, and the footer with the company's legal details.
import { tagline } from '../../content/home.mjs'
import { NAV, PAGES, site, ui } from '../../content/site.mjs'
import { attrs, cx, esc, pick } from '../../lib/html.mjs'
import { contactLinks, icon, t } from './parts.mjs'

/** EN / SL. A language that is not built yet is shown but cannot be followed. */
function languages({ languages: list, lang }) {
  const text = t(lang)
  const items = list.map((entry) => {
    const code = entry.lang.toUpperCase()
    const name = `<span class="sr-only" lang="${entry.lang}">: ${esc(entry.name)}</span>`
    const base = 'inline-flex min-h-11 items-center px-1.5'
    if (entry.current) {
      return `<a${attrs({ class: cx(base, 'font-semibold text-ink'), href: entry.href, hreflang: entry.lang, 'aria-current': 'true' })}>${code}${name}</a>`
    }
    if (entry.href) {
      return `<a${attrs({ class: cx(base, 'hover:text-ink'), href: entry.href, hreflang: entry.lang })}>${code}${name}</a>`
    }
    return `<a${attrs({ class: cx(base, 'cursor-default'), role: 'link', 'aria-disabled': 'true', title: pick(ui.languagePending, lang) })}>${code}${name}</a>`
  })
  return `<div class="flex items-center text-[0.9375rem] tracking-wide text-muted" role="group" aria-label="${text(ui.language)}">${items.join('<span aria-hidden="true">/</span>')}</div>`
}

function header(context) {
  const { lang, key, href } = context
  const text = t(lang)
  const current = (page) => (page === key ? 'page' : undefined)
  const links = NAV.filter((page) => page !== 'contact')
    .map(
      (page) =>
        `<li><a${attrs({ class: 'inline-flex min-h-11 items-center underline-offset-8 decoration-rope decoration-2 hover:underline aria-[current]:underline', href: href(page), 'aria-current': current(page) })}>${text(PAGES[page].label)}</a></li>`,
    )
    .join('')
  const menuLinks = NAV.map(
    (page) =>
      `<li class="border-b border-line"><a${attrs({ class: 'flex min-h-16 items-center justify-between gap-4 py-3 font-display text-[1.75rem] font-semibold tracking-tight aria-[current]:text-rope', href: href(page), 'aria-current': current(page) })}>${text(PAGES[page].label)}${icon.arrow}</a></li>`,
  ).join('')
  return `<header class="border-b border-line">
  <div class="wrap flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5.25rem]">
    <a class="mark" href="${href('home')}" aria-label="${text(ui.home)}">${site.name}</a>
    <nav class="hidden lg:block" aria-label="${text(ui.mainNav)}">
      <ul class="flex items-center gap-x-7 text-[0.96875rem] font-medium xl:gap-x-9">
        ${links}
        <li><a${attrs({ class: 'btn btn-outline min-h-11 px-5 py-2 text-[0.96875rem] font-medium aria-[current]:bg-ink aria-[current]:text-paper', href: href('contact'), 'aria-current': current('contact') })}>${text(PAGES.contact.label)}</a></li>
        <li>${languages(context)}</li>
      </ul>
    </nav>
    <button type="button" class="-mr-2 inline-flex min-h-11 items-center gap-2.5 px-2 font-medium lg:hidden" popovertarget="site-menu">${text(ui.menu)}${icon.menu}</button>
  </div>
  <div id="site-menu" class="menu" popover data-menu>
    <div class="border-b border-line">
      <div class="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a class="mark" href="${href('home')}" aria-label="${text(ui.home)}">${site.name}</a>
        <button type="button" class="-mr-2 inline-flex min-h-11 items-center gap-2.5 px-2 font-medium" popovertarget="site-menu" popovertargetaction="hide">${text(ui.closeMenu)}${icon.close}</button>
      </div>
    </div>
    <nav class="wrap pt-4" aria-label="${text(ui.menu)}">
      <ul>${menuLinks}</ul>
    </nav>
    <div class="wrap mt-auto grid gap-2 py-8">
      <a class="btn btn-primary mb-4" href="${href('contact')}">${text(ui.requestQuote)}${icon.arrow}</a>
      ${contactLinks('flex min-h-11 items-center gap-3 font-medium')}
      ${languages(context)}
    </div>
  </div>
</header>`
}

function footer(context) {
  const { lang, href, year } = context
  const text = t(lang)
  const { street, postalCode, city, country } = site.address
  const heading = (value) => `<h2 class="label">${text(value)}</h2>`
  const pages = NAV.map(
    (page) =>
      `<li><a class="inline-flex min-h-11 items-center underline-offset-4 hover:underline lg:min-h-9" href="${href(page)}">${text(PAGES[page].label)}</a></li>`,
  ).join('')
  return `<footer class="border-t border-line">
  <div class="wrap grid gap-x-12 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
    <div class="sm:col-span-2 lg:col-span-4">
      <a class="mark" href="${href('home')}" aria-label="${text(ui.home)}">${site.name}</a>
      <p class="mt-5 max-w-xs text-soft">${text(tagline)}</p>
    </div>
    <nav class="lg:col-span-2" aria-label="${text(ui.footerNav)}">
      ${heading(ui.footerPages)}
      <ul class="mt-3 lg:mt-4">${pages}</ul>
    </nav>
    <div class="lg:col-span-3">
      ${heading(ui.footerContact)}
      <address class="mt-3 grid not-italic lg:mt-4">
        ${contactLinks('flex min-h-11 items-center gap-3 underline-offset-4 hover:underline lg:min-h-9')}
      </address>
    </div>
    <div class="lg:col-span-3">
      ${heading(ui.footerCompany)}
      <div class="mt-5 grid gap-3 text-soft lg:mt-6">
        <p><span class="font-semibold text-ink">${esc(site.legalName)}</span><br>${esc(street)}<br>${esc(postalCode)} ${esc(city)}, ${text(country)}</p>
        <dl>
          <div class="flex gap-2"><dt>${text(ui.vatId)}:</dt><dd>${esc(site.vatId)}</dd></div>
          <div class="flex gap-2"><dt>${text(ui.registrationNo)}:</dt><dd>${esc(site.registrationNo)}</dd></div>
        </dl>
      </div>
    </div>
  </div>
  <div class="border-t border-line">
    <div class="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-4">
      <p class="text-[0.9375rem] text-soft">© ${year} ${esc(site.legalName)}</p>
      ${languages(context)}
    </div>
  </div>
</footer>`
}

/** A whole page: the skip link, the header, `main` and the footer. */
export function shell(context, main) {
  const text = t(context.lang)
  return `<a class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:font-semibold focus:text-paper" href="#main">${text(ui.skip)}</a>
${header(context)}
<main id="main">
${main}
</main>
${footer(context)}`
}
