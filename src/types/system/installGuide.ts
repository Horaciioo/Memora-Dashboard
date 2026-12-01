// Browser a guide draws
export type JoinDevice = 'iphone' | 'samsung' | 'android' | 'desktop'

// Drawn system screen
export type GuideView =
  | 'iosBar'
  | 'iosMenu'
  | 'iosShare'
  | 'iosConfirm'
  | 'iosMore'
  | 'iosEdit'
  | 'iosHome'
  | 'iosAlert'
  | 'oneBar'
  | 'oneMenu'
  | 'oneAddTo'
  | 'oneConfirm'
  | 'oneHome'
  | 'oneAlert'
  | 'droidBar'
  | 'droidMenu'
  | 'droidDialog'
  | 'droidHome'
  | 'droidAlert'
  | 'deskBar'
  | 'deskMenu'
  | 'deskAlert'

// One screen & its words
export interface GuideScreen {
  caption: string
  view: GuideView
}

// Words & screens of a step
export interface InstallGuide {
  lines?: readonly string[]
  screens: readonly GuideScreen[]
}
