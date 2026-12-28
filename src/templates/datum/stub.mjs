// The stand-in for a page the Template Preview does not show yet: the page's
// name, a line on why it is empty, the ways back and the contact details.
// The hatched box is how a drawing marks an area that is still reserved.
import { PAGES, stub, ui } from '../../content/site.mjs'
import { emailLink, page, phoneLink } from './layout.mjs'
import { button, label, spec, t } from './parts.mjs'

export function stubPage(context) {
  const { lang, key, href } = context
  return page(
    context,
    `<section class="wrap sec" aria-labelledby="stub-title">
<div class="grid gap-y-10 py-10 lg:grid-cols-12 lg:py-14">
<div class="lg:col-span-7 lg:pr-14">
${label(t(stub.eyebrow, lang), { sq: true })}
<h1 id="stub-title" class="h1 mt-6">${t(PAGES[key].label, lang)}</h1>
<p class="lead mt-6 max-w-[32em]">${t(stub.text, lang)}</p>
<div class="mt-8 flex flex-col gap-3 sm:flex-row">
${button(href('home'), t(stub.home, lang), { icon: '' })}
${button(href('services'), t(stub.services, lang), { kind: 'paper' })}
</div>
</div>
<div class="lg:col-span-5">
<div class="hatch" aria-hidden="true"></div>
${spec(
  [
    [t(ui.phone, lang), phoneLink('contact-line')],
    [t(ui.email, lang), emailLink('contact-line')],
  ],
  { cls: 'spec-tight mt-6' },
)}
</div>
</div>
</section>`,
  )
}
