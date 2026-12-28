// Web fonts. A Template lists the faces it sets text in; the build cuts each
// one down to the characters the site uses, writes it as WOFF2 under a name
// that holds a hash of its content, and returns the CSS that loads it. Every
// face gets a fallback face: a system font resized to the same proportions,
// so text keeps its place when the web font arrives.
//
//   fonts: [
//     { family: 'Archivo', file: 'archivo.ttf', axes: { wdth: 100, wght: [400, 700] }, fallback: 'sans', preload: true },
//     { family: 'Archivo Condensed', file: 'archivo.ttf', axes: { wdth: 62, wght: 800 }, fallback: 'sans', preload: true },
//   ]
//
//   family     the name the stylesheet uses. The fallback face is "<family> fallback", so write:
//                font-family: "Archivo", "Archivo fallback", sans-serif
//   file       a master in assets/fonts/ (open-licence fonts; their licences are in assets/fonts/licences/)
//   axes       for a variable font, per axis: a number pins it, [min, max] keeps that range,
//              an axis left out keeps its whole range
//   weight     font-weight of the face, a number or "400 700". Default: what axes.wght says, else 400
//   style      'normal' (default) or 'italic'
//   fallback   'sans', 'serif' or 'mono': the system fonts the fallback face is drawn with
//   adjust     multiplies the fallback's size-adjust, to fine-tune it after measuring (default 1)
//   hinting    false drops the hinting instructions: smaller, for faces only used large (default true)
//   display    font-display (default 'swap')
//   preload    true when the first screen needs the face
//
//   const { css, preload } = await fontFaces(template.fonts)   per Template
//   writeFonts(outDir)                                          once, after the last page
import { createHash } from 'node:crypto'
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import arial from '@capsizecss/metrics/arial'
import arialBold from '@capsizecss/metrics/arial/700'
import courierNew from '@capsizecss/metrics/courierNew'
import courierNewBold from '@capsizecss/metrics/courierNew/700'
import georgia from '@capsizecss/metrics/georgia'
import georgiaBold from '@capsizecss/metrics/georgia/700'
import { fromBuffer } from '@capsizecss/unpack'
import subsetFont from 'subset-font'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..')
const fontsDir = path.join(root, 'assets/fonts')
const cacheDir = path.join(root, 'node_modules/.cache/ropecess-fonts')

/** Change to throw away every cached file, e.g. after changing how files are made. */
const VERSION = 'v3'

const range = (from, to) => String.fromCodePoint(...Array.from({ length: to - from + 1 }, (_, i) => from + i))

/**
 * Every character a page may set in a web font: English, Slovenian, and the
 * German, Dutch and French letters of names and places. A character outside
 * this list is drawn in the fallback font, so add it here when copy needs it.
 * Arrows and icons are not here on purpose: draw them as inline SVG.
 */
const GLYPHS = [
  range(0x20, 0x7e), // Basic Latin
  range(0xa0, 0xff), // Latin-1: ä ö ü ß é è ë ï, © · × ° § and the like
  'ČčĆćĐđŠšŽž',
  '–—‘’‚“”„…•‹›€−',
].join('')

/**
 * The system fonts a fallback face is drawn with, and the metrics of the one
 * the others resemble. `local()` takes a font's full name; the first one the
 * device has is used.
 */
const FALLBACKS = {
  sans: {
    regular: { metrics: arial, local: ['Arial', 'Roboto', 'Liberation Sans'] },
    bold: { metrics: arialBold, local: ['Arial Bold', 'Roboto Bold', 'Liberation Sans Bold'] },
  },
  serif: {
    regular: { metrics: georgia, local: ['Georgia', 'Noto Serif'] },
    bold: { metrics: georgiaBold, local: ['Georgia Bold', 'Noto Serif Bold'] },
  },
  mono: {
    regular: { metrics: courierNew, local: ['Courier New', 'Menlo', 'Droid Sans Mono'] },
    bold: { metrics: courierNewBold, local: ['Courier New Bold', 'Menlo Bold', 'Droid Sans Mono'] },
  },
}

/** file name → cached file, for writeFonts() */
const files = new Map()

const slug = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** { wdth: 62, wght: [400, 700] } → what subset-font takes. */
const variationAxes = (axes = {}) =>
  Object.fromEntries(
    Object.entries(axes).map(([tag, value]) => [tag, Array.isArray(value) ? { min: value[0], max: value[1] } : value]),
  )

