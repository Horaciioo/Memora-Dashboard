/**
 * API paths of the academy feature
 * @type {object}
 */

export const ACADEMY_ROUTES = {
  // Juniors
  juniorSearch: '/api/juniors/search',
  /**
   * Junior file path
   * @param id - Entity ID
   * @return - Route path
   */

  juniorFile: (id: string) => `/api/juniors/${id}/file`,
  academyFollow: '/api/academy/follow',
  academyReferents: '/api/academy/referents',
  academyHistory: '/api/academy/history',
  // Academy
  academy: '/api/academy',
  /**
   * Session path
   * @param id - Entity ID
   * @return - Route path
   */

  session: (id: string) => `/api/academy/${id}`,
  /**
   * Session juniors path
   * @param id - Entity ID
   * @return - Route path
   */

  sessionJuniors: (id: string) => `/api/academy/${id}/juniors`,
  /**
   * Session comments path
   * @param id - Entity ID
   * @return - Route path
   */

  sessionComments: (id: string) => `/api/academy/${id}/comments`,
  /**
   * Academy comment path
   * @param id - Entity ID
   * @return - Route path
   */

  academyComment: (id: string) => `/api/pim-comments/${id}`,
  /**
   * Session launch path
   * @param id - Entity ID
   * @return - Route path
   */

  sessionLaunch: (id: string) => `/api/academy/${id}/launch`,
  /**
   * Session second period path
   * @param id - Entity ID
   * @return - Route path
   */

  sessionSecondPeriod: (id: string) => `/api/academy/${id}/period-2`,
  /**
   * Session steering path
   * @param id - Entity ID
   * @return - Route path
   */

  sessionSteer: (id: string) => `/api/academy/${id}/steer`,
  /**
   * Junior path
   * @param id - Entity ID
   * @return - Route path
   */

  junior: (id: string) => `/api/juniors/${id}`,
  /**
   * Junior trainings path
   * @param id - Entity ID
   * @return - Route path
   */

  juniorTrainings: (id: string) => `/api/juniors/${id}/trainings`,
  /**
   * Junior reviews path
   * @param id - Entity ID
   * @return - Route path
   */

  juniorReviews: (id: string) => `/api/juniors/${id}/reports`,
  /**
   * Junior skills path
   * @param id - Entity ID
   * @return - Route path
   */

  juniorSkills: (id: string) => `/api/juniors/${id}/skills`,
  /**
   * Junior parkour path
   * @param id - Entity ID
   * @return - Route path
   */

  juniorParkour: (id: string) => `/api/juniors/${id}/track`,
  /**
   * Junior comments path
   * @param id - Entity ID
   * @return - Route path
   */

  juniorComments: (id: string) => `/api/juniors/${id}/comments`,
  /**
   * Junior notes path
   * @param id - Entity ID
   * @return - Route path
   */

  juniorNotes: (id: string) => `/api/juniors/${id}/notes`,
  /**
   * Junior objectives path
   * @param id - Entity ID
   * @return - Route path
   */

  juniorObjectives: (id: string) => `/api/juniors/${id}/objectives`,
  /**
   * Junior objectives order path
   * @param id - Entity ID
   * @return - Route path
   */

  juniorObjectivesOrder: (id: string) => `/api/juniors/${id}/objectives/order`,
  /**
   * Review path
   * @param id - Entity ID
   * @return - Route path
   */

  review: (id: string) => `/api/reports/${id}`,
  /**
   * Review submit path
   * @param id - Entity ID
   * @return - Route path
   */

  reviewSubmit: (id: string) => `/api/reports/${id}/submit`,
  /**
   * Review decision path
   * @param id - Entity ID
   * @return - Route path
   */

  reviewDecision: (id: string) => `/api/reports/${id}/decision`,
  /**
   * Junior note path
   * @param id - Entity ID
   * @return - Route path
   */

  juniorNote: (id: string) => `/api/fsi-notes/${id}`,
  /**
   * Objective path
   * @param id - Entity ID
   * @return - Route path
   */

  objective: (id: string) => `/api/objectives/${id}`,
  /**
   * My training progress path
   * @param id - Entity ID
   * @return - Route path
   */

  myTrainingProgress: (id: string) => `/api/trainings/${id}/progress`,
  /**
   * My training content path
   * @param id - Entity ID
   * @return - Route path
   */

  myTrainingContent: (id: string) => `/api/trainings/${id}/content`,
  /**
   * Course exercise path
   * @param id - Entity ID
   * @return - Route path
   */

  courseExercise: (id: string) => `/api/trainings/${id}/exercises`,
  /**
   * Course feedback path
   * @param id - Entity ID
   * @return - Route path
   */

  courseFeedback: (id: string) => `/api/trainings/${id}/reviews`,
  // Legacy tracks
  legacyTracks: '/api/legacy',
  /**
   * Legacy track path
   * @param id - Entity ID
   * @return - Route path
   */

  legacyTrack: (id: string) => `/api/legacy/${id}`,
  /**
   * Legacy grade path
   * @param id - Entity ID
   * @param key - Module key
   * @return - Route path
   */

  legacyGrade: (id: string, key: string) => `/api/legacy/${id}/modules/${key}`,
  /**
   * Training chapters path
   * @param id - Entity ID
   * @return - Route path
   */

  trainingChapters: (id: string) => `/api/trainings/${id}/chapters`,
  /**
   * Training chapters order path
   * @param id - Entity ID
   * @return - Route path
   */

  trainingChaptersOrder: (id: string) => `/api/trainings/${id}/chapters/order`,
  /**
   * Chapter path
   * @param id - Entity ID
   * @return - Route path
   */

  chapter: (id: string) => `/api/chapters/${id}`,
  /**
   * Chapter blocks path
   * @param id - Entity ID
   * @return - Route path
   */

  chapterBlocks: (id: string) => `/api/chapters/${id}/blocks`,
  /**
   * Chapter blocks order path
   * @param id - Entity ID
   * @return - Route path
   */

  chapterBlocksOrder: (id: string) => `/api/chapters/${id}/blocks/order`,
  /**
   * Block path
   * @param id - Entity ID
   * @return - Route path
   */

  block: (id: string) => `/api/blocks/${id}`,
  /**
   * Block questions path
   * @param id - Entity ID
   * @return - Route path
   */

  blockQuestions: (id: string) => `/api/blocks/${id}/questions`,
  /**
   * Block questions order path
   * @param id - Entity ID
   * @return - Route path
   */

  blockQuestionsOrder: (id: string) => `/api/blocks/${id}/questions/order`,
  /**
   * Block quiz path
   * @param id - Entity ID
   * @return - Route path
   */

  blockQuiz: (id: string) => `/api/blocks/${id}/quiz`,
  /**
   * Question path
   * @param id - Entity ID
   * @return - Route path
   */

  question: (id: string) => `/api/questions/${id}`,
  /**
   * Question choices path
   * @param id - Entity ID
   * @return - Route path
   */

  questionChoices: (id: string) => `/api/questions/${id}/choices`,
  /**
   * Question choices order path
   * @param id - Entity ID
   * @return - Route path
   */

  questionChoicesOrder: (id: string) => `/api/questions/${id}/choices/order`,
  /**
   * Choice path
   * @param id - Entity ID
   * @return - Route path
   */

  choice: (id: string) => `/api/choices/${id}`,
  /**
   * Exercise expiry path
   * @param id - Entity ID
   * @return - Route path
   */

  exerciseExpiry: (id: string) => `/api/exercises/${id}/expiration`,
  /**
   * Exercise discord path
   * @param token - Access token
   * @return - Route path
   */

  exerciseDiscord: (token: string) => `/api/exercise/${token}/discord`,
  /**
   * Exercise play path
   * @param token - Access token
   * @return - Route path
   */

  exercisePlay: (token: string) => `/api/exercise/${token}/read`,
} as const
