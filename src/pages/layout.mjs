// What every page has around its content: the skip link, the header that lies
// over the page's opening photo, the menu for narrow screens, the quote band
// and the footer.
import { home, tagline } from '../content/home.mjs'
import { NAV, PAGES, site, ui } from '../content/site.mjs'
import { attrs, esc, pick } from '../lib/html.mjs'
import { button, icon, mark, t, wordmark, wordmarkSymbol } from './parts.mjs'

const navItems = ({ lang, key, href }) =>
  NAV.map((page) => ({ label: pick(PAGES[page].label, lang), href: href(page), current: page === key }))

/** EN / SL: the same page in the other language. */
function languages({ lang, languages: list }, cls = '') {
  const item = (l) =>
    `<a${attrs({
      href: l.href,
      lang: l.lang,
      hreflang: l.lang,
      'aria-current': l.current ? 'true' : undefined,
      class: l.current ? 'lang lang-on' : 'lang',
    })}><span aria-hidden="true">${l.lang.toUpperCase()}</span><span class="sr-only">${esc(l.name)}</span></a>`
  return `<ul class="flex items-center ${cls}" aria-label="${t(ui.language, lang)}">${list
    .map((l, i) => `<li class="flex items-center">${i ? '<span class="text-muted" aria-hidden="true">/</span>' : ''}${item(l)}</li>`)
    .join('')}</ul>`
}

function header(context, overlay) {
  const { lang, href } = context
  const links = navItems(context)
    .map(
      (item) =>
        `<li><a${attrs({ href: item.href, class: 'navlink', 'aria-current': item.current ? 'page' : undefined })}>${esc(item.label)}</a></li>`,
    )
    .join('')
  return `<header class="site-header ${overlay ? 'absolute inset-x-0 top-0 z-30' : 'relative border-b border-steel'}">
  <div class="wrap flex h-18 items-center justify-between gap-6 nav:h-22">
    <a href="${href('home')}" aria-label="${t(ui.home, lang)}" class="-my-2 flex items-center py-2">${mark()}</a>
    <nav aria-label="${t(ui.mainNav, lang)}" class="hidden nav:block">
      <ul class="flex items-center gap-8">${links}</ul>
    </nav>
    <div class="hidden items-center gap-7 nav:flex">
      ${languages(context)}
      ${button(href('contact'), pick(ui.requestQuote, lang), 'signal', { cls: 'btn-sm' })}
    </div>
    <button type="button" popovertarget="menu" class="menu-open nav:hidden" aria-label="${t(ui.openMenu, lang)}">${icon.menu()}${t(ui.menu, lang)}</button>
  </div>
</header>`
}

/** The menu on narrow screens: a native popover, so it opens and closes without a script. */
function menu(context) {
  const { lang, href } = context
  const links = navItems(context)
    .map(
      (item) =>
        `<li><a${attrs({ href: item.href, class: 'menu-link display', 'aria-current': item.current ? 'page' : undefined })}>${esc(item.label)}</a></li>`,
    )
    .join('')
  return `<div id="menu" popover data-menu role="dialog" class="menu" aria-label="${t(ui.menu, lang)}">
  <div class="wrap flex min-h-full flex-col pb-8">
    <div class="flex h-18 flex-none items-center justify-between">
      <a href="${href('home')}" aria-label="${t(ui.home, lang)}" class="-my-2 flex items-center py-2">${mark()}</a>
      <button type="button" popovertarget="menu" popovertargetaction="hide" class="menu-open" aria-label="${t(ui.closeMenu, lang)}">${icon.close()}${t(ui.close, lang)}</button>
    </div>
    <nav aria-label="${t(ui.menu, lang)}" class="mt-6">
      <ul class="border-t border-steel">${links}</ul>
    </nav>
    <div class="menu-foot mt-auto pt-10">
      ${languages(context, '-ml-3')}
      <p class="mt-4"><a class="display inline-flex min-h-11 items-center text-[2.5rem] text-chalk" href="${site.phone.href}">${esc(site.phone.display)}</a></p>
      <p class="mt-1"><a class="link inline-flex min-h-11 items-center [overflow-wrap:anywhere]" href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>
      ${button(href('contact'), pick(ui.requestQuote, lang), 'signal', { cls: 'mt-8 w-full' })}
    </div>
  </div>
</div>`
}

