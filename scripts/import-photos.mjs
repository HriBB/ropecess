// Turns an original photo into a master in assets/photos/, the only place the
// build reads pictures from (src/lib/images.mjs).
//
//   node scripts/import-photos.mjs                 import masters that are missing
//   node scripts/import-photos.mjs --force         re-import every master whose original is here
//   node scripts/import-photos.mjs --force <key>   re-import the named masters only
//
// A master is the upright picture, at most 2000 px on its long side, as a JPEG
// with no metadata: phone photos carry GPS coordinates, and those stay out of
// the repo and off the site. The originals stay where they are: the owner's
// folder files/ (not in git) and, for the pictures of the old site, git history.
//
// To add a photo: add a line to PHOTOS and run the script. Phone .heic files
// need ImageMagick (`magick`) on the PATH.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'assets/photos')
const LONG_SIDE = 2000

const owner = 'files/SLIKE Spletna stran'
const all = `${owner}/Fotke/Vse fotke`
const stage = `${owner}/stagebuilding`
// The old site's own pictures: in git history before the static rebuild.
const legacy = 'app/images'

/**
 * [key, original, options]. `crop` cuts a part out of the upright picture,
 * as fractions of its width and height: { left, top, width, height }.
 *
 * A master never shows another company's name or logo (crane hire, lift
 * rental) or a festival's stage artwork: such a photo is left out, or cropped
 * until the name is gone. Check a new photo at full size before adding it.
 */
