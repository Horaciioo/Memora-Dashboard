import type { ComponentType } from 'react'

import { ReferentFunctionGlyph } from '@/components/elements/display/glyphs/BrandGlyphs'
import { CoordinatorGlyph } from '@/components/elements/display/glyphs/LiveGlyphs'
import { ROLE_EMBLEMS } from '@/declarations/members/profiles'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import type { MemoraRank } from '@/types/live/chat'
import { MemberRoles } from '@/utils/constants/access/hierarchy'

type TeamSectionIcon = ComponentType<{ className?: string }>

/**
 * Mod View teammate seat
 * @typedef {MemoraRank | 'coordinator'} TeamRole
 */

export type TeamRole = MemoraRank | 'coordinator'

// Bright tone of each seat
const SHINE = {
  moderator: '[--shine:var(--color-apple-green)]',
  junior: '[--shine:color-mix(in_srgb,var(--color-apple-green)_65%,var(--color-surface))]',
  coordinator: '[--shine:var(--color-gold-400)]',
  responsable: '[--shine:var(--color-apple-orange)]',
  admin: '[--shine:var(--color-apple-red)]',
} as const

export const TEAM_JUNIOR_TONE = `team-shimmer ${SHINE.junior}`

const roleTone = (role: TeamRole) => ({
  // Name with light band
  tone: `team-shimmer ${SHINE[role]}`,
  // Glyph in the same colour
  glyph: `team-glyph ${SHINE[role]}`,
})

/**
 * Colour & glyph per team role
 * @type {Record<TeamRole, { label: string, icon: IconName, tone: string, glyph: string }>}
 */

export const TEAM_ROLES: Record<
  TeamRole,
  { label: string; icon: IconName; tone: string; glyph: string }
> = {
  moderator: { label: 'Modérateur', icon: 'shield', ...roleTone('moderator') },
  coordinator: { label: 'Coordinateur', icon: 'coordinator', ...roleTone('coordinator') },
  responsable: { label: 'Responsable', icon: 'legacy', ...roleTone('responsable') },
  admin: { label: 'Admin', icon: 'crown', ...roleTone('admin') },
}

/**
 * Role a teammate shows right now
 * @param {MemoraRank | undefined} rank - Memora rank
 * @param {boolean} isCoordinator - Coordinating the live
 * @return {TeamRole | null} - Role
 */

export const roleOf = (rank: MemoraRank | undefined, isCoordinator: boolean): TeamRole | null =>
  isCoordinator ? 'coordinator' : (rank ?? null)

/**
 * Section of the team list
 * @typedef {'administration' | 'coordination' | 'referents' | 'moderators' | 'juniors'} TeamSection
 */

export type TeamSection = 'administration' | 'coordination' | 'referents' | 'moderators' | 'juniors'

// Sections in order
export const TEAM_SECTIONS: {
  key: TeamSection
  label: string
  glyph: TeamSectionIcon
}[] = [
  {
    key: 'administration',
    label: 'Administration',
    glyph: ROLE_EMBLEMS[MemberRoles.Admin].glyph,
  },
  {
    key: 'coordination',
    label: 'Coordination',
    glyph: CoordinatorGlyph,
  },
  {
    key: 'referents',
    label: 'Référents',
    glyph: ReferentFunctionGlyph,
  },
  {
    key: 'moderators',
    label: 'Modérateurs',
    glyph: ROLE_EMBLEMS[MemberRoles.Moderateur].glyph,
  },
  {
    key: 'juniors',
    label: 'Juniors',
    glyph: ROLE_EMBLEMS[MemberRoles.Junior].glyph,
  },
]

/**
 * Section a teammate sits in
 * @param {{ rank?: MemoraRank, isReferent?: boolean }} member - Teammate
 * @param {boolean} isCoordinator - Coordinating the live
 * @return {TeamSection} - Section
 */

export const sectionOf = (
  member: { rank?: MemoraRank; isReferent?: boolean },
  isCoordinator: boolean
): TeamSection => {
  if (isCoordinator) return 'coordination'
  if (member.rank === 'admin' || member.rank === 'responsable') return 'administration'
  if (!member.rank) return 'juniors'

  return member.isReferent ? 'referents' : 'moderators'
}

// Order of the team list
export const TEAM_ORDER: TeamRole[] = ['coordinator', 'admin', 'responsable', 'moderator']
