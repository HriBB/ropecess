// Responsive pictures. Templates ask for a photo by key, at the shape and
// widths the layout draws it; the build then makes exactly those WebP files.
//
//   await loadPhotos()                       once, before any page is rendered
//   img('arena-rigger', { alt, sizes, ratio: '4/5' })   while rendering
//   await placeholderCss(body)               once per page, for its stylesheet
//   await writeImages(outDir)                once, after the last page
//
// The masters are assets/photos/<key>.jpg (see scripts/import-photos.mjs).
// A file name holds a hash of everything that shapes the file (the master,
// the crop, the width, the encoder settings), so /img/* can be cached for a
// year: a changed picture gets a new name. The same hash keys the cache in
// node_modules/.cache, which Netlify keeps between builds.
import { createHash } from 'node:crypto'
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

import { attrs } from './html.mjs'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..')
const photosDir = path.join(root, 'assets/photos')
const cacheDir = path.join(root, 'node_modules/.cache/ropecess-img')

/** Change to throw away every cached file, e.g. after changing how files are encoded. */
const ENCODER = 'webp-e5-v1'
const DEFAULT_WIDTHS = [480, 800, 1200, 1600]
/** WebP quality unless a picture asks for another: lower only where a scrim or text lies over the photo. */
const DEFAULT_QUALITY = 76
/** A placeholder's longer side in pixels and its WebP quality: 92 to 180 bytes of base64 each, most near 130. */
const PLACEHOLDER = { size: 16, quality: 30 }

/** key → { file, width, height, hash } */
const photos = new Map()
/** file name → what to make */
const jobs = new Map()
/** class name → the placeholders behind it: [{ media, name, job }], the one without `media` first */
const placeholders = new Map()

export async function loadPhotos() {
  photos.clear()
  jobs.clear()
  placeholders.clear()
  const files = readdirSync(photosDir).filter((name) => name.endsWith('.jpg'))
  await Promise.all(
    files.map(async (name) => {
      const file = path.join(photosDir, name)
      const { width, height } = await sharp(file).metadata()
      const hash = createHash('sha1').update(readFileSync(file)).digest('hex')
      photos.set(name.slice(0, -4), { file, width, height, hash })
    }),
  )
  return photos.size
}

function photo(key) {
  const found = photos.get(key)
  if (!found) throw new Error(`images: no photo "${key}" in assets/photos/ (was loadPhotos() awaited?)`)
  return found
}

/** "4/5" → 0.8 */
function parseRatio(ratio) {
  const match = /^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(ratio)
  if (!match) throw new Error(`images: ratio must look like "4/5", got "${ratio}"`)
  return Number(match[1]) / Number(match[2])
}

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

/**
 * The largest box of the wanted shape inside the master, placed so the focus
 * point (fractions of width and height, default the centre) stays as near to
 * the middle of the box as the edges allow.
 */
function cropBox({ width: W, height: H }, ratio, [fx, fy] = [0.5, 0.5]) {
  if (!ratio) return { left: 0, top: 0, width: W, height: H }
  const shape = parseRatio(ratio)
  let width = W
  let height = Math.round(W / shape)
  if (height > H) {
    height = H
    width = Math.round(H * shape)
  }
  return {
    left: clamp(Math.round(fx * W - width / 2), 0, W - width),
    top: clamp(Math.round(fy * H - height / 2), 0, H - height),
    width,
    height,
  }
}

/** The wanted widths the crop can fill without being enlarged, ending with the widest it can give. */
function fitWidths(widths, cropWidth) {
  const wanted = [...widths].sort((a, b) => a - b)
  const fit = wanted.filter((w) => w < cropWidth)
  fit.push(Math.min(wanted.at(-1), cropWidth))
  return [...new Set(fit)]
}

/**
 * The files of one photo at one shape: [{ url, width, height }], narrowest first.
 * Asking for them is what puts them on the list writeImages() works through.
 */
