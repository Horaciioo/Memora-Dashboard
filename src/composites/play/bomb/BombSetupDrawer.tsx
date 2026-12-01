'use client'

import { useState } from 'react'

import type { PlaySetupProps } from '@/composites/play/registry'
import { PlaySetupDrawer } from '@/composites/play/setup/PlaySetupDrawer'
import { SetupLetters, SetupSection, SetupStepper } from '@/composites/play/setup/PlaySetupFields'
import { bombSettingsOf } from '@/core/lib/play/bomb/settings'
import type { BombGameSettings } from '@/core/lib/play/bomb/settings'
import { BOMB_SETTINGS, BOMB_SETUP_COPY, fillPlayMessage, PLAY_ERRORS } from '@/declarations/play'
import { BOMB_SETUP, FIELD_STYLES } from '@/declarations/ui/variants'
import { PlayGames } from '@/utils/constants/games/play'

// Dictionary, lives and turn length are voted at launch
const TABS = [{ value: 'rules', label: BOMB_SETUP_COPY.tabRules, icon: 'playRules' as const }]

/**
 * Rules picked before a Bomb Party game opens, as on jklm
 * @param {PlaySetupProps} props - Drawer state and handlers
 * @return {JSX.Element}
 */

export const BombSetupDrawer = ({ open, isSaving, onClose, onSubmit, current }: PlaySetupProps) => {
  const [settings, setSettings] = useState<BombGameSettings>(() =>
    bombSettingsOf(current?.settings ?? null)
  )
  const set =
    <K extends keyof BombGameSettings>(key: K) =>
    (value: BombGameSettings[K]) =>
      setSettings((current) => ({ ...current, [key]: value }))
  const steps = { less: BOMB_SETUP_COPY.less, more: BOMB_SETUP_COPY.more }

  return (
    <PlaySetupDrawer
      open={open}
      game={PlayGames.Bomb}
      isSaving={isSaving}
      isEditing={Boolean(current)}
      canSubmit={settings.bonusAlphabet.length > 0}
      copy={BOMB_SETUP_COPY}
      tabs={TABS}
      onClose={onClose}
      onSubmit={() => onSubmit({ settings })}
    >
      {() => (
        <div className={BOMB_SETUP.body}>
          <SetupSection
            styles={BOMB_SETUP}
            title={BOMB_SETUP_COPY.maxLives}
            hint={BOMB_SETUP_COPY.maxLivesHint}
          >
            <SetupStepper
              styles={BOMB_SETUP}
              value={settings.maxLives}
              range={{ ...BOMB_SETTINGS.maxLives, min: settings.startLives }}
              onChange={set('maxLives')}
              labels={steps}
            />
          </SetupSection>
          <SetupSection
            styles={BOMB_SETUP}
            title={BOMB_SETUP_COPY.promptAge}
            hint={BOMB_SETUP_COPY.promptAgeHint}
          >
            <SetupStepper
              styles={BOMB_SETUP}
              value={settings.promptAge}
              range={BOMB_SETTINGS.promptAge}
              display={fillPlayMessage(BOMB_SETUP_COPY.turns, { count: settings.promptAge })}
              onChange={set('promptAge')}
              labels={steps}
            />
          </SetupSection>
          <SetupSection
            styles={BOMB_SETUP}
            title={BOMB_SETUP_COPY.bonus}
            hint={BOMB_SETUP_COPY.bonusHint}
            aside={
              <span className={BOMB_SETUP.count}>
                {fillPlayMessage(BOMB_SETUP_COPY.bonusCount, {
                  count: settings.bonusAlphabet.length,
                  total: BOMB_SETTINGS.alphabet.length,
                })}
              </span>
            }
          >
            <SetupLetters
              styles={BOMB_SETUP}
              alphabet={BOMB_SETTINGS.alphabet}
              value={settings.bonusAlphabet}
              onChange={set('bonusAlphabet')}
              labels={BOMB_SETUP_COPY}
            />
            {!settings.bonusAlphabet.length && (
              <p className={FIELD_STYLES.error}>{PLAY_ERRORS.bonusEmpty}</p>
            )}
          </SetupSection>
        </div>
      )}
    </PlaySetupDrawer>
  )
}
