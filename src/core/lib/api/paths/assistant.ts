/**
 * API paths of the assistant feature
 * @type {object}
 */

export const ASSISTANT_ROUTES = {
  // Recap
  /**
   * Recap path
   * @param [query] - Query options
   * @param [query.from] - Range start
   * @param [query.demo] - Demo flag
   * @return - Route path
   */

  recap: (query: { from?: string; demo?: boolean } = {}) => {
    const params = new URLSearchParams()
    if (query.from) params.set('depuis', query.from)
    if (query.demo) params.set('demo', '1')
    const text = params.toString()

    return text ? `/api/recap?${text}` : '/api/recap'
  },
  assistant: '/api/assistant',
} as const
