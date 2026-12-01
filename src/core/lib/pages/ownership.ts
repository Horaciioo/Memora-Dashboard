/**
 * Every signed-in member owns pages
 * @param {object | null} member - Signed-in member
 * @return {boolean} - May create pages
 */

export const canOwnPages = (member: object | null): boolean => !!member
