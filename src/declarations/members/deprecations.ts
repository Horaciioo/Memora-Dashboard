import { OBSERVER_FUNCTION } from '@/declarations/reference/fixed'
import type { FieldOption } from '@/types/content/forms'

/**
 * Retiring functions by name
 * @type {Record<string, Partial<FieldOption>>}
 */

export const DEPRECATED_FUNCTIONS: Record<string, Partial<FieldOption>> = {
  [OBSERVER_FUNCTION]: {
    maturity: 'deprecated',
    warning: {
      title: 'Système déprécié',
      description:
        'Ce système de rôle va bientôt disparaître et être remplacé. Il est pour le moment fonctionnel, cependant est voué à ne plus l’être dans une future version.',
    },
  },
}
