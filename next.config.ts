import { readFileSync } from 'node:fs'

import type { NextConfig } from 'next'

import { stageOfBranch } from './src/scripts/versioning/versions'
import {
  STATIC_SECURITY_HEADERS,
  WORKER_HEADERS,
} from './src/declarations/system/security/securityHeaders'
import { NEXUS_PATHS } from './src/declarations/nexus/paths'
import { WORKER_FILE } from './src/declarations/pwa/worker'
import { tabRewrites } from './src/core/lib/navigation/tabPath'
import { LEGACY_REDIRECTS } from './src/declarations/system/navigation/redirects'
import { displayVersion } from './src/utils/format/domains/version'

// Single version source
const { version } = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8')
) as { version: string }

// Branch decides the stage
const deployedBranch = process.env.APP_ENV || ''

const nextConfig: NextConfig = {
  // No framework banner
  poweredByHeader: false,
  // Second dev server
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Docker build skips types
  typescript: { ignoreBuildErrors: process.env.SKIP_TYPECHECK === '1' },
  // Exposed to the browser
  env: { NEXT_PUBLIC_APP_VERSION: displayVersion(version, stageOfBranch(deployedBranch)) },
  // Old French addresses keep working
  redirects: async () => LEGACY_REDIRECTS.map((entry) => ({ ...entry, permanent: false })),
  rewrites: async () => [
    // Permanent Deban. creator address
    { source: '/:creator/contest', destination: '/unban/:creator' },
    // One address per tab
    ...tabRewrites(),
  ],
  // CSP carries per-request nonce
  headers: async () => [
    { source: '/:path*', headers: STATIC_SECURITY_HEADERS },
    // The console is never cached
    { source: `${NEXUS_PATHS.api}/:path*`, headers: [{ key: 'Cache-Control', value: 'no-store' }] },
    // Stale worker pins an old version
    { source: WORKER_FILE.script, headers: WORKER_HEADERS },
  ],
  experimental: {
    // Enables forbidden()
    authInterrupts: true,
    // Keeps .next small
    turbopackFileSystemCacheForDev: false,
  },
}

export default nextConfig
