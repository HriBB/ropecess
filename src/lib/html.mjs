// Small helpers shared by the content files and the templates.

/** Every language the site is designed for. English lives at the root, Slovenian under /sl. */
export const LANGS = ['en', 'sl']
export const DEFAULT_LANG = 'en'

/** How social networks name each language. */
export const LOCALES = { en: 'en_GB', sl: 'sl_SI' }

/** A piece of text in both languages. Leave `sl` out until the Slovenian text is written. */
export const L = (en, sl) => ({ en, sl })

const isPair = (value) => value !== null && typeof value === 'object' && 'en' in value && !Array.isArray(value)

/**
 * The text of an L() pair in one language; plain strings pass through.
 * A page that asks for a language its text doesn't have fails the build, so a
 * missing translation can never reach the site as English or as "undefined".
 */
export function pick(value, lang) {
  if (!isPair(value)) return value
  const text = value[lang]
  if (text === undefined || text === null) {
    throw new Error(`pick: no "${lang}" text for "${String(value.en).slice(0, 60)}"`)
  }
  return text
}

/** Escape text for use as HTML text or inside a double-quoted attribute. */
export const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** Path of a page in a language: `/services/` in English, `/sl/services/` in Slovenian. */
export const localPath = (lang, path = '/') => (lang === DEFAULT_LANG ? path : `/${lang}${path}`)

/** Join class names, skipping the empty ones. */
export const cx = (...names) => names.filter(Boolean).join(' ')

/**
 * ` name="value"` for each attribute. undefined, null and false leave the
 * attribute out, `true` gives a bare one, and '' is kept (alt="" is meaningful).
 */
export const attrs = (map) =>
  Object.entries(map)
    .filter(([, value]) => value !== undefined && value !== null && value !== false)
    .map(([name, value]) => (value === true ? ` ${name}` : ` ${name}="${esc(value)}"`))
    .join('')
