import type { GuideView, JoinDevice } from '@/types/system/installGuide'

/**
 * Home screen of each device
 * @type {Record<JoinDevice, GuideView | null>}
 */

export const HOME_VIEWS: Record<JoinDevice, GuideView | null> = {
  iphone: 'iosHome',
  samsung: 'oneHome',
  android: 'droidHome',
  // Opens by itself
  desktop: null,
}

/**
 * Permission question of each device
 * @type {Record<JoinDevice, GuideView>}
 */

export const ALERT_VIEWS: Record<JoinDevice, GuideView> = {
  iphone: 'iosAlert',
  samsung: 'oneAlert',
  android: 'droidAlert',
  desktop: 'deskAlert',
}

// Words under those screens
export const AFTER_CAPTIONS = {
  home: 'Ouvre Memora depuis sa nouvelle icône',
  alert: 'Accepte quand ton appareil demande',
} as const
