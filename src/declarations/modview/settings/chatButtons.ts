import { LIVE_SETTINGS } from '@/declarations/configurations/settings'
import type { IconName } from '@/declarations/ui/glyphs/icons'

/**
 * Glyphs a chat button can wear
 * @type {Partial<Record<IconName, { label: string }>>}
 */

export const CHAT_BUTTON_ICONS = {
  chat: { label: 'Bulle' },
  emoji: { label: 'Sourire' },
  like: { label: 'Pouce' },
  playHeart: { label: 'Cœur' },
  star: { label: 'Étoile' },
  playFlame: { label: 'Flamme' },
  trophy: { label: 'Trophée' },
  crown: { label: 'Couronne' },
  bell: { label: 'Cloche' },
  link: { label: 'Lien' },
  info: { label: 'Information' },
  clock: { label: 'Horloge' },
} as const satisfies Partial<Record<IconName, { label: string }>>

export type ChatButtonIconName = keyof typeof CHAT_BUTTON_ICONS

export const CHAT_BUTTON_ICON_NAMES = Object.keys(CHAT_BUTTON_ICONS) as ChatButtonIconName[]

export const CHAT_BUTTON_LOOKS = ['text', 'icon'] as const

/**
 * Bounds of the buttons
 * @type {Record<string, number>}
 */

export const CHAT_BUTTON_LIMITS = {
  maxPerList: LIVE_SETTINGS.chatButtonsMax,
  maxLabel: LIVE_SETTINGS.chatButtonLabelMax,
  maxMessage: LIVE_SETTINGS.gestureTextMax,
  maxId: 40,
} as const

// Words replaced at send time
export const CHAT_BUTTON_VARIABLES = {
  channel: { token: '{chaine}', hint: 'la chaîne en live' },
  me: { token: '{moi}', hint: 'ton pseudo Memora' },
  target: { token: '{pseudo}', hint: 'la personne à qui tu réponds' },
} as const

export type ChatButtonVariable = keyof typeof CHAT_BUTTON_VARIABLES

/**
 * Wording of the chat buttons
 * @type {Record<string, string>}
 */

export const CHAT_BUTTON_COPY = {
  page: 'Boutons du chat',
  intro: 'Ces boutons s’affichent au-dessus de la saisie du chat. Un clic envoie leur message.',
  bar: 'Mes boutons de chat',
  previewHead: 'Aperçu',
  previewEmpty: 'Aucun bouton pour le moment',
  everywhere: 'Sur toutes les chaînes',
  channel: 'Seulement chez {channel}',
  channelAway: 'Ouvre la Mod View d’un live pour ajouter des boutons propres à sa chaîne.',
  add: 'Nouveau',
  full: 'Liste pleine',
  edit: 'Modifier',
  remove: 'Retirer',
  grab: 'Glisser pour réordonner',
  unnamed: 'Nouveau bouton',
  message: 'Message envoyé',
  messageHint: '!pourcent',
  messageMissing: 'Un bouton sans message n’est pas gardé.',
  variables: 'Variables',
  look: 'Apparence',
  looks: { text: 'Texte', icon: 'Icône' },
  label: 'Texte du bouton',
  iconName: 'Nom du bouton',
  labelHint: 'P',
  icon: 'Icône',
  colour: 'Couleur',
  colourNone: 'Par défaut',
  showWhen: 'Visible',
  always: 'Toujours',
  visibleLine: 'visible : {when}',
  needsReply: 'Réponds d’abord à un message',
  needsLive: 'Disponible pendant un live',
} as const
