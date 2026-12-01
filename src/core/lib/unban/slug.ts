/**
 * Address segment of a creator
 * @param {string} name - Creator name
 * @return {string} - Slug such as michou
 */

export const creatorSlug = (name: string): string =>
  name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * Permanent public creator form path
 * @param {string} name - Creator name
 * @return {string} - Path such as /michou/contest
 */

export const contestPath = (name: string): string => `/${creatorSlug(name)}/contest`
