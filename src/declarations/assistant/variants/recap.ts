/**
 * Ways Memora opens and closes the recap, drawn so it never opens the same way twice
 * @type {Record<string, readonly string[]>}
 */

export const RECAP_VARIANTS = {
  // Right after the hello
  intro: [
    'Il s’est passé deux ou trois choses pendant que tu n’étais pas là. Tu veux commencer par quoi ?',
    'J’ai gardé un œil sur tout pour toi. On commence par où ?',
    'Ça a un peu bougé depuis la dernière fois. Choisis ce que tu veux voir en premier.',
    'Je te raconte ? Dis-moi juste par quel sujet on attaque.',
  ],
  // Nothing moved
  nothing: [
    'Rien de neuf depuis la dernière fois, tu peux souffler.',
    'C’est calme de ton côté, je n’ai rien à te raconter pour le moment.',
    'Tu n’as rien loupé, promis.',
  ],
  // Said from her button when the member is not on her page
  waiting: [
    'Hey, j’ai des nouvelles pour toi dans Memora Intelligence.',
    'Coucou ! Passe me voir, il s’est passé des choses.',
    'Quand tu as une minute, viens, je te raconte.',
  ],
  // What Memora says on a card, by what she can do for the member
  cardTask: [
    'Tu veux que je la marque faite ?',
    'Si c’est réglé, je peux la cocher pour toi.',
    'C’est fait de ton côté ? Je la marque.',
  ],
  cardEvent: [
    'Tu seras là ? Je réponds pour toi.',
    'Dis-moi si tu viens, je préviens.',
    'Je peux confirmer ta présence, ou ton absence.',
  ],
  cardUnban: [
    'Je peux prendre cette demande à ta place.',
    'Tu t’en occupes ? Je te l’assigne.',
    'Cette demande attend quelqu’un, je t’y mets ?',
  ],
  cardOpen: [
    'Je t’emmène voir ça si tu veux.',
    'Tu veux que je te montre où c’est ?',
    'Je t’y conduis, dis-moi.',
  ],
} as const
/**
 * Hellos opening the recap, the evening ones from one hour until the morning
 * @type {{ morningFrom: number, eveningFrom: number, day: readonly string[], evening: readonly string[] }}
 */

export const RECAP_GREETINGS = {
  morningFrom: 5,
  eveningFrom: 18,
  day: [
    'Salut {name} !',
    'Yo {name} !',
    'Hello {name}, contente de te revoir.',
    'Coucou {name} !',
    'Bonjour {name}, j’espère que tu vas bien.',
  ],
  evening: [
    'Bonsoir {name} !',
    'Salut {name}, bonne soirée à toi.',
    'Yo {name} !',
    'Coucou {name}, tu passes en soirée ?',
  ],
} as const
