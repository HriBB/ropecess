# Deploy to Netlify

The site deploys to Netlify. It was previously self-hosted on Coolify behind Traefik, which was abandoned after Coolify was compromised by a 0-day exploit: we don't want to operate our own hosting for a low-traffic marketing site. Netlify's managed platform removes that security and maintenance burden.

Since the static rebuild (ADR-0004) the tie to Netlify is small: `netlify.toml`, the generated `_headers` file, and the build-context variables `src/lib/seo.mjs` reads (`CONTEXT`, `URL`, `DEPLOY_PRIME_URL`). The output is plain files that any static host can serve.
