// Receives the site's Inquiry forms and sends each Inquiry to the company as
// an email. The only code of the site that runs on a server.
//
//   GET  /api/inquiry    a token, for the form's script (src/js/inquiry.js)
//   POST /api/inquiry    an Inquiry: the fields of the form on the page (src/pages/form.mjs)
//
// A form posted by the script (Accept: application/json) gets JSON back:
//   { ok: true }                                    sent
//   { ok: false, error: 'invalid', fields: […] }    these fields are missing or wrong
//   { ok: false, error: 'wait', token, wait }       too soon: send again with this token in `wait` ms
//   { ok: false, error: 'failed' }                  it could not be sent
// A form posted by the browser itself (no scripts) gets a page: the same
// fields to send once more, and after that a redirect back to the site.
//
// Keeping programs out without a CAPTCHA, in layers:
//   1. a field people never see; a program that fills it gets "sent" and nothing is sent
//   2. a token this function issued at least MIN_AGE earlier: a program that posts
//      the form the moment it finds it has none, and never comes back with the one it is given
//   3. the fields are checked here again, whatever the browser checked
//   4. at most a dozen requests a minute from one address (rateLimit below)
//   5. a form posted from another site is refused
// The email goes only to the company; nothing is ever sent to the address in the form.
//
// Environment, the same names the old site used, set in the Netlify UI:
//   EMAIL_SERVICE, EMAIL_HOST, EMAIL_PORT   the SMTP server (a nodemailer service name, or host and port)
//   EMAIL_USERNAME, EMAIL_PASSWORD          its login; EMAIL_USERNAME is also the sender
//   CONTACT_EMAIL_TO, SPACENET_EMAIL_TO     who receives each kind of Inquiry (default: the company's address)
//   INQUIRY_SECRET                          signs the tokens (default: derived from EMAIL_PASSWORD)
//   INQUIRY_OUTBOX                          a file to append Inquiries to instead of sending them: local work and tests
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { appendFileSync } from 'node:fs'

import nodemailer from 'nodemailer'

import { FIELDS, KINDS, SENT_ID, TRAP, inquiry } from '../../src/content/inquiry.mjs'
import { PAGES, site } from '../../src/content/site.mjs'
import { DEFAULT_LANG, LANGS, attrs, esc, localPath, pick } from '../../src/lib/html.mjs'

export const config = {
  path: '/api/inquiry',
  method: ['GET', 'POST'],
  rateLimit: { windowLimit: 12, windowSize: 60, aggregateBy: ['ip', 'domain'] },
}

/** How old a token must be before an Inquiry is accepted with it, and how long it stays good. */
const MIN_AGE = 3000
const MAX_AGE = 24 * 60 * 60 * 1000

// ---------------------------------------------------------------------------
// Tokens: the time of issue, signed
// ---------------------------------------------------------------------------

const key = () =>
  createHash('sha256')
    .update(`inquiry-token:${process.env.INQUIRY_SECRET || process.env.EMAIL_PASSWORD || 'local'}`)
    .digest()
const sign = (stamp) => createHmac('sha256', key()).update(stamp).digest('base64url')

function issue(now = Date.now()) {
  const stamp = now.toString(36)
  return `${stamp}.${sign(stamp)}`
}

/** The age of a token in ms; null when it is not one of ours or has expired. */
function ageOf(token, now = Date.now()) {
  const [stamp, mac] = String(token ?? '').split('.')
  if (!stamp || !mac) return null
  const expected = Buffer.from(sign(stamp))
  const given = Buffer.from(mac)
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null
  const age = now - parseInt(stamp, 36)
  return age >= 0 && age <= MAX_AGE ? age : null
}

// ---------------------------------------------------------------------------
// The Inquiry
// ---------------------------------------------------------------------------

/** The posted form as plain values, or null when the body is not a form. */
async function read(req) {
  let form
  try {
    form = await req.formData()
  } catch {
    return null
  }
  const text = (name) => String(form.get(name) ?? '')
  const data = {
    kind: text('kind'),
    lang: LANGS.includes(text('lang')) ? text('lang') : DEFAULT_LANG,
    token: text('token'),
    trap: text(TRAP),
  }
  for (const [name, field] of Object.entries(FIELDS)) {
    const value = field.textarea
      ? text(name).replace(/\r\n?/g, '\n').trim()
      : // One line: nothing in a name or an address may start a new line of the email's headers.
        text(name).replace(/\s+/g, ' ').trim()
    data[name] = value.slice(0, field.max)
  }
  return data
}

