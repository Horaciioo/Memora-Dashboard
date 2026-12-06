/**
 * Copy of timelines cut in periods
 * @type {Record<string, string>}
 */

export const PERIOD_TIMELINE_COPY = {
  done: 'Terminée',
  current: 'En cours',
  late: 'En retard',
  upcoming: 'À venir',
  open: 'Déplier',
  close: 'Replier',
  since: (date: string) => `Depuis le ${date}`,
} as const
