import fs from 'node:fs'

const RUNNER = new URL('./frozen/run.mjs', import.meta.url)

// Runner stays out of git
if (fs.existsSync(RUNNER)) await import(RUNNER.href)
else console.log('rules:check: runner absent, skipped')
