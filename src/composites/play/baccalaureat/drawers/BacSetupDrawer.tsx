'use client'

import { useState } from 'react'

import { InfoHint } from '@/components/elements/feedback/InfoHint'
import { Toggle } from '@/components/elements/forms/inputs/Toggle'
import { clockLabel } from '@/composites/play/baccalaureat/hud/clockLabel'
import type { PlaySetupProps } from '@/composites/play/registry'
import { PlaySetupDrawer } from '@/composites/play/setup/PlaySetupDrawer'
import {
  SetupChips,
  SetupLetters,
  SetupPicks,
  SetupSection,
} from '@/composites/play/setup/PlaySetupFields'
import { baccalaureatSettingsOf, isCustomCategory } from '@/core/lib/play/baccalaureat/settings'
import {
  BAC_SETUP_COPY,
  BACCALAUREAT_CATEGORIES,
  BACCALAUREAT_PACKS,
  BACCALAUREAT_SETTINGS,
  BACCALAUREAT_SHARING,
  fillPlayMessage,
} from '@/declarations/play'
import type { BaccalaureatCategoryKey, BaccalaureatSharingKey } from '@/declarations/play'
import { BAC_SETUP, FIELD_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'
import { PlayGames } from '@/utils/constants/games/play'

// Choice meaning a single game
const NO_TOURNAMENT = 0

// Tabs of the drawer
const TABS = [
  { value: 'categories', label: BAC_SETUP_COPY.tabCategories, icon: 'playCategories' as const },
  { value: 'letters', label: BAC_SETUP_COPY.tabLetters, icon: 'playLetters' as const },
  { value: 'rounds', label: BAC_SETUP_COPY.tabRounds, icon: 'playRounds' as const },
  { value: 'tournament', label: BAC_SETUP_COPY.tabTournament, icon: 'playBracket' as const },
]

// Sharing rule chips
const SHARING = (Object.keys(BACCALAUREAT_SHARING) as BaccalaureatSharingKey[]).map((key) => ({
  value: key,
  label: BACCALAUREAT_SHARING[key].label,
}))

// Every catalogue category as a chip
const CATEGORY_OPTIONS = (Object.keys(BACCALAUREAT_CATEGORIES) as BaccalaureatCategoryKey[]).map(
  (key) => ({ value: key, label: BACCALAUREAT_CATEGORIES[key].label })
)

// Ready-made lists that fill the pick
const CATEGORY_LISTS = (['classic', 'popCulture', 'twitch'] as const).map((key) => ({
  label: BACCALAUREAT_PACKS[key].label,
  categories: [...BACCALAUREAT_PACKS[key].categories] as BaccalaureatCategoryKey[],
}))

// Clock presets as chips
const CLOCKS = BACCALAUREAT_SETTINGS.roundPresets.map((preset) => ({
  value: preset,
  label: clockLabel(preset),
}))

/**
 * Body sent to open the game
 * @typedef {Object} BacSetup
 */

export interface BacSetup {
  settings: {
    letters: string[]
    stop: boolean
    autoStop: boolean
    roundSeconds: number
    rounds: number
    categories: BaccalaureatCategoryKey[]
    sharedRule: BaccalaureatSharingKey
  }
  games: number
}

/**
 * Rules picked before a Baccalaureat game opens, one tab per theme
 * @param {PlaySetupProps} props - Drawer state and handlers
 * @return {JSX.Element}
 */

export const BacSetupDrawer = ({ open, isSaving, onClose, onSubmit, current }: PlaySetupProps) => {
  const { alphabet, tournament } = BACCALAUREAT_SETTINGS
  // Rules on screen, stored ones when editing
  const start = baccalaureatSettingsOf(current?.settings ?? null)
  // Host-written ones stay, they count in the limit
  const customs = start.categories.filter((entry) => isCustomCategory(entry.id)).length
  const [categories, setCategories] = useState(
    start.categories
      .filter((entry) => !isCustomCategory(entry.id))
      .map((entry) => entry.id) as BaccalaureatCategoryKey[]
  )
  const { min, max } = BACCALAUREAT_SETTINGS.categories
  const total = categories.length + customs
  // Adding stops at the limit, removing always works
  const pickCategories = (next: BaccalaureatCategoryKey[]) =>
    setCategories(next.length < categories.length ? next : next.slice(0, max - customs))
  const [sharedRule, setSharedRule] = useState(start.sharedRule)
  const [letters, setLetters] = useState<string[]>(start.letters)
  const [stop, setStop] = useState(start.stop)
  const [autoStop, setAutoStop] = useState(start.autoStop)
  const [seconds, setSeconds] = useState(start.roundSeconds)
  const rounds = start.rounds
  const [games, setGames] = useState(current?.tournamentGames ?? NO_TOURNAMENT)

  const isTournament = games !== NO_TOURNAMENT
  const played = isTournament ? tournament.rounds : rounds
  const isShort = letters.length < played
  const submit = () =>
    onSubmit({
      settings: {
        letters,
        stop,
        autoStop: stop && autoStop,
        roundSeconds: seconds,
        rounds: played,
        categories,
        sharedRule,
      },
      games,
    } satisfies BacSetup)
  const tournaments = [
    {
      games: NO_TOURNAMENT,
      title: BAC_SETUP_COPY.tournamentNone,
      note: BAC_SETUP_COPY.tournamentNoneNote,
    },
    ...tournament.games.map((count) => ({
      games: count,
      title: fillPlayMessage(BAC_SETUP_COPY.tournamentGames, { games: count }),
      note: fillPlayMessage(BAC_SETUP_COPY.tournamentNote, { rounds: tournament.rounds }),
    })),
  ]

  return (
    <PlaySetupDrawer
      open={open}
      game={PlayGames.Baccalaureat}
      isSaving={isSaving}
      isEditing={Boolean(current)}
      canSubmit={!isShort && total >= min && total <= max}
      copy={BAC_SETUP_COPY}
      tabs={TABS}
      onClose={onClose}
      onSubmit={submit}
    >
      {(tab) => (
        <div className={BAC_SETUP.body}>
          {tab === 'categories' && (
            <SetupSection
              styles={BAC_SETUP}
              title={BAC_SETUP_COPY.categories}
              hint={BAC_SETUP_COPY.categoriesHint}
              aside={
                <span className={BAC_SETUP.count}>
                  {fillPlayMessage(BAC_SETUP_COPY.lettersCount, { count: total, total: max })}
                </span>
              }
            >
              <SetupPicks
                styles={BAC_SETUP}
                options={CATEGORY_OPTIONS}
                value={categories}
                onChange={pickCategories}
              />
              <div className={BAC_SETUP.quick}>
                {CATEGORY_LISTS.map((list) => (
                  <button
                    key={list.label}
                    type="button"
                    className={BAC_SETUP.quickButton}
                    onClick={() => setCategories(list.categories)}
                  >
                    {list.label}
                  </button>
                ))}
              </div>
              {total < min && (
                <p className={FIELD_STYLES.error}>
                  {fillPlayMessage(BAC_SETUP_COPY.categoriesRange, { min, max })}
                </p>
              )}
            </SetupSection>
          )}

          {tab === 'letters' && (
            <SetupSection
              styles={BAC_SETUP}
              title={BAC_SETUP_COPY.letters}
              aside={
                <span className={BAC_SETUP.count}>
                  {fillPlayMessage(BAC_SETUP_COPY.lettersCount, {
                    count: letters.length,
                    total: alphabet.length,
                  })}
                </span>
              }
            >
              <SetupLetters
                styles={BAC_SETUP}
                alphabet={alphabet}
                value={letters}
                onChange={setLetters}
                labels={{ all: BAC_SETUP_COPY.lettersAll, none: BAC_SETUP_COPY.lettersNone }}
              />
              {isShort && (
                <p className={FIELD_STYLES.error}>
                  {fillPlayMessage(BAC_SETUP_COPY.tooFewLetters, { count: played })}
                </p>
              )}
            </SetupSection>
          )}

          {tab === 'rounds' && (
            <>
              <SetupSection
                styles={BAC_SETUP}
                title={BAC_SETUP_COPY.roundSeconds}
                hint={BAC_SETUP_COPY.roundSecondsHint}
              >
                <SetupChips
                  styles={BAC_SETUP}
                  options={CLOCKS}
                  value={seconds}
                  onChange={setSeconds}
                />
              </SetupSection>

              <SetupSection
                styles={BAC_SETUP}
                title={BAC_SETUP_COPY.sharing}
                hint={BAC_SETUP_COPY.sharingHint}
              >
                <SetupChips
                  styles={BAC_SETUP}
                  options={SHARING}
                  value={sharedRule}
                  onChange={setSharedRule}
                />
              </SetupSection>

              <SetupSection
                styles={BAC_SETUP}
                title={BAC_SETUP_COPY.stop}
                hint={BAC_SETUP_COPY.stopHint}
              >
                <div className={BAC_SETUP.switchRow}>
                  <span className={BAC_SETUP.switchLabel}>{BAC_SETUP_COPY.stopEnable}</span>
                  <Toggle
                    bare
                    checked={stop}
                    onChange={setStop}
                    label={BAC_SETUP_COPY.stopEnable}
                  />
                </div>
                {stop && (
                  <div className={BAC_SETUP.switchRow}>
                    <span className={FIELD_STYLES.labelRow}>
                      <span className={BAC_SETUP.switchLabel}>{BAC_SETUP_COPY.autoStop}</span>
                      <InfoHint text={BAC_SETUP_COPY.autoStopHint} align="start" />
                    </span>
                    <Toggle
                      bare
                      checked={autoStop}
                      onChange={setAutoStop}
                      label={BAC_SETUP_COPY.autoStop}
                    />
                  </div>
                )}
              </SetupSection>
            </>
          )}

          {tab === 'tournament' && (
            <SetupSection
              styles={BAC_SETUP}
              title={BAC_SETUP_COPY.tournament}
              hint={BAC_SETUP_COPY.tournamentHint}
            >
              <div className={BAC_SETUP.cards}>
                {tournaments.map((entry) => (
                  <button
                    key={entry.games}
                    type="button"
                    aria-pressed={entry.games === games}
                    className={cn(BAC_SETUP.card, entry.games === games && BAC_SETUP.cardOn)}
                    onClick={() => setGames(entry.games)}
                  >
                    <span className={BAC_SETUP.cardTitle}>{entry.title}</span>
                    <span className={BAC_SETUP.cardNote}>{entry.note}</span>
                  </button>
                ))}
              </div>
            </SetupSection>
          )}
        </div>
      )}
    </PlaySetupDrawer>
  )
}
