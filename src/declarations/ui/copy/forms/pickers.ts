import { DATE_COPY } from '@/declarations/ui/dates'

/**
 * Labels of the drawn select menu and date picker
 * @type {Record<string, string>}
 */

export const PICKER_COPY = {
  choose: 'Choisir…',
  searchOption: 'Filtrer les options…',
  noOption: 'Aucune option pour le moment.',
  openMenu: 'Dérouler la liste',
  chooseDay: 'Choisir une date',
  chooseRange: 'Choisir des dates',
  rangeHint: 'Glisse pour couvrir plusieurs jours',
  wheelDay: 'Jour',
  wheelMonth: 'Mois',
  wheelYear: 'Année',
  pickYear: 'Choisir le mois et l’année',
  previousMonth: 'Mois précédent',
  nextMonth: 'Mois suivant',
  today: DATE_COPY.todayTitle,
  clear: 'Effacer',
  time: 'Heure',
  start: 'de début',
  end: 'de fin',
  done: 'Valider',
  allDayLocked: 'L’évènement dure toute la journée !',
} as const