export function variants(key, { ratio, focus, widths = DEFAULT_WIDTHS, quality = DEFAULT_QUALITY } = {}) {
  const master = photo(key)
  const crop = cropBox(master, ratio, focus)
  const shape = ratio ? `-${ratio.replace('/', 'x')}` : ''
  return fitWidths(widths, crop.width).map((width) => {
    const height = Math.round((width * crop.height) / crop.width)
    const hash = createHash('sha1')
      .update([master.hash, crop.left, crop.top, crop.width, crop.height, width, quality, ENCODER].join('|'))
      .digest('hex')
      .slice(0, 8)
    const name = `${key}${shape}-${width}.${hash}.webp`
    jobs.set(name, { file: master.file, crop, width, height, quality })
    return { url: `/img/${name}`, width, height }
  })
}

const shortHash = (parts) => createHash('sha1').update(parts.join('|')).digest('hex').slice(0, 8)

/**
 * The class that puts a tiny, blurred copy of a photo behind it until its file
 * has loaded. Asking for it is what lets placeholderCss() write its rule.
 * `sources` are those of picture(), whose crops have placeholders of their own.
 */
function placeholderClass(key, { ratio, focus, sources = [] }) {
  const master = photo(key)
  const copy = ({ media, ratio, focus }) => {
    const crop = cropBox(master, ratio, focus)
    const scale = PLACEHOLDER.size / Math.max(crop.width, crop.height)
    const width = Math.max(1, Math.round(crop.width * scale))
    const height = Math.max(1, Math.round(crop.height * scale))
    const { quality } = PLACEHOLDER
    const hash = shortHash([master.hash, crop.left, crop.top, crop.width, crop.height, width, quality, ENCODER])
    return { media, hash, name: `lq-${hash}.webp`, job: { file: master.file, crop, width, height, quality } }
  }
  // The browser takes the first source that matches, but the last rule that does: so the sources go in reverse.
  const copies = [{ ratio, focus }, ...sources.toReversed()].map(copy)
  const name = `lq-${copies.length === 1 ? copies[0].hash : shortHash(copies.flatMap(({ media, hash }) => [media, hash]))}`
  placeholders.set(name, copies)
  return name
}

/**
 * The rules for the placeholders a rendered page uses, to add to its
 * stylesheet. Rendering only names the classes, since a template cannot wait
 * for sharp; the pictures are made here, between rendering and writing a page.
 */
export async function placeholderCss(body) {
  const used = new Set(body.match(/\blq-[0-9a-f]{8}\b/g))
  const rules = []
  for (const name of used) {
    for (const copy of placeholders.get(name) ?? []) {
      const { file } = await encode(copy.name, copy.job)
      const rule = `.${name}{background-image:url(data:image/webp;base64,${readFileSync(file, 'base64')})}`
      rules.push(copy.media ? `@media ${copy.media}{${rule}}` : rule)
    }
  }
  return rules.join('')
}

const srcset = (files) => files.map((f) => `${f.url} ${f.width}w`).join(', ')

/** URL of one file of a photo, at the widest width up to `width`. For meta tags and structured data. */
export function imageUrl(key, { ratio, focus, width = 1200 } = {}) {
  return variants(key, { ratio, focus, widths: [width] }).at(-1)
}

/**
 * A responsive <img>.
 *   alt     required; '' for a picture that only decorates
 *   sizes   how wide the layout draws it, e.g. "(min-width: 1024px) 50vw, 100vw"
 *   ratio   crop to this shape, e.g. "4/5"; leave out for the photo's own shape
 *   focus   [x, y] fractions the crop keeps in view
 *   quality WebP quality, for a photo that lies under a scrim or text (default 76)
 *   eager   true for the one picture that is the page's largest above the fold
 *   priority   false keeps an eager picture from claiming high priority, for one
 *              that is above the fold only on some screens (default: as eager)
 *   placeholder   false leaves out the blurred copy that shows while the photo loads
 *   sources    only from picture(): the crops that need a placeholder too
 * width and height are always set, so the page never shifts while it loads.
 */
