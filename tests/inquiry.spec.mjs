// Checks on the Inquiry forms and the function that receives them
// (netlify/functions/inquiry.mjs), run by scripts/serve.mjs as on Netlify.
// Nothing is emailed: the function appends each Inquiry to the file
// INQUIRY_OUTBOX names (see playwright.config.mjs) and the tests read it back.
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { expect, test } from '@playwright/test'

const dist = path.join(process.cwd(), process.env.OUT_DIR || 'dist')
const has = (pagePath) => existsSync(path.join(dist, pagePath, 'index.html'))

/** The Inquiries the function has "sent" so far whose subject or text mentions `mark`. */
function outbox(mark) {
  const file = process.env.INQUIRY_OUTBOX
  if (!existsSync(file)) return []
  return readFileSync(file, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line))
    .filter((mail) => `${mail.subject}\n${mail.text}`.includes(mark))
}

/** A name no other test uses, to find this test's Inquiry in the outbox. */
const unique = (label) => `${label} ${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`

const API = '/api/inquiry'
const json = { Accept: 'application/json' }
/** The function accepts an Inquiry only with a token at least this old. */
const TOKEN_AGE = 3200

test.describe('the Contact form', () => {
  test.skip(!has('/contact/'), 'the Contact page is not in this build')

  test('sends an Inquiry in place and says so', async ({ page }) => {
    const name = unique('Ana Novak')
    await page.goto('/contact/')
    await page.getByLabel('Name').fill(name)
    await page.getByLabel('Company').fill('Gradnje d.o.o.')
    await page.getByLabel('Email').fill('ana@example.com')
    await page.getByLabel('Phone').fill('+386 1 234 56 78')
    await page.getByLabel('Project details').fill('Facade inspection, Ljubljana, March.\nSecond line.')
    await page.getByRole('button', { name: 'Send Inquiry' }).click()

    const sent = page.locator('[data-note="sent"]')
    await expect(sent).toBeVisible({ timeout: 10_000 })
    await expect(sent).toBeFocused()
    await expect(page.locator('form[data-inquiry]')).toBeHidden()

    const [mail] = outbox(name)
    expect(mail.subject).toBe(`[Preview] New contact inquiry from ${name}`)
    expect(mail.replyTo).toBe('ana@example.com')
    expect(mail.to).toBe('tilen.pogacnik@ropecess.eu')
    expect(mail.text).toContain('Company: Gradnje d.o.o.')
    expect(mail.text).toContain('Phone: +386 1 234 56 78')
    expect(mail.text).toContain('Facade inspection, Ljubljana, March.\nSecond line.')
  })

  test('the browser holds back a form with an empty required field', async ({ page }) => {
    await page.goto('/contact/')
    await page.getByLabel('Name').fill('No Email')
    await page.getByRole('button', { name: 'Send Inquiry' }).click()
    expect(await page.getByLabel('Email').evaluate((field) => field.validity.valueMissing)).toBe(true)
    await expect(page.locator('[data-note="sent"]')).toBeHidden()
  })

  test('a form sent the moment it is filled in still arrives, without an error in the console', async ({ page }) => {
    const problems = []
    page.on('console', (msg) => {
      if (['error', 'warning'].includes(msg.type())) problems.push(msg.text())
    })
    const name = unique('Hitra')
    await page.goto('/contact/')
    await page.getByLabel('Name').fill(name)
    await page.getByLabel('Email').fill('hitra@example.com')
    await page.getByLabel('Project details').fill('Sent at once.')
    await page.getByRole('button', { name: 'Send Inquiry' }).click()
    await expect(page.getByRole('button', { name: 'Sending …' })).toBeVisible()
    await expect(page.locator('[data-note="sent"]')).toBeVisible({ timeout: 10_000 })
    expect(outbox(name)).toHaveLength(1)
    expect(problems).toEqual([])
  })

  test('the Slovenian page labels the form in Slovenian', async ({ page }) => {
    test.skip(!has('/sl/contact/'), 'no Slovenian Contact page in this build')
    await page.goto('/sl/contact/')
    await expect(page.getByLabel('Ime in priimek')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Pošlji povpraševanje' })).toBeVisible()
    await expect(page.locator('form[data-inquiry] input[name="lang"]')).toHaveValue('sl')
  })
})

test.describe('the Space Net form', () => {
  test.skip(!has('/spacenet/'), 'the Space Net page is not in this build')

  test('sends a Space Net Inquiry from the page', async ({ page }) => {
    const name = unique('Maja Kos')
    await page.goto('/spacenet/')
    await page.getByRole('link', { name: 'Buy or rent' }).click()
    await page.getByLabel('Name').fill(name)
    await page.getByLabel('Email').fill('maja@example.com')
    await page.getByLabel('Your event or idea').fill('Festival in July, to rent.')
    await page.getByRole('button', { name: 'Send Inquiry' }).click()
    await expect(page.locator('[data-note="sent"]')).toBeVisible({ timeout: 10_000 })

    const [mail] = outbox(name)
    expect(mail.subject).toBe(`[Preview] New Space Net inquiry from ${name}`)
    expect(mail.text).not.toContain('Company:')
    expect(mail.text).toContain('Festival in July, to rent.')
  })
})

test.describe('the function', () => {
  const form = (name, more = {}) => ({
    kind: 'contact',
    lang: 'en',
    name,
    email: 'ana@example.com',
    message: 'A message long enough.',
    ...more,
  })

  test('issues a token and accepts an Inquiry only when the token is old enough', async ({ request }) => {
    const name = unique('Token')
    const { token } = await (await request.get(API, { headers: json })).json()
    const early = await request.post(API, { headers: json, form: form(name, { token }) })
    expect(early.status()).toBe(202)
    expect(await early.json()).toMatchObject({ ok: false, error: 'wait', token })
    expect(outbox(name)).toHaveLength(0)

    await new Promise((done) => setTimeout(done, TOKEN_AGE))
    const late = await request.post(API, { headers: json, form: form(name, { token }) })
    expect(await late.json()).toEqual({ ok: true })
    expect(outbox(name)).toHaveLength(1)
  })

  test('refuses a token it did not issue', async ({ request }) => {
    const name = unique('Forged')
    const response = await request.post(API, { headers: json, form: form(name, { token: 'abc.def' }) })
    expect(await response.json()).toMatchObject({ ok: false, error: 'wait' })
    expect(outbox(name)).toHaveLength(0)
  })

  test('names the fields that are missing or wrong', async ({ request }) => {
    const response = await request.post(API, {
      headers: json,
      form: form(unique('Invalid'), { email: 'not-an-address', message: '' }),
    })
    expect(response.status()).toBe(422)
    expect(await response.json()).toEqual({ ok: false, error: 'invalid', fields: ['email', 'message'] })
  })

  test('answers "sent" to a program that fills the hidden field, and sends nothing', async ({ request }) => {
    const name = unique('Robot')
    const response = await request.post(API, { headers: json, form: form(name, { reference: 'https://spam.example' }) })
    expect(await response.json()).toEqual({ ok: true })
    expect(outbox(name)).toHaveLength(0)
  })

  test('refuses a form posted from another site', async ({ request }) => {
    const response = await request.post(API, {
      headers: { ...json, Origin: 'https://elsewhere.example' },
      form: form(unique('Elsewhere')),
    })
    expect(response.status()).toBe(403)
  })

  test('keeps a name from adding lines to the email', async ({ request }) => {
    const name = unique('Lines')
    const { token } = await (await request.get(API, { headers: json })).json()
    await new Promise((done) => setTimeout(done, TOKEN_AGE))
    await request.post(API, { headers: json, form: form(`${name}\r\nBcc: someone@example.com`, { token }) })
    const [mail] = outbox(name)
    expect(mail.subject).not.toMatch(/[\r\n]/)
    expect(mail.subject).toContain(`${name} Bcc: someone@example.com`)
  })

  test('without scripts: a page to confirm, then back to the site', async ({ request }) => {
    const name = unique('Brez skriptov')
    const fields = form(name, { lang: 'sl', kind: 'spacenet', message: 'Festival, julij.' })
    const first = await request.post(API, { form: fields, maxRedirects: 0 })
    expect(first.status()).toBe(200)
    expect(first.headers()['content-security-policy']).toContain("default-src 'none'")
    const html = await first.text()
    expect(html).toContain('<html lang="sl">')
    expect(html).toContain('Preverite in pošljite povpraševanje')
    expect(html).toContain('Festival, julij.')
    const token = html.match(/name="token" value="([^"]+)"/)[1]
    expect(outbox(name)).toHaveLength(0)

    await new Promise((done) => setTimeout(done, TOKEN_AGE))
    const second = await request.post(API, { form: { ...fields, token }, maxRedirects: 0 })
    expect(second.status()).toBe(303)
    expect(second.headers().location).toBe('/sl/spacenet/#inquiry-sent')
    const [mail] = outbox(name)
    expect(mail.subject).toBe(`[Preview] New Space Net inquiry from ${name}`)
    expect(mail.text).toContain('Language: sl')
  })

  test('without scripts: the confirm page escapes what was entered', async ({ request }) => {
    const response = await request.post(API, {
      form: form('<script>alert(1)</script>', { message: '</textarea><img src=x>' }),
      maxRedirects: 0,
    })
    const html = await response.text()
    expect(html).not.toContain('<script>alert(1)</script>')
    expect(html).not.toContain('</textarea><img')
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;')
  })
})
