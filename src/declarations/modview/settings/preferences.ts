import { MODVIEW_DEFAULT_ACTIONS } from '@/declarations/modview/actions/actions'
import { MODVIEW_MOBILE_PAGES } from '@/declarations/modview/mobile'
import { MODVIEW_PERSONAL } from '@/declarations/modview/settings/personal'
import type { ModActionConfig, ModLastReasons, ModSavedReason } from '@/types/live/actions'
import type { ModBadword, ModChatButton, ModPreferences } from '@/types/live/preferences'

/**
 * One preference rule
 * @typedef {{ kind: 'toggle', default: boolean } | { kind: 'choice', options: readonly string[], default: string } | { kind: 'actions', default: readonly ModActionConfig[] } | { kind: 'words', max: number, default: readonly string[] } | { kind: 'badwords', max: number, default: readonly ModBadword[] } | { kind: 'order', default: readonly string[] } | { kind: 'chatButtons', home: 'account' | 'channel', default: readonly ModChatButton[] } | { kind: 'reasons', home: 'account', default: readonly ModSavedReason[] } | { kind: 'lastReasons', home: 'account', default: ModLastReasons }} PreferenceDefinition
 */

export type PreferenceDefinition =
  | { kind: 'toggle'; default: boolean }
  | { kind: 'choice'; options: readonly string[]; default: string }
  | { kind: 'actions'; default: readonly ModActionConfig[] }
  | { kind: 'words'; max: number; default: readonly string[] }
  | { kind: 'badwords'; max: number; default: readonly ModBadword[] }
  | { kind: 'order'; default: readonly string[] }
  // Home pins the saved row
  | { kind: 'chatButtons'; home: 'account' | 'channel'; default: readonly ModChatButton[] }
  | { kind: 'reasons'; home: 'account'; default: readonly ModSavedReason[] }
  | { kind: 'lastReasons'; home: 'account'; default: ModLastReasons }

/**
 * Every Mod View preference
 * @type {Record<keyof ModPreferences, PreferenceDefinition>}
 */

export const MODVIEW_PREFERENCES = {
  timestamps: { kind: 'toggle', default: false },
  badges: { kind: 'toggle', default: true },
  deleted: { kind: 'toggle', default: true },
  firstMessages: { kind: 'toggle', default: true },
  mergeHistory: { kind: 'toggle', default: false },
  colouredNames: { kind: 'toggle', default: true },
  pauseMode: { kind: 'choice', options: ['hover', 'alt'], default: 'hover' },
  toolsPosition: { kind: 'choice', options: ['left', 'hover', 'right', 'card'], default: 'left' },
  repeatWords: { kind: 'words', max: MODVIEW_PERSONAL.maxRepeatWords, default: [] },
  badwords: { kind: 'badwords', max: MODVIEW_PERSONAL.maxBadwords, default: [] },
  actions: { kind: 'actions', default: MODVIEW_DEFAULT_ACTIONS },
  chatButtons: { kind: 'chatButtons', home: 'account', default: [] },
  channelChatButtons: { kind: 'chatButtons', home: 'channel', default: [] },
  savedReasons: { kind: 'reasons', home: 'account', default: [] },
  lastReasons: { kind: 'lastReasons', home: 'account', default: {} },
  confirmHarsh: { kind: 'toggle', default: true },
  hideBots: { kind: 'toggle', default: false },
  textSize: { kind: 'choice', options: ['small', 'normal', 'large'], default: 'normal' },
  density: { kind: 'choice', options: ['compact', 'normal', 'airy'], default: 'normal' },
  showStream: { kind: 'toggle', default: true },
  pageOrder: { kind: 'order', default: MODVIEW_MOBILE_PAGES },
} as const satisfies Record<keyof ModPreferences, PreferenceDefinition>
