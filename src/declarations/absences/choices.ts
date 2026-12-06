import type { MaturityName } from '@/declarations/maturity/registries'
import { AbsenceKinds, AbsenceThemes } from '@/utils/constants/organisation/absences'
import type { AbsenceKindName, AbsenceThemeName } from '@/utils/constants/organisation/workflow'

/**
 * One answer of a declaration step
 * @typedef {Object} AbsenceChoice
 * @property {string} value - Stored value
 * @property {string} label - Name shown
 * @property {string} description - What it changes
 * @property {MaturityName} [maturity] - Lifecycle stage
 */

export interface AbsenceChoice<Value extends string = string> {
  value: Value
  label: string
  description: string
  maturity?: MaturityName
}

/**
 * Types of absence
 * @type {AbsenceChoice[]}
 */

export const ABSENCE_KIND_CHOICES: AbsenceChoice<AbsenceKindName>[] = [
  {
    value: AbsenceKinds.Partial,
    label: 'Absence partielle',
    maturity: 'new',
    description:
      'Tu reçois toujours les notifications. Tu seras moins présent(e) et tu n’es plus prioritaire dans les mentions.',
  },
  {
    value: AbsenceKinds.Full,
    label: 'Absence totale',
    description:
      'Le fonctionnement habituel : pas de ping, excusé(e) des lives, aucune nouvelle assignation.',
  },
]

/**
 * Themes of an absence
 * @type {AbsenceChoice[]}
 */

export const ABSENCE_THEME_CHOICES: AbsenceChoice<AbsenceThemeName>[] = [
  {
    value: AbsenceThemes.Christmas,
    label: 'Noël',
    description: 'Une absence aux couleurs des fêtes.',
  },
  {
    value: AbsenceThemes.Classic,
    label: 'Classique',
    description: 'La présentation habituelle.',
  },
]
