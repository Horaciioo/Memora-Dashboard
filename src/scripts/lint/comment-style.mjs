import { checkComments, MESSAGES } from './comment-rules.mjs'

// ESLint view of the comment
const describe = (sourceCode, comment) => {
  const before = sourceCode.lines[comment.loc.start.line - 1].slice(0, comment.loc.start.column)
  const next = sourceCode.getTokenAfter(comment, { includeComments: true })

  return {
    type: comment.type,
    value: comment.value,
    line: comment.loc.start.line,
    endLine: comment.loc.end.line,
    ownLine: /^\s*\{?\s*$/.test(before),
    nextCodeLine: next && next.type !== 'Line' && next.type !== 'Block' ? next.loc.start.line : 0,
  }
}

const commentStyle = {
  rules: {
    convention: {
      meta: { type: 'problem', schema: [], messages: MESSAGES },
      create(context) {
        const { sourceCode } = context

        return {
          Program() {
            const comments = sourceCode
              .getAllComments()
              .filter((comment) => comment.type !== 'Shebang')
              .map((comment) => describe(sourceCode, comment))

            for (const { id, line } of checkComments(comments))
              context.report({ loc: { line, column: 0 }, messageId: id })
          },
        }
      },
    },
  },
}

export default commentStyle