const PHOTOS = [
  // Industrial rope access, high-bay warehouses, steel construction
  ['racking-technician', `${all}/IMG_20211018_155647.jpg`],
  ['racking-interior', `${all}/IMG_20211018_155643.jpg`],
  ['beam-blue-sky', `${all}/IMG_20211008_134658.jpg`],
  ['racking-sunrise', `${all}/IMG_20211028_082904.jpg`],
  ['racking-aisle-dawn', `${all}/IMG_20211030_072742.jpg`],
  ['steel-climb', `${all}/IMG_20211008_153124.jpg`],
  ['steel-climb-reach', `${all}/IMG_20211008_153119.jpg`],
  ['beam-sunset', `${all}/IMG_20211010_111640.jpg`],
  // The same picture, closer to the technician, for the homepage hero.
  ['beam-sunset-close', `${all}/IMG_20211010_111640.jpg`, { crop: { left: 0, top: 0.115, width: 0.8, height: 0.8 } }],
  ['steel-rigger-low-angle', `${all}/IMG-20211030-WA0014.jpg`],
  ['racking-hi-vis', `${all}/IMG_20211111_164336.jpg`],
  ['racking-top-down', `${all}/IMG_20200605_174046.jpg`],
  ['racking-pair', `${all}/IMG-20211017-WA0030.jpg`],
  ['rack-tower-crane', `${all}/IMG_20200711_072946.jpg`],
  ['warehouse-structure', `${all}/IMG_20211020_094549.jpg`],
  ['steel-beam-pair', `${all}/IMG_20211008_131450_1.jpg`],
  // Without the left edge: the lift basket there carries a rental company's name.
  ['steel-frame-crew', `${all}/IMG_20200615_114318.jpg`, { crop: { left: 0.265, top: 0.14, width: 0.735, height: 0.75 } }],
  ['steel-frame-technician', `${all}/IMG_20211006_124328.jpg`],
  ['lattice-tower', `${owner}/20240131_114530.jpg`],
  ['lattice-tower-climb', `${owner}/20240131_114507.jpg`],

  // Photovoltaic module installation
  ['pv-array', `${all}/IMG_20220224_171116.jpg`],
  ['pv-flat-roof', `${owner}/IMG_20221111_162914.jpg`],
  ['pv-roof-road', `${owner}/IMG_20220216_172149~2.jpg`],

  // Rigging in venues and arenas
  ['arena-rigger', `${owner}/20241209_092708.heic`],
  ['arena-floor', `${owner}/20241116_100625.heic`],
  ['arena-grid', `${owner}/IMG_20221126_094819.jpg`],
  ['arena-truss-rigger', `${owner}/20241209_094140.heic`],
  ['hoist-control', `${owner}/20240827_120859.heic`],
  ['arena-overview', `${owner}/20240825_142530.heic`],

  // Stage building
  // The left part only: the crane on the right carries its owner's name, and a festival emblem stands beside it.
  ['stage-arch-cranes', `${owner}/20230810_150437.jpg`, { crop: { left: 0, top: 0, width: 0.7, height: 1 } }],
  ['stage-arch', `${stage}/20230824_083649.jpg`],
  // The upper part only: the boom of the lift below carries a rental company's name.
  ['stage-roof-truss', `${owner}/IMG-20220624-WA0004.jpg`, { crop: { left: 0, top: 0, width: 1, height: 0.62 } }],
  ['stage-technician', `${owner}/20240629_071815.jpg`],
  ['stage-technician-portrait', `${owner}/IMG_20240702_003535_896.jpg`],
  ['stage-riggers-sky', `${stage}/IMG-20230808-WA0002.jpg`],
  ['stage-truss-hi-vis', `${owner}/20240610_112956.jpg`],
  ['truss-node-rigger', `${owner}/20230808_114847.jpg`],

  // Facades
  ['facade-descent', `${owner}/20241001_095754.heic`],
  ['rope-descender-facade', `${owner}/20241001_095737.heic`],

  // Rock cleaning, slope anchoring, rockfall netting
  ['rockfall-mesh', `${owner}/20241105_164329.heic`],
  ['rock-face-road', `${all}/20230413_091814.jpg`],
  ['rock-face-team', `${all}/20230413_122900.jpg`],
  ['rockfall-barrier', `${owner}/20241204_113656.heic`],
  ['rockfall-barrier-road', `${owner}/20241204_113649.heic`],
  ['rockfall-slope', `${owner}/20241204_113717.heic`],
  ['rock-drilling', `${owner}/20231103_104205.jpg`],
  ['rock-anchor', `${owner}/20231104_140017.jpg`],
  ['rock-anchor-level', `${all}/IMG_20221012_092737_1.jpg`],
  ['rock-drill-rig', `${all}/IMG_20221007_145312.jpg`],
  ['rope-descender-rock', `${all}/IMG_20221007_145327.jpg`],

  // Hydro-blasting
  // Without the right edge: the technician's sleeve there carries another firm's name.
  ['hydro-blasting', `${owner}/20240923_132552.heic`, { crop: { left: 0, top: 0, width: 0.79, height: 1 } }],
  ['hydro-blasting-mist', `${owner}/20240923_115640.heic`],
  ['hydro-nozzle', `${owner}/20240923_115633.heic`],
  ['headframe', `${owner}/20240925_162328.heic`],

  // How we work
  // The drawing in gloved hands against the trusses; the two faces above it are left out.
  ['work-plan-drawing', `${all}/IMG_20220613_105123.jpg`, { crop: { left: 0.08, top: 0.46, width: 0.665, height: 0.54 } }],
  ['rope-descender-roof', `${owner}/20230124_120623.jpg`],
  ['rope-anchors', `${all}/20230417_133155.jpg`],

  // Professional Height Cleaning: the old site's set, under the old site's numbers.
  // Left out: 01 and 09 (the name of the bank on the building), 04 (a car dealer's
  // signs right under the technician) and 11 (a DIY chain's bucket and a lettered lorry).
  ['height-cleaning-banner', `${legacy}/height-cleaning/banner.jpg`],
  ...['00', '02', '03', '05', '06', '07', '08', '10', '12', '13', '14'].map((n) => [
    `height-cleaning-${n}`,
    `${legacy}/height-cleaning/height-cleaning-${n}.jpg`,
  ]),

  // Space Net: the old site's set, for its own page
  ['spacenet-big-triangle', `${legacy}/spacenet/big-triangle-spacenet.jpg`],
  ['spacenet-chillout-festival', `${legacy}/spacenet/spacenet-chillout-festival.jpg`],
  ['spacenet-chillout-from-above', `${legacy}/spacenet/spacenet-chillout-from-above.jpg`],
  ['spacenet-chillout-from-below', `${legacy}/spacenet/spacenet-chillout-from-below.jpg`],
  ['spacenet-making-of', `${legacy}/spacenet/spacenet-making-of.jpg`],
  ['spacenet-making-of-01', `${legacy}/spacenet/spacenet-making-of-01.jpg`],
  ['spacenet-making-of-02', `${legacy}/spacenet/spacenet-making-of-02.jpg`],
  ['spacenet-making-of-03', `${legacy}/spacenet/spacenet-making-of-03.jpg`],
  ['spacenet-making-of-04', `${legacy}/spacenet/spacenet-making-of-04.jpg`],
  ['spacenet-neon-glow', `${legacy}/spacenet/spacenet-neon-glow.jpg`],
  ['spacenet-neon-glow-blurry', `${legacy}/spacenet/spacenet-neon-glow-blurry.jpg`],
  ['spacenet-neon-glow-closeup', `${legacy}/spacenet/spacenet-neon-glow-closeup.jpeg`],
  ['spacenet-neon-glow-next', `${legacy}/spacenet/spacenet-neon-glow-next.jpeg`],
  ['spacenet-no-jumping', `${legacy}/spacenet/spacenet-no-jumping.jpg`],
  ['spacenet-two-at-night', `${legacy}/spacenet/two-spacenets-at-night-glow.jpg`],
]

