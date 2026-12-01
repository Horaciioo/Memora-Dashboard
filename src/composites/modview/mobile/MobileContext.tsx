'use client'

import { createContext, useContext } from 'react'

const MobileModContext = createContext(false)

export const MobileModProvider = MobileModContext.Provider

/**
 * Phone Mod View true
 * @return {boolean} - Phone layout in force
 */

export const useMobileMod = (): boolean => useContext(MobileModContext)

export interface MobileSlotValue {
  // Header corner for page controls
  slot: HTMLElement | null
  isActive: boolean
}

const MobileSlotContext = createContext<MobileSlotValue>({ slot: null, isActive: false })

export const MobileSlotProvider = MobileSlotContext.Provider

/**
 * Header corner of page
 * @return {MobileSlotValue} - Slot & whether the page shows
 */

export const useMobileSlot = (): MobileSlotValue => useContext(MobileSlotContext)
