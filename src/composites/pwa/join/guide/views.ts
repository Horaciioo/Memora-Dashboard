import { DroidBar, DroidMenu } from '@/composites/pwa/join/guide/android/ChromeBrowser'
import {
  DroidAlert,
  DroidDialog,
  DroidHome,
} from '@/composites/pwa/join/guide/android/ChromeSystem'
import { DeskAlert, DeskBar, DeskMenu } from '@/composites/pwa/join/guide/desktop/DesktopViews'
import { IosBar, IosMenu } from '@/composites/pwa/join/guide/ios/IosBrowser'
import { IosEdit, IosMore, IosShare } from '@/composites/pwa/join/guide/ios/IosShareViews'
import { IosAlert, IosConfirm, IosHome } from '@/composites/pwa/join/guide/ios/IosSystem'
import { OneAddTo, OneBar, OneMenu } from '@/composites/pwa/join/guide/samsung/SamsungBrowser'
import { OneAlert, OneConfirm, OneHome } from '@/composites/pwa/join/guide/samsung/SamsungSystem'
import type { GuideView } from '@/types/system/installGuide'

/**
 * Component drawing each screen
 * @type {Record<GuideView, () => JSX.Element>}
 */

export const GUIDE_VIEWS: Record<GuideView, () => React.JSX.Element> = {
  iosBar: IosBar,
  iosMenu: IosMenu,
  iosShare: IosShare,
  iosConfirm: IosConfirm,
  iosMore: IosMore,
  iosEdit: IosEdit,
  iosHome: IosHome,
  iosAlert: IosAlert,
  oneBar: OneBar,
  oneMenu: OneMenu,
  oneAddTo: OneAddTo,
  oneConfirm: OneConfirm,
  oneHome: OneHome,
  oneAlert: OneAlert,
  droidBar: DroidBar,
  droidMenu: DroidMenu,
  droidDialog: DroidDialog,
  droidHome: DroidHome,
  droidAlert: DroidAlert,
  deskBar: DeskBar,
  deskMenu: DeskMenu,
  deskAlert: DeskAlert,
}
