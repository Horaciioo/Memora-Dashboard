import { DATE_COPY } from '@/declarations/ui/dates'

/**
 * Copy of the recap
 * @type {Record<string, string>}
 */

export const RECAP_COPY = {
  menuRow: 'Ce que tu as manqué',
  demoRow: 'Récap de démonstration',
  today: DATE_COPY.todayTitle,
  yesterday: 'Hier',
  hidden: '+{count} autres',
  others: '{count} autres',
  otherOne: '1 autre',
  and: 'et',
  system: 'Le système',
  openRecord: 'Ouvrir {subject}',
  times: '×{count}',
  deckTitle: 'Ce que tu as manqué',
  notebookRecap: 'Récap',
  notebookAbsence: 'Absence',
  deckList: 'Tout voir en liste',
  deckStack: 'Revenir au paquet',
  deckFold: 'Passer tout',
  deckUnfold: 'Rouvrir',
  deckFolded: 'Ce que tu as manqué, {count} à voir',
  deckDone: 'Tu es à jour, rien d’autre ne t’attendait.',
  deckMore: 'Voir la suite',
  open: 'Ouvrir',
  skip: 'Passer',
  failed: 'Je n’ai pas pu le faire, tu peux l’ouvrir et t’en occuper là-bas.',
} as const
