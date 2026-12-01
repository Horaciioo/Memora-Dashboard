import type { ComponentType } from 'react'
import {
  AdminGlyph,
  EmployeGlyph,
  JuniorGlyph,
  ModeratorGlyph,
  ResponsableGlyph,
  type FrameTone,
} from '@/components/elements/display/glyphs/BrandGlyphs'
import { ICONS, isIconName } from '@/declarations/ui/glyphs/icons'
import type { LucideIcon } from '@/declarations/ui/glyphs/icons'
import type { MemberFunction, MemberSummary } from '@/types/people/members'
import { MemberRoles } from '@/utils/constants/access/hierarchy'
import type { MemberRoleName } from '@/utils/constants/access/hierarchy'
import { FunctionKinds } from '@/utils/constants/organisation/workflow'

// Role glyph
type RoleGlyphComponent = ComponentType<{ className?: string; tone?: FrameTone }>

/**
 * Glyph and own tint of each role
 * @type {Record<MemberRoleName, { glyph: RoleGlyphComponent, tone: FrameTone, tinted: boolean }>}
 */

export const ROLE_EMBLEMS: Record<
  MemberRoleName,
  { glyph: RoleGlyphComponent; tone: FrameTone; tinted: boolean }
> = {
  // Holds no function
  [MemberRoles.Admin]: { glyph: AdminGlyph, tone: 'ADMIN', tinted: false },
  [MemberRoles.Employe]: { glyph: EmployeGlyph, tone: 'EMPLOYE', tinted: false },
  [MemberRoles.Responsable]: { glyph: ResponsableGlyph, tone: 'RESPONSABLE', tinted: true },
  [MemberRoles.Moderateur]: { glyph: ModeratorGlyph, tone: 'DIVISION', tinted: true },
  [MemberRoles.Junior]: { glyph: JuniorGlyph, tone: 'brand', tinted: true },
}

/**
 * Tint a principal function lends to the role glyph
 * @type {Partial<Record<string, FrameTone>>}
 */

export const FUNCTION_TINTS: Partial<Record<string, FrameTone>> = {
  functionDiscord: 'DISCORD',
  functionLive: 'LIVE',
  functionAnimator: 'ANIMATOR',
  functionJuniorDiscord: 'DISCORD_JUNIOR',
  functionJuniorLive: 'LIVE_JUNIOR',
  functionJuniorAnimator: 'ANIMATOR_JUNIOR',
  functionJuniorLead: 'RESPONSABLE_JUNIOR',
}

/**
 * Cord tone worn by juniors
 * @type {Partial<Record<FrameTone, FrameTone>>}
 */

const JUNIOR_TONES: Partial<Record<FrameTone, FrameTone>> = {
  brand: 'brand_JUNIOR',
  DISCORD: 'DISCORD_JUNIOR',
  LIVE: 'LIVE_JUNIOR',
  ANIMATOR: 'ANIMATOR_JUNIOR',
}

/**
 * Tint of a member's role glyph
 * @param {{ role: MemberRoleName, functions: Pick<MemberFunction, 'kind' | 'icon'>[] }} member - Role and functions held
 * @return {FrameTone} - Tint to paint
 */

export const roleTone = (member: {
  role: MemberRoleName
  functions: Pick<MemberFunction, 'kind' | 'icon'>[]
}): FrameTone => {
  const emblem = ROLE_EMBLEMS[member.role]
  if (!emblem.tinted) return emblem.tone

  const lending = member.functions.find(
    (entry) => entry.kind === FunctionKinds.Primary && entry.icon && FUNCTION_TINTS[entry.icon]
  )
  const tone = (lending?.icon && FUNCTION_TINTS[lending.icon]) || emblem.tone

  if (member.role !== MemberRoles.Junior) return tone

  return JUNIOR_TONES[tone] ?? tone
}

/**
 * Glyph of one function
 * @param {MemberFunction} entry - Held function
 * @return {LucideIcon | null} - Glyph component
 */

export const functionGlyph = (entry: Pick<MemberFunction, 'icon'>): LucideIcon | null =>
  entry.icon && isIconName(entry.icon) ? ICONS[entry.icon] : null
