'use client'

import { useEffect, useRef } from 'react'

import { apiPatch } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { useAppearanceStore } from '@/core/store/appearance/appearance'
import { useColorVisionStore } from '@/core/store/appearance/colorVision'
import { useThemeStore } from '@/core/store/appearance/theme'
import type { DisplayPreferences } from '@/types/people/auth'

export interface DisplayPreferencesManagerProps {
  preferences: DisplayPreferences | null
}

/**
 * Display preferences across stores
 * @param {DisplayPreferences | null} preferences - Preferences stored on the account
 * @return {null} - No render
 */

export const DisplayPreferencesManager = ({ preferences }: DisplayPreferencesManagerProps) => {
  const theme = useThemeStore((state) => state.theme)
  const setTheme = useThemeStore((state) => state.setTheme)
  const fontScale = useAppearanceStore((state) => state.fontScale)
  const setFontScale = useAppearanceStore((state) => state.setFontScale)
  const colorVisionMode = useColorVisionStore((state) => state.colorVisionMode)
  const setColorVisionMode = useColorVisionStore((state) => state.setColorVisionMode)

  // Account known holdings
  const persisted = useRef<DisplayPreferences | null>(null)
  const settled = useRef(false)

  useEffect(() => {
    if (persisted.current || !preferences) return

    // Account wins unset browser
    if (preferences.theme) setTheme(preferences.theme)
    if (preferences.fontScale) setFontScale(preferences.fontScale)
    if (preferences.colorVision) setColorVisionMode(preferences.colorVision)

    persisted.current = {
      theme: preferences.theme ?? theme,
      fontScale: preferences.fontScale ?? fontScale,
      colorVision: preferences.colorVision ?? colorVisionMode,
    }
  }, [colorVisionMode, fontScale, preferences, setColorVisionMode, setFontScale, setTheme, theme])

  useEffect(() => {
    const known = persisted.current
    if (!known) return

    const matches =
      known.theme === theme &&
      known.fontScale === fontScale &&
      known.colorVision === colorVisionMode

    // Seeded value lands before later changes
    if (!settled.current) {
      settled.current = matches
      return
    }

    if (matches) return

    persisted.current = { theme, fontScale, colorVision: colorVisionMode }

    // Failed write costs only carry-over
    void apiPatch(API_ROUTES.displayPreferences, {
      theme,
      fontScale,
      colorVision: colorVisionMode,
    }).catch(() => undefined)
  }, [colorVisionMode, fontScale, theme])

  return null
}