function weightOf({ weight, axes = {} }) {
  if (weight !== undefined) return String(weight)
  if (Array.isArray(axes.wght)) return axes.wght.join(' ')
  return String(axes.wght ?? 400)
}

const percent = (value) => `${(value * 100).toFixed(2)}%`

/** Sum of a table as big-endian 32-bit words, as the font format checks it. */
function checksum(data) {
  let sum = 0
  for (let i = 0; i + 4 <= data.length; i += 4) sum = (sum + data.readUInt32BE(i)) >>> 0
  return sum
}

/**
 * The same font (TrueType in an sfnt wrapper) under internal names of its own.
 *
 * Two faces cut from one master keep the master's names, and macOS identifies
 * a font by its PostScript name: a page that loads both can then draw one in
 * place of the other, a headline in the text face. So every file gets a name
 * no other file has. The copyright and version lines stay as they were.
 */
function rename(sfnt, name) {
  const count = sfnt.readUInt16BE(4)
  const tables = Array.from({ length: count }, (_, i) => {
    const at = 12 + i * 16
    const offset = sfnt.readUInt32BE(at + 8)
    return { tag: sfnt.toString('latin1', at, at + 4), data: sfnt.subarray(offset, offset + sfnt.readUInt32BE(at + 12)) }
  })

  // The name table: keep copyright (0), version (5) and the font's own labels
  // (256 and up: its variation axes and their named weights), replace family (1),
  // style (2), unique id (3), full name (4) and PostScript name (6), and drop
  // the rest, which are other ways of saying the family's name.
  const names = tables.find((table) => table.tag === 'name')
  const old = names.data
  const strings = old.readUInt16BE(4)
  const kept = new Map()
  for (let i = 0; i < old.readUInt16BE(2); i++) {
    const at = 6 + i * 12
    const [platform, encoding, id] = [old.readUInt16BE(at), old.readUInt16BE(at + 2), old.readUInt16BE(at + 6)]
    // Windows, Unicode: the records every reader understands, already in UTF-16.
    if (platform === 3 && encoding === 1 && (id === 0 || id === 5 || id >= 256)) {
      const start = strings + old.readUInt16BE(at + 10)
      kept.set(id, old.subarray(start, start + old.readUInt16BE(at + 8)))
    }
  }
  const utf16 = (text) => Buffer.from(text, 'utf16le').swap16()
  const records = [
    ...kept,
    [1, utf16(name)],
    [2, utf16('Regular')],
    [3, utf16(name)],
    [4, utf16(name)],
    [6, utf16(name.replace(/[^A-Za-z0-9]+/g, '-'))],
  ].sort((a, b) => a[0] - b[0])
  const head = Buffer.alloc(6 + records.length * 12)
  head.writeUInt16BE(0, 0)
  head.writeUInt16BE(records.length, 2)
  head.writeUInt16BE(head.length, 4)
  let at = 0
  records.forEach(([id, text], i) => {
    const record = 6 + i * 12
    head.writeUInt16BE(3, record) // Windows
    head.writeUInt16BE(1, record + 2) // Unicode
    head.writeUInt16BE(0x409, record + 4) // English
    head.writeUInt16BE(id, record + 6)
    head.writeUInt16BE(text.length, record + 8)
    head.writeUInt16BE(at, record + 10)
    at += text.length
  })
  names.data = Buffer.concat([head, ...records.map(([, text]) => text)])

  // Put the file together again: directory, then every table on a 4-byte boundary.
  const directory = Buffer.alloc(12 + count * 16)
  sfnt.copy(directory, 0, 0, 12)
  const padded = tables.map(({ tag, data }) => {
    const body = Buffer.alloc(Math.ceil(data.length / 4) * 4)
    data.copy(body)
    // The font's own checksum field counts as zero while sums are taken.
    if (tag === 'head') body.writeUInt32BE(0, 8)
    return body
  })
  let offset = directory.length
  tables.forEach(({ tag, data }, i) => {
    const record = 12 + i * 16
    directory.write(tag, record, 'latin1')
    directory.writeUInt32BE(checksum(padded[i]), record + 4)
    directory.writeUInt32BE(offset, record + 8)
    directory.writeUInt32BE(data.length, record + 12)
    offset += padded[i].length
  })
  const file = Buffer.concat([directory, ...padded])
  const headAt = directory.readUInt32BE(12 + tables.findIndex((table) => table.tag === 'head') * 16 + 8)
  file.writeUInt32BE((0xb1b0afba - checksum(file)) >>> 0, headAt + 8)
  return file
}

