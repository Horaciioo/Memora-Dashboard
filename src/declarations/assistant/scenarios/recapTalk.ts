/**
 * Lines when Memora tells the recap
 * @type {Record<string, string>}
 */

export const RECAP_TALK_COPY = {
  preparing: 'Deux secondes, je rassemble tout ça',
  nextPick: 'Et maintenant, on regarde quoi ?',
  allDone: 'Et voilà, tu es à jour ! Bonne suite.',
  skip: 'Plus tard',
  missedForgot: 'Tu as oublié de répondre présent ou absent à «{subject}».',
  missedWere: 'Tu étais là ?',
  missedUntil: 'D’accord ! Tu étais là combien de temps ?',
  missedSentYes: 'C’est noté, je transmets ta présence.',
  missedSentNo: 'C’est noté, je transmets ton absence.',
  thisOne: 'ce point',
  askTask: 'Tu as encore «{subject}» sur ta liste. Je la coche pour toi ?',
  askCalendar: 'On aimerait savoir si tu viens à «{subject}». Tu en es ?',
  askUnban: 'La demande «{subject}» attend quelqu’un. Tu veux la prendre ?',
  didTask: 'Et hop, «{subject}» est cochée.',
  didCalendar: 'Super, j’ai transmis ta réponse pour «{subject}».',
  didUnban: 'Ça marche, la demande «{subject}» est pour toi.',
  kept: 'Pas de souci, je la laisse de côté.',
  eventReplies: 'Pour l’instant, {count} personnes ont répondu.',
  eventReply: 'Pour l’instant, une seule personne a répondu.',
  eventNoReply: 'Personne n’a encore répondu.',
  present: 'Seront là :',
  absent: 'Ne pourront pas venir :',
  pending: 'On attend encore :',
  remind: 'Je relance ceux qui n’ont pas répondu ?',
  everyone: 'Tout le monde a répondu, c’est parfait.',
} as const
