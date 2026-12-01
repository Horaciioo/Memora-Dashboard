import 'server-only'
import type { CalendarFace } from '@/types/organisation/calendar'
import { titleBeforeName } from '@/utils/format/domains/calendar'

/**
 * Read the face of a member
 * @param {Object | null | undefined} member - Member row
 * @return {CalendarFace | null} - Face
 */

export const memberFace = (
  member: { displayName: string; avatarUrl: string | null } | null | undefined
): CalendarFace | null => (member ? { name: member.displayName, image: member.avatarUrl } : null)

/**
 * Read the face of a creator
 * @param {Object | null | undefined} creator - Creator row
 * @return {CalendarFace | null} - Face
 */

export const creatorFace = (
  creator: { name: string; avatarUrl: string | null } | null | undefined
): CalendarFace | null => (creator ? { name: creator.name, image: creator.avatarUrl } : null)

/**
 * Pick the face the title names, else the first one
 * @param {string} title - Entry title
 * @param {(CalendarFace | null)[]} faces - Candidates by priority
 * @return {CalendarFace | null} - Face
 */

export const pickFace = (title: string, faces: (CalendarFace | null)[]): CalendarFace | null => {
  const held = faces.filter((face) => face !== null)

  return held.find((face) => titleBeforeName(title, face.name) !== null) ?? held[0] ?? null
}
