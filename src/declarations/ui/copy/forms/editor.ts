/**
 * Markdown editor labels
 * @type {Record<string, string>}
 */

export const EDITOR_COPY = {
  bold: 'Gras',
  italic: 'Italique',
  underline: 'Souligné',
  strike: 'Barré',
  heading: 'Titre',
  quote: 'Citation',
  list: 'Liste',
  orderedList: 'Liste numérotée',
  code: 'Code',
  codeBlock: 'Bloc de code',
  counter: 'caractères',
  // Block editor
  placeholder: '*Écris / pour insérer un bloc...*',
  slashEmpty: 'Aucun bloc ne correspond',
  slashLabel: 'Blocs',
  formatLabel: 'Mise en forme',
  paragraph: 'Texte',
  paragraphHint: 'Un paragraphe simple.',
  heading1: 'Grand titre',
  heading1Hint: 'Le titre d’une partie.',
  heading2: 'Titre moyen',
  heading2Hint: 'Le titre d’une sous-partie.',
  heading3: 'Petit titre',
  heading3Hint: 'Un intertitre discret.',
  listHint: 'Une liste à puces.',
  orderedListHint: 'Une liste d’étapes.',
  quoteHint: 'Une phrase mise en retrait.',
  codeBlockHint: 'Du code, tel quel.',
  rule: 'Séparateur',
  ruleHint: 'Une ligne entre deux parties.',
} as const