/** The full-width orange band that closes a page: phone, email and the way to the Inquiry form. */
export function quoteBand({ lang, href }) {
  return `<section class="quote" aria-labelledby="quote-title">
  <div class="wrap grid gap-12 py-20 lg:grid-cols-12 lg:items-end lg:gap-8 lg:py-28">
    <div class="lg:col-span-7">
      <h2 id="quote-title" class="display d-poster">${t(home.cta.title, lang)}</h2>
      <p class="mt-7 max-w-[34rem] text-2xl/snug font-medium">${t(home.cta.text, lang)}</p>
    </div>
    <div class="lg:col-span-5 lg:pl-8">
      <p class="eyebrow eyebrow-dark">${t(ui.phone, lang)}</p>
      <p class="mt-2"><a class="display inline-flex min-h-11 items-center text-[clamp(2.75rem,5.2vw,4.75rem)]" href="${site.phone.href}">${esc(site.phone.display)}</a></p>
      <p class="eyebrow eyebrow-dark mt-6">${t(ui.email, lang)}</p>
      <p class="mt-1"><a class="link inline-flex min-h-11 items-center text-xl font-semibold [overflow-wrap:anywhere] sm:text-2xl" href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>
      ${button(href('contact'), pick(home.cta.button, lang), 'dark', { arrow: true, cls: 'mt-9 w-full sm:w-auto' })}
    </div>
  </div>
</section>`
}

/** The company's legal details: name, address, VAT ID and registration number. The footer and the Contact page show them. */
export function companyDetails(lang) {
  const { street, postalCode, city, country } = site.address
  return `<address class="leading-relaxed text-fog not-italic">
          <span class="block font-semibold text-chalk">${esc(site.legalName)}</span>
          <span class="block">${esc(street)}</span>
          <span class="block">${esc(postalCode)} ${esc(city)}, ${t(country, lang)}</span>
        </address>
        <dl class="mt-4 grid grid-cols-[auto_1fr] gap-x-4 leading-relaxed text-fog">
          <dt>${t(ui.vatId, lang)}</dt><dd class="text-chalk">${esc(site.vatId)}</dd>
          <dt>${t(ui.registrationNo, lang)}</dt><dd class="text-chalk">${esc(site.registrationNo)}</dd>
        </dl>`
}

function footer(context) {
  const { lang, href, year } = context
  const pages = [{ label: pick(PAGES.home.label, lang), href: href('home') }, ...navItems(context)]
  return `<footer class="border-t border-steel bg-graphite">
  <div class="wrap pt-16 pb-10 lg:pt-24">
    <div class="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
      <div class="sm:col-span-2 lg:col-span-4">
        <a href="${href('home')}" aria-label="${t(ui.home, lang)}" class="inline-flex py-1">${mark('h-[1.375rem]')}</a>
        <p class="mt-6 max-w-[24rem] text-fog">${t(tagline, lang)}</p>
      </div>
      <nav aria-label="${t(ui.footerNav, lang)}" class="lg:col-span-2">
        <h2 class="eyebrow">${t(ui.footerPages, lang)}</h2>
        <ul class="mt-4">${pages
          .map((item) => `<li><a class="foot-link" href="${item.href}">${esc(item.label)}</a></li>`)
          .join('')}</ul>
      </nav>
      <div class="lg:col-span-3">
        <h2 class="eyebrow">${t(ui.footerContact, lang)}</h2>
        <ul class="mt-4">
          <li><a class="foot-link" href="${site.phone.href}"><span class="sr-only">${t(ui.phone, lang)}: </span>${esc(site.phone.display)}</a></li>
          <li><a class="foot-link [overflow-wrap:anywhere]" href="mailto:${esc(site.email)}"><span class="sr-only">${t(ui.email, lang)}: </span>${esc(site.email)}</a></li>
        </ul>
      </div>
      <div class="lg:col-span-3">
        <h2 class="eyebrow">${t(ui.footerCompany, lang)}</h2>
        <div class="mt-4">
        ${companyDetails(lang)}
        </div>
      </div>
    </div>
    <div class="mt-16 border-t border-steel pt-8 text-steel lg:mt-24">${wordmark('block h-auto w-full')}</div>
    <div class="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-sm text-muted">
      <p>© ${year} ${esc(site.legalName)}</p>
      <p><a class="foot-link text-muted" href="${href('privacy')}">${t(PAGES.privacy.label, lang)}</a></p>
    </div>
  </div>
</footer>`
}

/**
 * A whole page body.
 *   main      the content of <main>
 *   overlay   true when the page opens with a photo the header lies over
 */
export function shell(context, { main, overlay = true }) {
  const { lang } = context
  return `<a class="skip" href="#main">${t(ui.skip, lang)}</a>
${wordmarkSymbol}
${header(context, overlay)}
${menu(context)}
<main id="main" tabindex="-1">
${main}
</main>
${footer(context)}`
}
