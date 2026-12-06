/**
 * Village layout on its canvas
 * @type {{ viewBox: string, pines: string[], cottages: object[] }}
 */

export const VILLAGE = {
  viewBox: '0 0 560 180',
  // Drawn behind the houses
  backPines: [
    'translate(8 84) scale(.62)',
    'translate(44 62) scale(.8)',
    'translate(196 70) scale(.7)',
    'translate(330 54) scale(.82)',
    'translate(458 66) scale(.74)',
  ],
  frontPines: ['translate(92 96) scale(.62)', 'translate(496 56) scale(.96)'],
  cottages: ['translate(130 84)', 'translate(372 92) scale(.9)'],
  church: 'translate(236 22)',
} as const
