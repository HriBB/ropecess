// The stand-in for a page the Template Preview does not show yet: the page's
// name, a line saying it follows, and the ways on from here.
import { PAGES, site, stub, ui } from '../../content/site.mjs'
import { esc, pick } from '../../lib/html.mjs'
import { shell } from './layout.mjs'
import { button, t } from './parts.mjs'

export function stubPage(context) {
  const { lang, key, href } = context
  return {
    body: shell(context, {
      overlay: false,
      main: `<section class="wrap py-24 lg:py-40" aria-labelledby="page-title">
  <p class="eyebrow">${t(stub.eyebrow, lang)}</p>
  <h1 id="page-title" class="display d-name mt-4">${t(PAGES[key].label, lang)}</h1>
  <p class="lead mt-8 max-w-[34rem]">${t(stub.text, lang)}</p>
  <div class="mt-10 flex flex-wrap gap-3.5">
    ${button(href('home'), pick(stub.home, lang), 'signal')}
    ${button(href('services'), pick(stub.services, lang), 'ghost')}
  </div>
  <dl class="mt-16 grid max-w-[44rem] gap-8 border-t border-steel pt-8 sm:grid-cols-2">
    <div>
      <dt class="eyebrow">${t(ui.phone, lang)}</dt>
      <dd class="mt-1"><a class="display d-3 inline-flex min-h-11 items-center" href="${site.phone.href}">${esc(site.phone.display)}</a></dd>
    </div>
    <div>
      <dt class="eyebrow">${t(ui.email, lang)}</dt>
      <dd class="mt-1"><a class="link inline-flex min-h-11 items-center [overflow-wrap:anywhere]" href="mailto:${esc(site.email)}">${esc(site.email)}</a></dd>
    </div>
  </dl>
</section>`,
    }),
  }
}
