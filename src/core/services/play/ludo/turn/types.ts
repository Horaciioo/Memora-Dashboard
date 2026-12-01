import type { LudoPending } from '@/core/lib/play/ludo'

// Malus waiting for a joker answer
export type JokerOffer = Extract<LudoPending, { type: 'joker' }>

// Duel waiting for dice
export type DuelWait = Extract<LudoPending, { type: 'duel' }>
