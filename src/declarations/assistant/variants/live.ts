/**
 * Ways Memora talks about a live that asks for the member
 * @type {Record<string, readonly string[]>}
 */

export const LIVE_VARIANTS = {
  // A live asks for the member's availability, the bubble says it and so does the first line
  bubbleAsk: [
    'Les Responsables ont besoin de connaître tes disponibilités pour le live {title}, tu es disponible ?',
    'Pour le live {title}, les Responsables aimeraient savoir si tu es disponible, tu peux nous dire ?',
  ],
  // Any other event that calls the roll
  bubbleEvent: [
    'Tu as été positionné sur {title}, tu es présent ?',
    'On compte sur toi pour {title}, tu seras là ?',
  ],
  until: ['D’accord ! Tu seras là de quand à quand ?', 'Super ! Confirme-moi tes horaires.'],
  undecided: [
    'Pas de souci, prends ton temps. Je te reposerai la question un peu plus tard.',
    'D’accord, tu me diras quand tu sauras, je te redemande plus tard.',
  ],
  sentYes: [
    'Ok, je leur transmets !',
    'C’est noté, je préviens l’équipe.',
    'Parfait, je leur transmets ta présence.',
    'Merci ! J’en informe les responsables.',
  ],
  sentNo: [
    'Pas de souci, je leur transmets.',
    'C’est noté, je préviens l’équipe que tu n’es pas là.',
    'D’accord, je leur dis que ça ne sera pas possible.',
    'Compris, je leur transmets ton absence.',
  ],
  reminded: [
    'C’est parti, je les ai relancés.',
    'Relance envoyée !',
    'Voilà, ils viennent d’être relancés.',
  ],
  tooSoon: [
    'Ils ont déjà été relancés il y a peu, laissons-leur un peu de temps.',
    'Une relance vient de partir, on attend un peu avant la suivante.',
  ],
} as const
