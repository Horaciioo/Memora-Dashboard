import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'

import { checkComments, MESSAGES } from '../lint/comment-rules.mjs'

// Files ESLint never reads
const TARGET = /(\.(css|ya?ml|prisma|sh)|(^|\/)(Dockerfile|Caddyfile)|\.example)$/
const IGNORED =
  /^(\.claude|\.agents|\.yarn|src\/generated|prisma\/migrations|node_modules)\/|\.lock$/
const BLOCK_ONLY = /\.css$/
const SLASHES = /\.prisma$/

// Block comments of a stylesheet
const readBlocks = (source) =>
  [...source.matchAll(/\/\*([\s\S]*?)\*\//g)].map((match) => {
    const line = source.slice(0, match.index).split('\n').length
    const ownLine = /(^|\n)[ \t]*$/.test(source.slice(0, match.index))

    return {
      type: 'Block',
      value: match[1],
      line,
      endLine: line + match[1].split('\n').length - 1,
      ownLine,
    }
  })

// Commented out settings stay
const DISABLED = /^\s*[A-Z][A-Z0-9_]*=/

// Full line comments only
const readLines = (source, marker) =>
  source.split('\n').flatMap((text, index) => {
    const value = marker.exec(text)?.[1]
    if (value === undefined || DISABLED.test(value)) return []

    return [{ type: 'Line', value, line: index + 1, endLine: index + 1, ownLine: true }]
  })

const read = (file) => {
  const source = readFileSync(file, 'utf8')
  if (BLOCK_ONLY.test(file)) return readBlocks(source)

  return readLines(source, SLASHES.test(file) ? /^\s*\/\/\/?(.*)$/ : /^\s*#(?!!)(.*)$/)
}

const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], {
  maxBuffer: 1e8,
  encoding: 'utf8',
})
  .split('\n')
  .filter((file) => TARGET.test(file) && !IGNORED.test(file) && existsSync(file))

const faults = files.flatMap((file) =>
  checkComments(read(file)).map(({ id, line }) => `${file}:${line}  ${MESSAGES[id]}`)
)

if (faults.length) {
  console.error(faults.join('\n'))
  console.error(`\n${faults.length} comment faults`)
  process.exit(1)
}