/** The names of the fields that are missing or wrong. */
function invalidFields(data, spec) {
  return spec.fields.filter((name) => {
    const value = data[name]
    if (!value) return FIELDS[name].required
    return name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  })
}

/** The email the company receives. */
function mailOf(data, spec, context) {
  const preview = context?.deploy?.context && context.deploy.context !== 'production'
  const head = [
    `Name: ${data.name}`,
    spec.fields.includes('company') && data.company ? `Company: ${data.company}` : null,
    `Email: ${data.email}`,
    spec.fields.includes('phone') && data.phone ? `Phone: ${data.phone}` : null,
    `Language: ${data.lang}`,
  ].filter(Boolean)
  return {
    to: process.env[spec.to] || site.email,
    replyTo: data.email,
    // A Deploy Preview says so, as the old site's preview did.
    subject: `${preview ? '[Preview] ' : ''}${spec.subject(data.name)}`,
    text: `${head.join('\n')}\n\n${data.message}\n`,
  }
}

async function deliver(mail) {
  if (process.env.INQUIRY_OUTBOX) {
    appendFileSync(process.env.INQUIRY_OUTBOX, `${JSON.stringify(mail)}\n`)
    return
  }
  const { EMAIL_SERVICE, EMAIL_HOST, EMAIL_PORT, EMAIL_USERNAME, EMAIL_PASSWORD } = process.env
  if (!EMAIL_USERNAME || !EMAIL_PASSWORD) throw new Error('EMAIL_USERNAME and EMAIL_PASSWORD are not set')
  // The same transport options as the old site, so the same variables keep working.
  const transport = nodemailer.createTransport({
    service: EMAIL_SERVICE || '',
    host: EMAIL_HOST || '',
    port: parseInt(EMAIL_PORT || '', 10) || 587,
    auth: { user: EMAIL_USERNAME, pass: EMAIL_PASSWORD },
  })
  await transport.sendMail({ from: { name: `${site.name} website`, address: EMAIL_USERNAME }, ...mail })
}

// ---------------------------------------------------------------------------
// Answers
// ---------------------------------------------------------------------------

const PRIVATE = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff' }

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...PRIVATE, 'Content-Type': 'application/json; charset=utf-8' },
  })

const STYLE = `
*{box-sizing:border-box}
body{margin:0;background:#101214;color:#f3f4f2;font:17px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
main{max-width:38rem;margin:0 auto;padding:3rem 1.25rem 4rem}
.brand{margin:0 0 3rem;padding-left:.75rem;border-left:5px solid #ff6a1a;font-weight:800;letter-spacing:.14em}
h1{margin:0 0 1rem;font-size:2rem;line-height:1.1}
.notice{margin:0 0 2rem;padding:1rem 1.25rem;border-left:4px solid #ff6a1a;background:#1a1d20;color:#d2d6d9}
label{display:block;margin:1.5rem 0 .5rem;font-size:.8125rem;font-weight:600;letter-spacing:.09em;text-transform:uppercase}
input,textarea{display:block;width:100%;padding:.875rem 1rem;border:1.5px solid #8f9190;border-radius:0;background:#101214;color:#f3f4f2;font:inherit}
textarea{min-height:10rem;resize:vertical}
input:focus-visible,textarea:focus-visible,button:focus-visible,a:focus-visible{outline:2px solid #ff6a1a;outline-offset:3px}
[aria-invalid=true]{border-color:#ff6a1a;border-width:2.5px}
button{margin-top:2rem;padding:1rem 1.625rem;border:0;background:#ff6a1a;color:#101214;font:inherit;font-size:.875rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;cursor:pointer}
a{color:#f3f4f2;text-underline-offset:.3em}
.back{margin-top:2.5rem}
`
  .trim()
  .replace(/\n/g, '')

