/**
 * Roster filter copy
 * @type {Record<string, string>}
 */

export const ROSTER_COPY = {
  search: 'Rechercher un Junior',
  referent: 'Référent',
  allReferents: 'Tous les Référents',
  noReferent: 'Sans Référent',
  status: 'Statut',
  allStatuses: 'Tous les statuts',
  period: 'Période',
  allPeriods: 'Toutes les périodes',
  phase: 'Étape',
  allPhases: 'Toutes les étapes',
  dispositif: 'Dispositif',
  allDispositifs: 'Tous les dispositifs',
  outcome: 'Au moins un live',
  allOutcomes: 'Toutes les réponses',
  emptyFiltered: 'Aucun Junior ne correspond à ces filtres.',
} as const

// Juniors without referent
export const NO_REFERENT_VALUE = 'none'
