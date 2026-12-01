import { useState } from 'react'

import { INLINE_FIELD_NAMES, memberEntries } from '@/composites/members/file/entries'
import type { AdminView } from '@/composites/members/file/tabs/AdminTab'
import type { LogView } from '@/composites/members/file/tabs/LogsTab'
import type { MemberFileTabsProps } from '@/composites/members/file/types'
import { useMemberDeparture } from '@/composites/members/file/hooks/useMemberDeparture'
import { useMemberFileDialogs } from '@/composites/members/file/hooks/useMemberFileDialogs'
import { useMemberIdentity } from '@/composites/members/file/hooks/useMemberIdentity'
import { useMemberFile } from '@/core/hooks/data/people/useMemberFile'
import { useAuthContext } from '@/managers/infrastructure/Security/AuthManager'
import type { FieldValue } from '@/types/content/forms'

/**
 * File tabs shared state
 * @param {MemberFileTabsProps} props - File props
 * @return {Object} - Props with hooks & derived values
 */

export const useMemberFileState = (props: MemberFileTabsProps) => {
  const { detail, overrides, memberFields, canUpdate, adminState, moderation } = props
  const { session } = useAuthContext()
  const file = useMemberFile(detail, overrides)
  const dialogs = useMemberFileDialogs(file.clearIssues)
  const identity = useMemberIdentity(detail.values, file)
  const departure = useMemberDeparture(detail.summary.id, adminState)
  const [tab, setTab] = useState('overview')
  const [logView, setLogView] = useState<LogView>(
    moderation === undefined ? 'activity' : 'moderation'
  )
  const [adminView, setAdminView] = useState<AdminView>(adminState ? 'admin' : 'play')

  const { summary } = detail
  // Root account edited by holder only
  const isLocked = summary.isRoot && !session?.isRoot
  const { rail, boxes } = memberEntries({
    fields: memberFields,
    values: identity.values,
    summary,
    isErased: Boolean(detail.erased),
  })

  return {
    ...props,
    summary,
    file,
    dialogs,
    identity,
    departure,
    tab,
    setTab,
    logView,
    setLogView,
    adminView,
    setAdminView,
    isLocked,
    canEdit: canUpdate && !isLocked,
    // Member tends own social rows
    canWriteSocials: canUpdate || session?.id === summary.id,
    saveField: (name: string, value: FieldValue) => identity.save({ [name]: value }),
    rail,
    boxes,
    identityFields: memberFields.filter((field) => !INLINE_FIELD_NAMES.has(field.name)),
    roleField: memberFields.find((field) => field.name === 'role'),
  }
}

export type MemberFileState = ReturnType<typeof useMemberFileState>
