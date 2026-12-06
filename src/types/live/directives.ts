/**
 * Instruction given to the live team
 * @typedef {Object} LiveDirective
 * @property {string} id - Directive
 * @property {string} body - Text
 * @property {string} createdAt - Given moment
 */

export interface LiveDirective {
  id: string
  body: string
  createdAt: string
}