const args = process.argv.slice(2)
const force = args.includes('--force')
const only = args.filter((arg) => !arg.startsWith('--'))
mkdirSync(outDir, { recursive: true })

const keys = PHOTOS.map(([key]) => key)
const repeated = keys.filter((key, i) => keys.indexOf(key) !== i)
if (repeated.length) throw new Error(`import-photos: key used twice: ${repeated.join(', ')}`)
const unknown = only.filter((key) => !keys.includes(key))
if (unknown.length) throw new Error(`import-photos: no such key in PHOTOS: ${unknown.join(', ')}`)

/** sharp cannot read phone .heic files, so ImageMagick turns them into a PNG first. */
function readable(source) {
  if (path.extname(source).toLowerCase() !== '.heic') return { file: source, cleanup: () => {} }
  const file = path.join(tmpdir(), `ropecess-photo-${process.pid}-${path.basename(source)}.png`)
  // stdio 'pipe' keeps ImageMagick's harmless metadata warnings out of the output; a failure still throws.
  execFileSync('magick', [`${source}[0]`, '-auto-orient', file], { stdio: 'pipe' })
  return { file, cleanup: () => rmSync(file, { force: true }) }
}

async function importPhoto(key, original, { crop } = {}) {
  const { file, cleanup } = readable(path.join(root, original))
  try {
    // Turn the picture upright first, so a crop is measured on what a person sees.
    const upright = await sharp(file).rotate().toBuffer({ resolveWithObject: true })
    let image = sharp(upright.data)
    if (crop) {
      const { width, height } = upright.info
      image = image.extract({
        left: Math.round(crop.left * width),
        top: Math.round(crop.top * height),
        width: Math.round(crop.width * width),
        height: Math.round(crop.height * height),
      })
    }
    const { width, height } = await image
      .resize({ width: LONG_SIDE, height: LONG_SIDE, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(outDir, `${key}.jpg`))
    return `${width}x${height}`
  } finally {
    cleanup()
  }
}

let imported = 0
const missing = []
for (const [key, original, options] of PHOTOS) {
  if (only.length && !only.includes(key)) continue
  const master = path.join(outDir, `${key}.jpg`)
  if (existsSync(master) && !force) continue
  if (!existsSync(path.join(root, original))) {
    if (!existsSync(master)) missing.push(`${key} (${original})`)
    continue
  }
  console.log(`${key}.jpg  ${await importPhoto(key, original, options)}`)
  imported++
}

console.log(`Imported ${imported} of ${PHOTOS.length} masters into assets/photos/.`)
if (missing.length) {
  console.error(`No master and no original for:\n  ${missing.join('\n  ')}`)
  process.exitCode = 1
}
