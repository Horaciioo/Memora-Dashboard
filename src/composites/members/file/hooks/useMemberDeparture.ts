import { useSearchParams } from 'next/navigation'
import { useState } from 'react'

import type { SanctionInput } from '@/composites/members/admin/SanctionDrawer'
import { useMemberAdmin } from '@/core/hooks/data/people/useMemberAdmin'
import { ANNOUNCEMENT_PARAM } from '@/declarations/work/announcements'
import type { MemberAdminState } from '@/types/people/members'
import { DepartureKinds } from '@/utils/constants/access/hierarchy'
import type { DepartureKindName } from '@/utils/constants/access/hierarchy'

// Before the server state is known
const NO_ADMIN_STATE: MemberAdminState = {
  frozenAt: null,
  suspension: null,
  departure: null,
  isGone: false,
}

/**
 * Departure & sanction state
 * @param {string} memberId - Member id
 * @param {MemberAdminState | null} adminState - Heavy gestures state
 * @return {Object} - Gestures & dialog state
 */

export const useMemberDeparture = (memberId: string, adminState: MemberAdminState | null) => {
  const admin = useMemberAdmin(memberId, adminState ?? NO_ADMIN_STATE)
  const [isSanctioning, setIsSanctioning] = useState(false)
  // Arriving from announcements shows message
  const isFocused = useSearchParams().has(ANNOUNCEMENT_PARAM)
  const [message, setMessage] = useState<string | null>(
    isFocused ? (adminState?.departure?.body ?? null) : null
  )

  // Departure & its message
  const depart = async (kind: DepartureKindName) => {
    const departure = await admin.depart(kind)
    if (departure) setMessage(departure.body)

    return departure !== null
  }

  // Sanction from the drawer
  const sanction = ({ kind, until, reason }: SanctionInput) =>
    kind === 'temporary' ? admin.suspend(until, reason) : depart(DepartureKinds.Dismissal)

  return { admin, depart, sanction, message, setMessage, isSanctioning, setIsSanctioning }
}
