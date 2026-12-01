/**
 * Pagination copy
 * @type {Record<string, string | ((...values: number[]) => string)>}
 */

export const PAGINATION_COPY = {
  label: 'Pages',
  previous: 'Précédent',
  next: 'Suivant',
  summary: (page: number, totalPages: number) => `Page ${page} sur ${totalPages}`,
} as const
