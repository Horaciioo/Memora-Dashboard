/**
 * API paths of the pages feature
 * @type {object}
 */

export const PAGES_ROUTES = {
  files: '/api/files',
  // Private pages
  pages: '/api/pages',
  /**
   * Page path
   * @param id - Entity ID
   * @return - Route path
   */

  page: (id: string) => `/api/pages/${id}`,
  pageCategories: '/api/pages/categories',
  /**
   * Page category path
   * @param id - Entity ID
   * @return - Route path
   */

  pageCategory: (id: string) => `/api/pages/categories/${id}`,
  /**
   * Page move path
   * @param id - Entity ID
   * @return - Route path
   */

  pageMove: (id: string) => `/api/pages/${id}/move`,
  /**
   * Page restore path
   * @param id - Entity ID
   * @return - Route path
   */

  pageRestore: (id: string) => `/api/pages/${id}/restore`,
  /**
   * Page purge path
   * @param id - Entity ID
   * @return - Route path
   */

  pagePurge: (id: string) => `/api/pages/${id}/permanent`,
  /**
   * Page sharing path
   * @param id - Entity ID
   * @return - Route path
   */

  pageSharing: (id: string) => `/api/pages/${id}/share`,
  /**
   * Page share path
   * @param id - Entity ID
   * @param shareId - Share ID
   * @return - Route path
   */

  pageShare: (id: string, shareId: string) => `/api/pages/${id}/share/${shareId}`,
  /**
   * Page media upload path
   * @param id - Entity ID
   * @return - Route path
   */

  pageMediaUpload: (id: string) => `/api/pages/${id}/media`,
  /**
   * Page media path
   * @param mediaId - Media ID
   * @return - Route path
   */

  pageMedia: (mediaId: string) => `/api/pages/media/${mediaId}`,
  /**
   * Page comments path
   * @param id - Entity ID
   * @return - Route path
   */

  pageComments: (id: string) => `/api/pages/${id}/comments`,
  /**
   * Page revisions path
   * @param id - Entity ID
   * @return - Route path
   */

  pageRevisions: (id: string) => `/api/pages/${id}/versions`,
  /**
   * Page revision path
   * @param id - Entity ID
   * @param versionId - Version ID
   * @return - Route path
   */

  pageRevision: (id: string, versionId: string) => `/api/pages/${id}/versions/${versionId}`,
  /**
   * Page revision restore path
   * @param id - Entity ID
   * @param versionId - Version ID
   * @return - Route path
   */

  pageRevisionRestore: (id: string, versionId: string) =>
    `/api/pages/${id}/versions/${versionId}/restore`,
  /**
   * Page comment path
   * @param commentId - Comment ID
   * @return - Route path
   */

  pageComment: (commentId: string) => `/api/pages/comments/${commentId}`,
  pageTrash: '/api/pages/trash',
  /**
   * Page search path
   * @param term - Search term
   * @return - Route path
   */

  pageSearch: (term: string) => `/api/pages/search?q=${encodeURIComponent(term)}`,
} as const
