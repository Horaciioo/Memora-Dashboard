import { PermissionEffects } from '@/utils/constants/access/effects'
import type { PermissionEffectName } from '@/utils/constants/organisation/workflow'
import { isPermissionName, prunePermissions } from '@/utils/constants/access/permissions'
import type { PermissionName } from '@/utils/constants/access/permissions'

/**
 * Where permission stands on holder
 * @type {'inherited' | 'allowed' | 'denied'}
 */

export type PermissionState = 'inherited' | 'allowed' | 'denied'

/**
 * Draft of permissions differing from inheritance
 * @type {Partial<Record<PermissionName, PermissionState>>}
 */

export type PermissionDraft = Partial<Record<PermissionName, PermissionState>>

/**
 * One stored allow or deny
 * @typedef {Object} PermissionOverwrite
 * @property {PermissionName} permission - Permission key
 * @property {PermissionEffectName} effect - Allow or deny
 */

export interface PermissionOverwrite {
  permission: PermissionName
  effect: PermissionEffectName
}

/**
 * Overwrites sharing resolution step
 * @type {PermissionOverwrite[][]}
 */

export type PermissionGroup = PermissionOverwrite[][]

/**
 * Fold one resolution step
 * @param {Set<PermissionName>} granted - Permissions held so far
 * @param {PermissionGroup} group - Overwrites sharing the step
 * @return {void} - Folded in place
 */

const foldGroup = (granted: Set<PermissionName>, group: PermissionGroup): void => {
  const holders = group.flat()

  // Denies first
  for (const entry of holders) {
    if (entry.effect === PermissionEffects.Deny) granted.delete(entry.permission)
  }

  for (const entry of holders) {
    if (entry.effect === PermissionEffects.Allow) granted.add(entry.permission)
  }
}

/**
 * Resolve what a member effectively holds
 * @param {Iterable<PermissionName>} base - Union of the role & function grants
 * @param {PermissionGroup[]} steps - Overwrite steps
 * @return {PermissionName[]} - Effective permissions
 */

export const resolveGrants = (
  base: Iterable<PermissionName>,
  steps: PermissionGroup[]
): PermissionName[] => {
  const granted = new Set(base)

  for (const step of steps) foldGroup(granted, step)

  // Refinement needs page permission it refines
  return prunePermissions(granted)
}

/**
 * Overwrite layers of one holder
 * @type {Record<string, PermissionOverwrite[]>}
 */

export type PermissionLayers = Record<string, PermissionOverwrite[]>

/**
 * Key one layer is stored under
 * @param {string | null} youtuberId - Creator identifier
 * @return {string} - Layer key
 */

export const layerKey = (youtuberId: string | null): string => youtuberId ?? ''

/**
 * Read state of permission in draft
 * @param {PermissionDraft} draft - Current draft
 * @param {PermissionName} permission - Permission key
 * @return {PermissionState} - Resolved state
 */

export const stateOf = (draft: PermissionDraft, permission: PermissionName): PermissionState =>
  draft[permission] ?? 'inherited'

/**
 * Stored overwrites as picker draft
 * @param {PermissionOverwrite[]} overwrites - Stored overwrites
 * @return {PermissionDraft} - Draft
 */

export const toDraft = (overwrites: PermissionOverwrite[]): PermissionDraft =>
  Object.fromEntries(
    overwrites
      .filter((entry) => isPermissionName(entry.permission))
      .map((entry) => [
        entry.permission,
        entry.effect === PermissionEffects.Allow ? 'allowed' : 'denied',
      ])
  )

/**
 * Read overwrites out of draft
 * @param {PermissionDraft} draft - Current draft
 * @return {PermissionOverwrite[]} - Overwrites to persist
 */

export const fromDraft = (draft: PermissionDraft): PermissionOverwrite[] =>
  (Object.keys(draft) as PermissionName[])
    .filter((permission) => isPermissionName(permission) && draft[permission] !== 'inherited')
    .map((permission) => ({
      permission,
      effect: draft[permission] === 'allowed' ? PermissionEffects.Allow : PermissionEffects.Deny,
    }))

/**
 * Count draft entries differing from baseline
 * @param {PermissionDraft} draft - Current draft
 * @param {PermissionDraft} saved - Draft as last stored
 * @return {number} - Change count
 */

export const countChanges = (draft: PermissionDraft, saved: PermissionDraft): number => {
  const keys = new Set([...Object.keys(draft), ...Object.keys(saved)]) as Set<PermissionName>

  return [...keys].filter((permission) => stateOf(draft, permission) !== stateOf(saved, permission))
    .length
}
