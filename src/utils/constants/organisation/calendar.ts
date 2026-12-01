/**
 * Who a calendar entry is shown to
 * @type {Record<string, string>}
 */

export const EventVisibilities = {
  Everyone: 'EVERYONE',
  Responsables: 'RESPONSABLES',
  Admins: 'ADMINS',
  Team: 'TEAM',
  Youtuber: 'YOUTUBER',
} as const

/**
 * Shape a calendar entry takes on the grid
 * @type {Record<string, string>}
 */

export const CalendarKinds = {
  Zone: 'ZONE',
  Period: 'PERIOD',
  Event: 'EVENT',
} as const

/**
 * What an academy calendar template stands for
 * @type {Record<string, string>}
 */

export const EventPurposes = {
  ReferentInterview: 'REFERENT_INTERVIEW',
  PanelInterview: 'PANEL_INTERVIEW',
  ReviewOne: 'REVIEW_ONE',
  ReviewFinal: 'REVIEW_FINAL',
} as const

/**
 * Domain a calendar entry is read from
 * @type {Record<string, string>}
 */

export const CalendarSources = {
  Entry: 'ENTRY',
  Absence: 'ABSENCE',
  Meeting: 'MEETING',
  Birthday: 'BIRTHDAY',
  AcademySession: 'ACADEMY_SESSION',
  AcademyPeriod: 'ACADEMY_PERIOD',
  AcademyTrainings: 'ACADEMY_TRAININGS',
  AcademyReviews: 'ACADEMY_REVIEWS',
  Recruitment: 'RECRUITMENT',
  RecruitmentInterview: 'RECRUITMENT_INTERVIEW',
} as const

/**
 * Calendars a viewer can switch on and off
 * @type {Record<string, string>}
 */

export const CalendarLayers = {
  Events: 'EVENTS',
  Lives: 'LIVES',
  Meetings: 'MEETINGS',
  Annual: 'ANNUAL',
  Absences: 'ABSENCES',
  Birthdays: 'BIRTHDAYS',
  Academy: 'ACADEMY',
  Recruitment: 'RECRUITMENT',
} as const
