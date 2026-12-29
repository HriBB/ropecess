import { tmpdir } from 'node:os'
import path from 'node:path'
import { defineConfig, devices } from '@playwright/test'

// A port of its own, apart from the dev server's 4310, so tests can run while `pnpm dev` is up.
const port = Number(process.env.PORT ?? 4311)

// Inquiries sent during the tests are written to this file, never emailed
// (see netlify/functions/inquiry.mjs). The tests read it back.
process.env.INQUIRY_OUTBOX ??= path.join(tmpdir(), `ropecess-inquiries-${port}.jsonl`)

export default defineConfig({
  testDir: 'tests',
  // A folder per build folder, so two runs against different OUT_DIRs do not clear each other's results.
  outputDir: `test-results/${process.env.OUT_DIR || 'dist'}`,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    ...devices['Desktop Chrome'],
    // Tests never reach the analytics host.
    launchOptions: { args: ['--host-resolver-rules=MAP analytics.climb.si ~NOTFOUND'] },
  },
  // scripts/serve.mjs sends dist/_headers with every response, so the tests
  // run under the same Content-Security-Policy as the deployed site, and it
  // runs the Inquiry function as Netlify does.
  webServer: {
    command: `node scripts/serve.mjs ${port}`,
    // A file every build writes, so a build of some pages (PAGES=…) can be tested without the homepage.
    url: `http://127.0.0.1:${port}/robots.txt`,
    reuseExistingServer: false,
  },
})
