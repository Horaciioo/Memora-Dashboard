/**
 * Directives of a live
 * @type {Record<string, string>}
 */

export const DIRECTIVES_COPY = {
  title: 'Consignes',
  add: 'Ajouter une consigne',
  newTitle: 'Nouvelle consigne',
  placeholder: 'Écris la consigne',
  save: 'Publier',
  cancel: 'Annuler',
  close: 'Fermer la bulle',
  empty: 'Aucune consigne pour ce live',
  emptyBody: 'Les responsables les publient ici pour toute l’équipe.',
  bullet: '- ',
} as const

/**
 * Directive events on the team topic
 * @type {{ directive: string }}
 */

export const DIRECTIVE_EVENTS = {
  directive: 'directive',
} as const
