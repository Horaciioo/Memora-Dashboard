/**
 * API paths of the recruitment feature
 * @type {object}
 */

export const RECRUITMENT_ROUTES = {
  // Integrations
  /**
   * Integration path
   * @param token - Access token
   * @return - Route path
   */

  integration: (token: string) => `/api/integration/${token}`,
  /**
   * Integration discord path
   * @param token - Access token
   * @return - Route path
   */

  integrationDiscord: (token: string) => `/api/integration/${token}/discord`,
  /**
   * Recruitment activation path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitmentActivation: (id: string) => `/api/recruitments/${id}/activation`,
  // Recruitment
  recruitments: '/api/recruitments',
  candidateSearch: '/api/candidates/search',
  /**
   * Candidate fields path
   * @param id - Entity ID
   * @return - Route path
   */

  candidateFields: (id: string) => `/api/candidates/${id}/fields`,
  recruitmentFields: '/api/recruitments/fields',
  recruitmentHistory: '/api/recruitments/history',
  recruitmentBlacklist: '/api/recruitments/blacklist',
  /**
   * Recruitment path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitment: (id: string) => `/api/recruitments/${id}`,
  /**
   * Recruitment closure path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitmentClosure: (id: string) => `/api/recruitments/${id}/closing`,
  /**
   * Recruitment candidates path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitmentCandidates: (id: string) => `/api/recruitments/${id}/candidates`,
  /**
   * Recruitment steps path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitmentSteps: (id: string) => `/api/recruitments/${id}/steps`,
  /**
   * Recruitment comments path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitmentComments: (id: string) => `/api/recruitments/${id}/comments`,
  /**
   * Recruitment comment path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitmentComment: (id: string) => `/api/recruitment-comments/${id}`,
  /**
   * Recruitment instructions path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitmentInstructions: (id: string) => `/api/recruitments/${id}/instructions`,
  /**
   * Recruitment identifiers path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitmentIdentifiers: (id: string) => `/api/recruitments/${id}/identifiers`,
  /**
   * Recruitment announcement path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitmentAnnouncement: (id: string) => `/api/recruitments/${id}/announcement`,
  /**
   * Candidate stage path
   * @param id - Entity ID
   * @param stage - Stage key
   * @return - Route path
   */

  candidateStage: (id: string, stage: string) => `/api/candidates/${id}/steps/${stage}`,
  /**
   * Candidate observation path
   * @param id - Entity ID
   * @return - Route path
   */

  candidateObservation: (id: string) => `/api/candidates/${id}/observation`,
  /**
   * Candidate path
   * @param id - Entity ID
   * @return - Route path
   */

  candidate: (id: string) => `/api/candidates/${id}`,
  /**
   * Candidate review path
   * @param id - Entity ID
   * @return - Route path
   */

  candidateReview: (id: string) => `/api/candidates/${id}/report`,
  /**
   * Candidate column path
   * @param id - Entity ID
   * @return - Route path
   */

  candidateColumn: (id: string) => `/api/candidates/${id}/column`,
  /**
   * Candidate interview path
   * @param id - Entity ID
   * @return - Route path
   */

  candidateInterview: (id: string) => `/api/candidates/${id}/interview`,
  /**
   * Candidate answer path
   * @param id - Entity ID
   * @param key - Module key
   * @return - Route path
   */

  candidateAnswer: (id: string, key: string) => `/api/candidates/${id}/answers/${key}`,
  /**
   * Candidate exercises path
   * @param id - Entity ID
   * @return - Route path
   */

  candidateExercises: (id: string) => `/api/candidates/${id}/exercises`,
  // Work comments
  /**
   * Candidate comments path
   * @param id - Entity ID
   * @return - Route path
   */

  candidateComments: (id: string) => `/api/candidates/${id}/comments`,
  /**
   * Candidate comment path
   * @param id - Entity ID
   * @return - Route path
   */

  candidateComment: (id: string) => `/api/recruitment-comments/${id}`,
  /**
   * Recruitment step path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitmentStep: (id: string) => `/api/recruitment-steps/${id}`,
  /**
   * Recruitment step status path
   * @param id - Entity ID
   * @return - Route path
   */

  recruitmentStepStatus: (id: string) => `/api/recruitment-steps/${id}/status`,
} as const
