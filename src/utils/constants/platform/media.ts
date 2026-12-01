export const MediaAssets = {
  Avatar: 'Avatar',
  Division: 'Division',
  Youtuber: 'Youtuber',
} as const

export type MediaAsset = (typeof MediaAssets)[keyof typeof MediaAssets]
