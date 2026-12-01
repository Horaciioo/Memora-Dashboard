// Longest prose per line
export const MAX_WORDS = 6

// Comments the tooling reads
const DIRECTIVE =
  /^(eslint|prettier-|@ts-|@jsx|@vitest-|@license|@preserve|istanbul |v8 ignore|c8 |webpack[A-Z]|turbopack[A-Z]|global |<reference|!)/
const SEPARATOR = /^[=\-*_#~]{4,}$/
const TAG = /@(param|returns?|type|typedef|property|template|throws)\b/
const NAMED_TAG = /^@(param|property|template)$/

export const MESSAGES = {
  comma: 'No comma in a comment.',
  colon: 'No colon in a comment.',
  semicolon: 'No semicolon in a comment.',
  dash: 'No long dash in a comment.',
  and: 'Write & instead of the word "and".',
  length: `Comment longer than ${MAX_WORDS} words.`,
  separator: 'Decorative comment separators are banned.',
  tagless: 'JSDoc block needs @param, @return, @type or @typedef, or use // instead.',
  wrapped: 'One line per description & per tag.',
  stacked: 'Never stack one comment over another.',
  noBlankLine: 'Leave one blank line between a JSDoc block and its declaration.',
}

// Drop a balanced type expression
const withoutType = (text) => {
  if (!text.startsWith('{')) return text

  let depth = 0
  for (let index = 0; index < text.length; index++) {
    if (text[index] === '{') depth++
    if (text[index] === '}' && --depth === 0) return text.slice(index + 1).trim()
  }

  return ''
}

/**
 * Prose of one line
 * @param {string} line - Bare comment line
 * @return {{ tag: string, prose: string }} - Tag & free text
 */

export const readLine = (line) => {
  const tag = /^@[\w-]+/.exec(line)?.[0] ?? ''
  if (!tag) return { tag, prose: line }

  let prose = withoutType(line.slice(tag.length).trim())
  if (tag === '@typedef') return { tag, prose: '' }
  if (NAMED_TAG.test(tag)) prose = prose.replace(/^(\[[^\]]*\]|\S+)\s*/, '')

  return { tag, prose: prose.replace(/^-\s*/, '') }
}

// Code spans & links stay free
const mask = (prose) =>
  prose
    .replace(/`[^`]*`/g, 'code')
    .replace(/\b[a-z]+:\/\/\S+/gi, 'link')
    .replace(/(?<=\w)[:,](?=\d)|(?<=\w):(?=[\w/*[-])/g, '')

// Faults of one prose line
export const proseFaults = (prose) => {
  const text = mask(prose)
  const words = text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word))

  return [
    text.includes(',') && 'comma',
    text.includes(':') && 'colon',
    text.includes(';') && 'semicolon',
    /[—–]/.test(text) && 'dash',
    /\band\b/i.test(text) && 'and',
    words.length > MAX_WORDS && 'length',
  ].filter(Boolean)
}

// Bare lines of a comment
const bareLines = (comment) =>
  comment.value
    .split('\n')
    .map((raw, offset) => ({ offset, text: raw.replace(/^\s*(\*(?!\/)|\/(?=\s))?\s*/, '').trim() }))
    .filter(({ text }) => text)

const isDirective = (comment) => DIRECTIVE.test(comment.value.replace(/^[\s*/]+/, ''))

/**
 * Comment convention faults
 * @param {Object[]} comments - Comments in file order
 * @param {'Line' | 'Block'} comments[].type - Comment kind
 * @param {string} comments[].value - Text without markers
 * @param {number} comments[].line - First line
 * @param {number} comments[].endLine - Last line
 * @param {boolean} comments[].ownLine - Alone on its line
 * @param {number} [comments[].nextCodeLine] - Following code line
 * @return {{ line: number, id: string }[]} - Faults found
 */

export const checkComments = (comments) => {
  const faults = []
  let previous = null

  for (const comment of comments) {
    if (isDirective(comment)) {
      previous = null
      continue
    }

    const report = (id, offset = 0) => faults.push({ id, line: comment.line + offset })
    const jsdoc = comment.type === 'Block' && comment.value.startsWith('*')
    const lines = bareLines(jsdoc ? { value: comment.value.slice(1) } : comment)

    if (previous?.ownLine && comment.ownLine && comment.line - previous.endLine === 1)
      report('stacked')
    else if (previous?.jsdoc && !previous.nextCodeLine && comment.type === 'Line') report('stacked')

    if (jsdoc) {
      if (!TAG.test(comment.value)) report('tagless')
      if (comment.nextCodeLine && comment.nextCodeLine - comment.endLine < 2) report('noBlankLine')
    }

    let described = false
    let tagged = false

    for (const { offset, text } of lines) {
      if (SEPARATOR.test(text)) {
        report('separator', offset)
        continue
      }

      const { tag, prose } = jsdoc ? readLine(text) : { tag: '', prose: text }
      if (!tag && (described || tagged)) report('wrapped', offset)
      if (tag) tagged = true
      else described = true

      for (const id of proseFaults(prose)) report(id, offset)
    }

    previous = { ...comment, jsdoc }
  }

  return faults
}
