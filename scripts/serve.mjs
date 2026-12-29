// Serves dist/ the way Netlify will: with the response headers from
// dist/_headers (so the Content-Security-Policy is enforced locally too),
// compressed text, the 404 pages dist/_redirects names, and the functions of
// netlify/functions at their paths.
//
//   node scripts/serve.mjs [port]
//
// An Inquiry sent to this server is not emailed unless the EMAIL_* variables
// are set (see netlify/functions/inquiry.mjs). Set INQUIRY_OUTBOX to a file
// to collect Inquiries there instead.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { brotliCompressSync, constants, gzipSync } from 'node:zlib'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, process.env.OUT_DIR || 'dist')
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

/**
 * The 404 rules of a Netlify _redirects file ("/sl/*  /sl/404.html  404"), as
 * [{ prefix, page }]: the page for a missing address that starts with the prefix.
 */
function missingPages() {
  const file = path.join(dist, '_redirects')
  if (!existsSync(file)) return []
  return readFileSync(file, 'utf8')
    .split('\n')
    .map((line) => line.trim().split(/\s+/))
    .filter(([from, , status]) => status === '404' && from?.endsWith('/*'))
    .map(([from, to]) => ({ prefix: from.slice(0, -1), page: to }))
}

/**
 * The functions in netlify/functions, by the path each one's config names.
 * A function takes a web Request and returns a web Response, as on Netlify.
 */
const functions = new Map()
const functionsDir = path.join(root, 'netlify/functions')
if (existsSync(functionsDir)) {
  for (const name of readdirSync(functionsDir).filter((file) => file.endsWith('.mjs'))) {
    const { default: handler, config } = await import(pathToFileURL(path.join(functionsDir, name)).href)
    for (const route of [config?.path ?? `/.netlify/functions/${name.slice(0, -4)}`].flat()) functions.set(route, handler)
  }
}

async function runFunction(handler, req, res) {
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const hasBody = !['GET', 'HEAD'].includes(req.method)
  const request = new Request(`http://${req.headers.host}${req.url}`, {
    method: req.method,
    headers: req.headers,
    body: hasBody ? Buffer.concat(chunks) : undefined,
  })
  const response = await handler(request, { ip: req.socket.remoteAddress, deploy: { context: 'dev' } })
  res.writeHead(response.status, Object.fromEntries(response.headers))
  res.end(Buffer.from(await response.arrayBuffer()))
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
  if (functions.has(pathname)) {
    runFunction(functions.get(pathname), req, res).catch((error) => {
      console.error(error)
      res.writeHead(500).end('The function failed.')
    })
    return
  }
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
  if (!existsSync(file) || ['_headers', '_redirects'].includes(path.basename(file))) {
    const own = missingPages().find((rule) => pathname.startsWith(rule.prefix))
    file = path.join(dist, own?.page ?? '404.html')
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
