// The Inquiry form of a page. It posts to the function in
// netlify/functions/inquiry.mjs. With src/js/inquiry.js the answer appears in
// place; without scripts the function answers with a page of its own and then
// returns the visitor here, to the note with the id SENT_ID.
//
// A page that shows the form names 'inquiry' in its `scripts` and imports
// form.css in its stylesheet.
import { FIELDS, KINDS, SENT_ID, TRAP, inquiry } from '../content/inquiry.mjs'
import { site, ui } from '../content/site.mjs'
import { attrs, esc } from '../lib/html.mjs'
import { icon, t } from './parts.mjs'

/** Where the form posts: the `path` of the function's config. */
const ACTION = '/api/inquiry'

/**
 * The form for one kind of Inquiry: 'contact' or 'spacenet' (see KINDS in
 * content/inquiry.mjs). A page holds one form at most.
 */
export function inquiryForm({ lang, href }, kind) {
  const spec = KINDS[kind]
  const field = (name) => {
    const { textarea, type, autocomplete, required, max } = FIELDS[name]
    const label = name === 'message' ? spec.message.label : FIELDS[name].label
    const hint = name === 'message' ? spec.message.hint : undefined
    const id = `inquiry-${name}`
    const common = {
      id,
      name,
      required,
      maxlength: max,
      'aria-describedby': hint ? `${id}-hint` : undefined,
      class: 'input',
    }
    return `<div class="${textarea ? 'field field-wide' : 'field'}">
        <label for="${id}">${t(label, lang)}${required ? '' : ` <span class="field-optional">(${t(inquiry.optional, lang)})</span>`}</label>${hint ? `\n        <p id="${id}-hint" class="field-hint">${t(hint, lang)}</p>` : ''}
        ${textarea ? `<textarea${attrs({ ...common, rows: 6 })}></textarea>` : `<input${attrs({ ...common, type, autocomplete })}>`}
      </div>`
  }
  return `<div class="inquiry">
    <div id="${SENT_ID}" class="form-note" data-note="sent" tabindex="-1">
      <p class="display d-3">${t(inquiry.sent.title, lang)}</p>
      <p class="mt-3 text-fog">${t(inquiry.sent.text, lang)}</p>
    </div>
    <form method="post" action="${ACTION}" data-inquiry>
      <input type="hidden" name="kind" value="${kind}">
      <input type="hidden" name="lang" value="${lang}">
      <input type="hidden" name="token" value="">
      <div class="trap" aria-hidden="true"><label for="inquiry-${TRAP}">${t(inquiry.trap, lang)}</label><input id="inquiry-${TRAP}" name="${TRAP}" type="text" tabindex="-1" autocomplete="off"></div>
      <div class="fields">
      ${spec.fields.map(field).join('\n      ')}
      </div>
      <div role="status">
        <p class="form-note mt-8" data-note="invalid">${t(inquiry.invalid, lang)}</p>
        <div class="form-note mt-8" data-note="failed">
          <p>${t(inquiry.failed, lang)}</p>
          <p class="mt-3 flex flex-wrap gap-x-8 gap-y-1"><a class="link inline-flex min-h-11 items-center" href="${site.phone.href}"><span class="sr-only">${t(ui.phone, lang)}: </span>${esc(site.phone.display)}</a><a class="link inline-flex min-h-11 items-center [overflow-wrap:anywhere]" href="mailto:${esc(site.email)}"><span class="sr-only">${t(ui.email, lang)}: </span>${esc(site.email)}</a></p>
        </div>
      </div>
      <div class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
        <button type="submit" class="btn btn-signal w-full sm:w-auto" data-sending="${t(inquiry.sending, lang)}"><span data-label>${t(inquiry.submit, lang)}</span>${icon.arrow()}</button>
        <p class="max-w-[24rem] text-sm text-muted">${t(inquiry.privacy, lang)} <a class="link text-fog" href="${href('privacy')}">${t(inquiry.privacyLink, lang)}</a></p>
      </div>
    </form>
  </div>`
}
