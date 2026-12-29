// Browser-tab and home-screen icons. The design draws its icon as one small
// SVG (see pages/index.mjs); the build turns it into the two PNG files
// browsers ask for, under names that hold a hash of the drawing.
//
//   const urls = await iconFiles('icon', svg)     → { png, touch }
//   writeIcons(outDir)                             once, after the last page
import { createHash } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

import sharp from 'sharp'

/** file name → PNG bytes */
const files = new Map()

/**
 * The icon files of one SVG drawing (square, any viewBox, with an opaque
 * background: phones round the corners themselves).
 *   png     48 × 48, for the browser tab and search results
 *   touch   180 × 180, for a phone's home screen
 */
export async function iconFiles(name, svg) {
  const hash = createHash('sha256').update(svg).digest('hex').slice(0, 8)
  const render = async (size, suffix) => {
    const file = `${name}${suffix}.${hash}.png`
    if (!files.has(file)) {
      files.set(
        file,
        await sharp(Buffer.from(svg), { density: 600 })
          .resize(size, size)
          .png({ compressionLevel: 9, palette: true })
          .toBuffer(),
      )
    }
    return `/icons/${file}`
  }
  return { png: await render(48, ''), touch: await render(180, '-touch') }
}

export function writeIcons(outDir) {
  const target = path.join(outDir, 'icons')
  mkdirSync(target, { recursive: true })
  for (const [file, bytes] of files) writeFileSync(path.join(target, file), bytes)
}
