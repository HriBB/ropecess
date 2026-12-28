// Serves dist/ the way Netlify will: with the response headers from
// dist/_headers (so the Content-Security-Policy is enforced locally too),
// compressed text, and dist/404.html for addresses that do not exist.
//
//   node scripts/serve.mjs [port]
import { existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { brotliCompressSync, constants, gzipSync } from 'node:zlib'

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', process.env.OUT_DIR || 'dist')
const port = Number(process.argv[2] || process.env.PORT || 4310)
const host = process.env.HOST || '127.0.0.1'

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}
const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.webmanifest', '.xml', '.txt', '.svg'])

/**
 * The rules of a Netlify _headers file: [{ test, headers }]. A path may end
 * in *, which matches anything from there on. Read on every request, so a
 * rebuild takes effect without restarting the server.
 */
function headerRules() {
  const file = path.join(dist, '_headers')
  if (!existsSync(file)) return []
  const rules = []
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue
    if (!/^\s/.test(line)) {
      const pattern = line.trim()
      const prefix = pattern.endsWith('*') ? pattern.slice(0, -1) : null
      rules.push({ test: (p) => (prefix === null ? p === pattern : p.startsWith(prefix)), headers: [] })
    } else if (rules.length) {
      const colon = line.indexOf(':')
      rules.at(-1).headers.push([line.slice(0, colon).trim(), line.slice(colon + 1).trim()])
    }
  }
  return rules
}

/** Compressed bodies, kept per file and modification time. */
const compressed = new Map()
function compress(file, mtimeMs, encoding) {
  const key = `${encoding}:${file}:${mtimeMs}`
  if (!compressed.has(key)) {
    const body = readFileSync(file)
    compressed.set(
      key,
      encoding === 'br'
        ? brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } })
        : gzipSync(body),
    )
  }
  return compressed.get(key)
}

createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  let file = path.join(dist, path.normalize(pathname))
  if (!file.startsWith(dist)) file = dist
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!pathname.endsWith('/')) {
      res.writeHead(301, { Location: `${pathname}/` }).end()
      return
    }
    file = path.join(file, 'index.html')
  }
  let status = 200
  if (!existsSync(file) || path.basename(file) === '_headers') {
    file = path.join(dist, '404.html')
    status = 404
  }
  const { mtimeMs } = statSync(file)
  const extension = path.extname(file)
  const headers = { 'Content-Type': TYPES[extension] || 'application/octet-stream' }
  // HTML is checked for a newer version on every visit, as on Netlify.
  if (extension === '.html') headers['Cache-Control'] = 'public, max-age=0, must-revalidate'
  for (const rule of headerRules()) {
    if (rule.test(pathname)) for (const [name, value] of rule.headers) headers[name] = value
  }
  let body
  const accepts = String(req.headers['accept-encoding'] || '')
  if (COMPRESSIBLE.has(extension) && /\bbr\b/.test(accepts)) {
    body = compress(file, mtimeMs, 'br')
    headers['Content-Encoding'] = 'br'
  } else if (COMPRESSIBLE.has(extension) && /\bgzip\b/.test(accepts)) {
    body = compress(file, mtimeMs, 'gzip')
    headers['Content-Encoding'] = 'gzip'
  } else {
    body = readFileSync(file)
  }
  if (COMPRESSIBLE.has(extension)) headers.Vary = 'Accept-Encoding'
  headers['Content-Length'] = body.length
  res.writeHead(status, headers)
  res.end(req.method === 'HEAD' ? undefined : body)
}).listen(port, host, () => console.log(`Serving ${path.basename(dist)}/ at http://${host}:${port}`))