const HTML_HEADERS = {
  ...PRIVATE,
  'Content-Type': 'text/html; charset=utf-8',
  'Content-Security-Policy': `default-src 'none'; style-src 'sha256-${createHash('sha256').update(STYLE).digest('base64')}'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'`,
  'Referrer-Policy': 'strict-origin-when-cross-origin',
}

/**
 * The page a browser without scripts gets: the Inquiry as entered, to send
 * once more. `notice` says why; `bad` names the fields to correct.
 */
function page(status, { data, spec, notice, bad = [] }) {
  const { lang } = data
  const t = (value) => esc(pick(value, lang))
  const back = localPath(lang, PAGES[spec.page].path)
  const field = (name) => {
    const { textarea, type, autocomplete, required, max } = FIELDS[name]
    const label = name === 'message' ? spec.message.label : FIELDS[name].label
    const common = { id: name, name, required, maxlength: max, 'aria-invalid': bad.includes(name) ? 'true' : undefined }
    const optional = required ? '' : ` (${t(inquiry.optional)})`
    return `<label for="${name}">${t(label)}${optional}</label>${
      textarea
        ? `<textarea${attrs({ ...common, rows: 8 })}>${esc(data[name])}</textarea>`
        : `<input${attrs({ ...common, type, autocomplete, value: data[name] })}>`
    }`
  }
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${t(inquiry.confirm.title)} · ${esc(site.name)}</title>
<style>${STYLE}</style>
</head>
<body>
<main>
<p class="brand">${esc(site.name.toUpperCase())}</p>
<h1>${t(inquiry.confirm.title)}</h1>
<p class="notice" role="status">${t(notice)}</p>
<form method="post" action="${config.path}">
<input type="hidden" name="kind" value="${esc(data.kind)}">
<input type="hidden" name="lang" value="${lang}">
<input type="hidden" name="token" value="${esc(data.token)}">
${spec.fields.map(field).join('\n')}
<button type="submit">${t(inquiry.submit)}</button>
</form>
<p class="back"><a href="${back}">${t(inquiry.confirm.back)}</a></p>
</main>
</body>
</html>
`
  return new Response(html, { status, headers: HTML_HEADERS })
}

// ---------------------------------------------------------------------------

export default async function handler(req, context) {
  if (req.method === 'GET') return json(200, { token: issue() })

  const wantsJson = (req.headers.get('accept') ?? '').includes('application/json')
  const refuse = (status) =>
    wantsJson ? json(status, { ok: false, error: 'failed' }) : new Response('Bad request', { status, headers: PRIVATE })

  // A form on another site may not post here.
  const origin = req.headers.get('origin')
  if (origin && origin !== 'null' && URL.parse(origin)?.host !== new URL(req.url).host) return refuse(403)

  const data = await read(req)
  const spec = data && KINDS[data.kind]
  if (!spec) return refuse(400)

  const sent = () =>
    wantsJson
      ? json(200, { ok: true })
      : new Response(null, {
          status: 303,
          headers: { ...PRIVATE, Location: `${localPath(data.lang, PAGES[spec.page].path)}#${SENT_ID}` },
        })

  // Filled by a program: answer as if all went well, and send nothing.
  if (data.trap) return sent()

  const bad = invalidFields(data, spec)
  if (bad.length) {
    return wantsJson
      ? json(422, { ok: false, error: 'invalid', fields: bad })
      : page(422, { data, spec, notice: inquiry.invalid, bad })
  }

  const age = ageOf(data.token)
  if (age === null || age < MIN_AGE) {
    const token = age === null ? issue() : data.token
    const wait = age === null ? MIN_AGE : MIN_AGE - age
    // 202, not an error status: the script sends again by itself, and a 4xx would show as an error in the browser's console.
    return wantsJson
      ? json(202, { ok: false, error: 'wait', token, wait })
      : page(200, { data: { ...data, token }, spec, notice: age === null ? inquiry.confirm.text : inquiry.confirm.wait })
  }

  try {
    await deliver(mailOf(data, spec, context))
  } catch (error) {
    // The reason goes to the function's log; the Inquiry itself is not logged.
    console.error('inquiry: could not be sent:', error?.message ?? error)
    return wantsJson ? json(502, { ok: false, error: 'failed' }) : page(502, { data, spec, notice: inquiry.failed })
  }
  return sent()
}
