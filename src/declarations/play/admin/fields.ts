import { toOptions } from '@/core/lib/forms/options'
import { PLAY_GAMES } from '@/declarations/play/games'
import { PLAY_SETTINGS } from '@/declarations/play/settings'
import type { FieldDefinition } from '@/types/content/forms'
import { PLAY_MEMBER_COPY } from '@/declarations/play/admin/member'

/**
 * Non-game targets of the admin gestures
 * @type {Record<string, string>}
 */

export const PLAY_ADMIN_TARGETS = { global: 'global', all: 'all' } as const

// Game alone
const GAME_FIELD: FieldDefinition = {
  name: 'game',
  kind: 'select',
  label: PLAY_MEMBER_COPY.gameField,
  required: true,
  options: toOptions(PLAY_GAMES),
}

// Global line first, then each game
const TARGET_FIELD: FieldDefinition = {
  ...GAME_FIELD,
  label: PLAY_MEMBER_COPY.targetField,
  options: [
    { value: PLAY_ADMIN_TARGETS.global, label: PLAY_MEMBER_COPY.global },
    ...toOptions(PLAY_GAMES),
  ],
}

// One record counter
const counter = (name: string, label: string): FieldDefinition => ({
  name,
  kind: 'number',
  label,
  required: true,
  min: 0,
  max: PLAY_SETTINGS.admin.maxCounter,
})

/**
 * Drawers of the Play admin
 * @type {Record<PlayAdminDrawer, FieldDefinition[]>}
 */

export type PlayAdminDrawer = 'xp' | 'level' | 'stats' | 'reset' | 'ban'

export const PLAY_ADMIN_FIELDS: Record<PlayAdminDrawer, FieldDefinition[]> = {
  xp: [
    TARGET_FIELD,
    {
      name: 'amount',
      kind: 'number',
      label: PLAY_MEMBER_COPY.amountField,
      hint: PLAY_MEMBER_COPY.amountHint,
      required: true,
      min: -PLAY_SETTINGS.admin.maxXpChange,
      max: PLAY_SETTINGS.admin.maxXpChange,
    },
  ],
  level: [
    TARGET_FIELD,
    {
      name: 'level',
      kind: 'number',
      label: PLAY_MEMBER_COPY.levelField,
      required: true,
      min: 1,
      max: PLAY_SETTINGS.levels.max,
    },
  ],
  stats: [
    GAME_FIELD,
    counter('wins', PLAY_MEMBER_COPY.winsField),
    counter('draws', PLAY_MEMBER_COPY.drawsField),
    counter('losses', PLAY_MEMBER_COPY.lossesField),
    counter('streak', PLAY_MEMBER_COPY.streakField),
  ],
  reset: [TARGET_FIELD],
  ban: [
    {
      name: 'reason',
      kind: 'textarea',
      label: PLAY_MEMBER_COPY.reasonField,
      required: true,
    },
  ],
}
