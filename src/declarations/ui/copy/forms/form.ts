import type { IconName } from '@/declarations/ui/glyphs/icons'
import type { NounGender } from '@/utils/format/text/grammar'

/**
 * Field validation messages
 * @type {Record<string, string>}
 */

export const FORM_COPY = {
  required: 'Ce champ est obligatoire.',
  tooLong: 'C’est trop long.',
  tooShort: 'C’est trop court.',
  tooSmall: 'La valeur est trop basse.',
  tooLarge: 'La valeur est trop haute.',
  tooManyItems: 'Il y a trop d’entrées.',
  notANumber: 'Entre un nombre.',
  notADate: 'Entre une date valable.',
  notATime: 'Entre une heure valable.',
  notAUrl: 'Ce lien n’a pas l’air correct.',
  notADiscordId: 'Un identifiant Discord ne contient que des chiffres.',
  notAnOption: 'Cette valeur n’est pas proposée.',
  notAColour: 'Entre une couleur hexadécimale.',
  endBeforeStart: 'La fin arrive avant le début.',
  categories: 'Sections du formulaire',
  // Something already holds the moment picked
  busyNow: 'Déjà en cours : {events}.',
  busyDay: 'Déjà prévu ce jour-là : {events}.',
  busyMore: '+ {count}',
} as const

/**
 * Record a drawer form writes
 * @typedef {Object} FormSubject
 * @property {string} label - Singular noun
 * @property {NounGender} gender - Noun gender
 * @property {IconName} icon - Glyph beside the action
 */

export interface FormSubject {
  label: string
  gender: NounGender
  icon: IconName
}

/**
 * Category labels
 * @type {Record<string, string>}
 */

export const FORM_GROUPS = {
  essentials: 'Général',
  assignment: 'Attribution',
  planning: 'Dates',
  details: 'Compléments',
  identity: 'Identité',
  contact: 'Contact',
  visibility: 'Concernés',
  encadrement: 'Encadrement',
  message: 'Message',
} as const
