import { AFTER_CAPTIONS, ALERT_VIEWS, HOME_VIEWS } from './after'
import { ANDROID_GUIDE } from './android'
import { DESKTOP_GUIDE } from './desktop'
import { IPHONE_GUIDE } from './iphone'
import { IPHONE_HELP_GUIDE } from './iphoneHelp'
import { SAMSUNG_GUIDE } from './samsung'
import type { JoinStage } from '@/declarations/pwa/join'
import type { GuideView, InstallGuide, JoinDevice } from '@/types/system/installGuide'

/**
 * Menu walk of each browser
 * @type {Record<JoinDevice, InstallGuide>}
 */

const DEVICE_GUIDES: Record<JoinDevice, InstallGuide> = {
  iphone: IPHONE_GUIDE,
  samsung: SAMSUNG_GUIDE,
  android: ANDROID_GUIDE,
  desktop: DESKTOP_GUIDE,
}

/**
 * Single screen guide
 * @param {GuideView | null} view - Screen drawn
 * @param {string} caption - Words under it
 * @return {InstallGuide | null} - Guide if any
 */

const single = (view: GuideView | null, caption: string): InstallGuide | null =>
  view ? { screens: [{ view, caption }] } : null

/**
 * Guide drawn under a stage
 * @param {JoinStage} stage - Talk stage
 * @param {JoinDevice | null} device - Known browser
 * @return {InstallGuide | null} - Guide if any
 */

export const guideOf = (stage: JoinStage, device: JoinDevice | null): InstallGuide | null => {
  if (stage === 'apple') return IPHONE_GUIDE
  if (stage === 'appleHelp') return IPHONE_HELP_GUIDE
  if (!device) return null
  if (stage === 'manual') return DEVICE_GUIDES[device]
  if (stage === 'open') return single(HOME_VIEWS[device], AFTER_CAPTIONS.home)

  return stage === 'notify' ? single(ALERT_VIEWS[device], AFTER_CAPTIONS.alert) : null
}