/** The subset WOFF2 of one face and its metrics, made once and then kept in the cache. */
async function cut(face) {
  const master = readFileSync(path.join(fontsDir, face.file))
  const options = {
    variationAxes: variationAxes(face.axes),
    ...(face.hinting === false && { noHinting: true }),
  }
  const key = createHash('sha1')
    .update(master)
    .update(JSON.stringify([options, GLYPHS, VERSION]))
    .digest('hex')
  const woff2File = path.join(cacheDir, `${key}.woff2`)
  const metricsFile = path.join(cacheDir, `${key}.json`)
  if (!existsSync(woff2File) || !existsSync(metricsFile)) {
    mkdirSync(cacheDir, { recursive: true })
    // Cut and instanced first, renamed, then packed: the second pass only converts.
    const sfnt = rename(await subsetFont(master, GLYPHS, { ...options, targetFormat: 'sfnt' }), `Web ${key.slice(0, 8)}`)
    const woff2 = await subsetFont(sfnt, GLYPHS, {
      ...(face.hinting === false && { noHinting: true }),
      targetFormat: 'woff2',
    })
    const { ascent, descent, lineGap, unitsPerEm, xWidthAvg } = await fromBuffer(sfnt)
    // Written under another name first, so a build that is stopped half-way leaves no broken file behind.
    const partial = `.${process.pid}.tmp`
    writeFileSync(woff2File + partial, woff2)
    renameSync(woff2File + partial, woff2File)
    writeFileSync(metricsFile + partial, JSON.stringify({ ascent, descent, lineGap, unitsPerEm, xWidthAvg }))
    renameSync(metricsFile + partial, metricsFile)
  }
  return {
    file: woff2File,
    hash: key.slice(0, 8),
    metrics: JSON.parse(readFileSync(metricsFile, 'utf8')),
  }
}

/**
 * The CSS of a Template's font faces and the URLs to preload.
 * Returns { css, preload: ['/fonts/…woff2'], kB } where kB is the weight of all the faces together.
 */
export async function fontFaces(faces = []) {
  const rules = []
  const preload = []
  let bytes = 0
  for (const face of faces) {
    if (!face.family || !face.file) throw new Error('fonts: every face needs a family and a file')
    const kind = FALLBACKS[face.fallback]
    if (!kind) throw new Error(`fonts: "${face.family}" needs fallback: 'sans', 'serif' or 'mono'`)
    const { file, hash, metrics } = await cut(face)
    const weight = weightOf(face)
    const style = face.style ?? 'normal'
    const name = `${slug(face.family)}-${slug(weight)}${style === 'italic' ? '-italic' : ''}.${hash}.woff2`
    files.set(name, file)
    bytes += readFileSync(file).length
    const url = `/fonts/${name}`
    if (face.preload) preload.push(url)
    const descriptors = `font-weight:${weight};font-style:${style}`
    rules.push(
      `@font-face{font-family:"${face.family}";src:url(${url}) format("woff2");${descriptors};font-display:${face.display ?? 'swap'}}`,
    )

    // A heavy face falls back to the system font's bold, a lighter one or a range to its regular.
    const system = !weight.includes(' ') && Number(weight) >= 600 ? kind.bold : kind.regular
    const sizeAdjust =
      (metrics.xWidthAvg / metrics.unitsPerEm / (system.metrics.xWidthAvg / system.metrics.unitsPerEm)) *
      (face.adjust ?? 1)
    const em = metrics.unitsPerEm * sizeAdjust
    rules.push(
      `@font-face{font-family:"${face.family} fallback";src:${system.local.map((n) => `local("${n}")`).join(',')};${descriptors};` +
        `size-adjust:${percent(sizeAdjust)};ascent-override:${percent(metrics.ascent / em)};` +
        `descent-override:${percent(Math.abs(metrics.descent) / em)};line-gap-override:${percent(metrics.lineGap / em)}}`,
    )
  }
  return { css: rules.join(''), preload, kB: bytes / 1024 }
}

/** Copy every font file the Templates asked for into `outDir`/fonts. */
export function writeFonts(outDir) {
  if (!files.size) return 0
  const target = path.join(outDir, 'fonts')
  mkdirSync(target, { recursive: true })
  for (const [name, file] of files) copyFileSync(file, path.join(target, name))
  return files.size
}
