// Small pieces every page of this Template is assembled from: labels, buttons,
// numbered figures and spec tables.
import { photo } from '../../content/photos.mjs'
import { attrs, cx, esc, pick } from '../../lib/html.mjs'
import { img, picture } from '../../lib/images.mjs'
import { captions, text } from './text.mjs'

/** Escaped text of an L() pair in the page's language. */
export const t = (value, lang) => esc(pick(value, lang))

/**
 * A headline with each sentence in a box of its own, so a line breaks
 * between two sentences before it breaks inside one.
 */
export const sentences = (value, lang) => {
  const parts = pick(value, lang).split(/(?<=[.!?])\s+/)
  if (parts.length < 2) return esc(parts[0])
  return parts.map((part) => `<span class="inline-block">${esc(part)}</span>`).join(' ')
}

/** 3 → "03" */
export const two = (n) => String(n).padStart(2, '0')

/** A page's own figure numbers: 01, 02, … in the order the figures are drawn. */
export const counter = () => {
  let n = 0
  return () => two(++n)
}

/** "the Netherlands" → "The Netherlands", for a name that stands alone in a table cell. */
export const capital = (value) => value.charAt(0).toUpperCase() + value.slice(1)

const svg = (cls, path) =>
  `<svg class="${cls}" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${path}</svg>`

export const arrow = svg('arrow', '<path d="M2 8h11M9 3.5 13.5 8 9 12.5"/>')
export const arrowDown = svg('arrow-down', '<path d="M8 2v11M3.5 9 8 13.5 12.5 9"/>')
export const bars = svg('', '<path d="M2 4.5h12M2 8h12M2 11.5h12"/>')
export const cross = svg('', '<path d="m3.5 3.5 9 9m0-9-9 9"/>')

/** The small square that stands before the wordmark and before a label that has no letter. */
export const square = '<span class="sq" aria-hidden="true"></span>'

/** A mono label, optionally led by a letter or number in an ink chip, or by the yellow square. */
export const label = (content, { chip, sq = false, cls, tag = 'p', id } = {}) =>
  `<${tag}${attrs({ class: cx('label', cls), id })}>${chip ? `<span class="chip">${esc(chip)}</span>` : ''}${sq ? square : ''}${content}</${tag}>`

/** A button-shaped link. kind: 'ink' (filled) or 'paper' (outlined on white). */
export const button = (href, content, { kind = 'ink', cls, icon = arrow } = {}) =>
  `<a${attrs({ class: cx('btn', `btn-${kind}`, cls), href })}>${content}${icon}</a>`

/** An <img> of a catalogued photo, with its alt text and focus point. */
export const shot = (lang, key, options = {}) => {
  const entry = photo(key)
  return img(key, { alt: pick(entry.alt, lang), focus: entry.focus, ...options })
}

/**
 * A photo framed as a numbered figure with a mono caption.
 *   no        the figure's number on this page, from counter()
 *   sources   as for picture(): other crops by screen width
 *   cls       classes of the <figure>;  frame: classes of the box around the picture
 * The other options are img()'s.
 */
export function figure(lang, key, { no, cls, frame, sources, ...options }) {
  const entry = photo(key)
  if (!captions[key]) throw new Error(`datum: photo "${key}" has no caption in text.mjs`)
  const withFocus = { alt: pick(entry.alt, lang), focus: entry.focus, ...options }
  const image = sources
    ? picture(key, { sources: sources.map((source) => ({ focus: entry.focus, ...source })), ...withFocus })
    : img(key, withFocus)
  return `<figure${attrs({ class: cx('fig', cls) })}>
<div${attrs({ class: cx('fig-frame', frame) })}>${image}</div>
<figcaption class="fig-cap"><span class="fig-no">${t(text.figure, lang)} ${no}</span><span>${t(captions[key], lang)}</span></figcaption>
</figure>`
}

/**
 * A spec table: rows of a term and its value, as a definition list.
 *   rows   [[term, value]], both already HTML
 */
export const spec = (rows, { cls } = {}) =>
  `<dl${attrs({ class: cx('spec', cls) })}>${rows.map(([term, value]) => `<div><dt>${term}</dt><dd>${value}</dd></div>`).join('')}</dl>`

/**
 * The head of a homepage section: a label row with the section's letter, then
 * the title and, beside it, the lead paragraph.
 */
export const sectionHead = ({ id, letter, eyebrow, title, lead }) =>
  `<div class="sec-head">
${label(eyebrow, { chip: letter })}
<div class="grid gap-y-4 pt-8 lg:grid-cols-12 lg:pt-10">
<h2 id="${id}" class="h2 lg:col-span-7 lg:pr-14">${title}</h2>
${lead ? `<p class="lead lg:col-span-5 lg:self-end">${lead}</p>` : ''}
</div>
</div>`