export function img(
  key,
  {
    alt,
    sizes = '100vw',
    ratio,
    focus,
    widths,
    quality,
    eager = false,
    priority = eager,
    placeholder = true,
    sources,
    cls,
  } = {},
) {
  if (alt === undefined) throw new Error(`images: photo "${key}" needs an alt text ('' if it only decorates)`)
  const files = variants(key, { ratio, focus, widths, quality })
  const largest = files.at(-1)
  // The fallback src is a middle width: fine on any screen that ignores srcset.
  const fallback = files[Math.floor((files.length - 1) / 2)]
  return `<img${attrs({
    src: fallback.url,
    srcset: srcset(files),
    sizes,
    width: largest.width,
    height: largest.height,
    alt,
    class: [placeholder && placeholderClass(key, { ratio, focus, sources }), cls].filter(Boolean).join(' ') || undefined,
    fetchpriority: priority ? 'high' : undefined,
    loading: eager ? undefined : 'lazy',
    decoding: eager ? undefined : 'async',
  })}>`
}

/**
 * A <picture> that changes shape with the screen (a tall crop on phones, a
 * wide one on desktops). `sources` are tried in order; the options of img()
 * describe the picture used when none matches.
 *   sources: [{ media: '(min-width: 1024px)', ratio: '16/9', sizes: '100vw' }]
 */
export function picture(key, { sources = [], ...fallback }) {
  const tags = sources.map(({ media, ratio, focus, widths, quality, sizes = '100vw' }) => {
    const files = variants(key, { ratio, focus, widths, quality })
    const largest = files.at(-1)
    return `<source${attrs({ media, srcset: srcset(files), sizes, width: largest.width, height: largest.height })}>`
  })
  return `<picture>${tags.join('')}${img(key, { ...fallback, sources })}</picture>`
}

/**
 * <link rel="preload"> tags for the picture img() or picture() draws with the
 * same options, so the browser starts on it before it has read the <body>.
 */
export function preloadLinks(key, { sources = [], sizes = '100vw', ratio, focus, widths, quality } = {}) {
  const link = (media, options, sizesValue) =>
    `<link${attrs({
      rel: 'preload',
      as: 'image',
      imagesrcset: srcset(variants(key, options)),
      imagesizes: sizesValue,
      media,
      fetchpriority: 'high',
    })}>`
  // A source applies only where no earlier source matched; the fallback where none did.
  // Each `media` must be one bracketed condition, e.g. "(min-width: 1024px)".
  const not = (media) => `(not ${media})`
  const links = sources.map((source, i) =>
    link(
      [...sources.slice(0, i).map((earlier) => not(earlier.media)), source.media].join(' and '),
      source,
      source.sizes ?? '100vw',
    ),
  )
  links.push(
    link(sources.map((source) => not(source.media)).join(' and ') || undefined, { ratio, focus, widths, quality }, sizes),
  )
  return links
}

/** Make one file in the cache, unless it is there. Returns its path and whether it was new. */
async function encode(name, { file, crop, width, height, quality }) {
  const cached = path.join(cacheDir, name)
  if (existsSync(cached)) return { file: cached, made: false }
  mkdirSync(cacheDir, { recursive: true })
  // Written under another name first, so a build that is stopped half-way leaves no broken file behind.
  const partial = `${cached}.${process.pid}.tmp`
  await sharp(file)
    .extract(crop)
    .resize(width, height)
    .webp({ quality, effort: 5, smartSubsample: true })
    .toFile(partial)
  renameSync(partial, cached)
  return { file: cached, made: true }
}

/** Make every file the pages asked for into `outDir`/img. Returns how many there are and how many were new. */
export async function writeImages(outDir) {
  const target = path.join(outDir, 'img')
  mkdirSync(target, { recursive: true })
  const todo = [...jobs]
  let made = 0
  const worker = async () => {
    for (let next = todo.pop(); next; next = todo.pop()) {
      const [name, job] = next
      const encoded = await encode(name, job)
      if (encoded.made) made++
      copyFileSync(encoded.file, path.join(target, name))
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker))
  return { total: jobs.size, made }
}
