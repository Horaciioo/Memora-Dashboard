import type { ModeratingNowView } from '@/types/live/moderation'
import type { PermissionLayers } from '@/core/lib/permissions'
import type { ActivityEntry } from '@/core/services/system/activity/ActivityService'
import type { FieldDefinition } from '@/types/content/forms'
import type { PlayAdminState } from '@/types/games/play/admin'
import type { PlayPresence } from '@/types/games/play/lobby'
import type { MemberModerationView as MemberModerationViewData } from '@/types/live/moderation'
import type { MemberAdminState, MemberDetail, MemberParticipation } from '@/types/people/members'
import type { PermissionName } from '@/utils/constants/access/permissions'

export interface MemberFileTabsProps {
  detail: MemberDetail
  recruitmentSessionId: string | null
  memberFields: FieldDefinition[]
  noteFields: FieldDefinition[]
  socialFields: FieldDefinition[]
  absenceFields: FieldDefinition[]
  activity: ActivityEntry[]
  overrides: PermissionLayers
  inherited: Record<string, PermissionName[]>
  canUpdate: boolean
  canReadNotes: boolean
  canWriteNotes: boolean
  canReadLogs: boolean
  canManageAccess: boolean
  canPostAbsence: boolean
  // Moderation history
  moderation?: MemberModerationViewData | null
  canOpenReports: boolean
  canDeleteLives: boolean
  // Heavy gestures
  adminState: MemberAdminState | null
  canDelete: boolean
  // Memora Play
  participations: MemberParticipation[]
  playPresence: PlayPresence | null
  moderating: ModeratingNowView | null
  playAdmin: PlayAdminState | null
}
