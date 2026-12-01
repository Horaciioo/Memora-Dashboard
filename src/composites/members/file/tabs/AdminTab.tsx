import { SegmentedControl } from '@/components/elements/actions/SegmentedControl'
import { EditableDetailGrid } from '@/components/structures/inline/EditableDetailGrid'
import { Section } from '@/components/structures/page/Section'
import { RoleGlyph } from '@/composites/members/MemberBadges'
import { MemberAdminTab } from '@/composites/members/admin/MemberAdminTab'
import { optionLabel } from '@/composites/members/file/optionDisplay'
import { PlayAdminPanel } from '@/composites/play/member/PlayAdminPanel'
import type { MemberAdmin } from '@/core/hooks/data/people/useMemberAdmin'
import type { MemberFile } from '@/core/hooks/data/people/useMemberFile'
import { MEMBER_ADMIN_COPY } from '@/declarations/members/admin'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import { MEMBER_MODERATION } from '@/declarations/ui/variants'
import { PLAY_MEMBER_COPY } from '@/declarations/play/admin'
import type { PlayAdminState } from '@/types/games/play/admin'
import type { FieldDefinition, FieldValue, FormValues } from '@/types/content/forms'
import type { MemberAdminState, MemberSummary } from '@/types/people/members'
import type { DepartureKindName } from '@/utils/constants/access/hierarchy'

// Views of the Admin tab
export type AdminView = 'admin' | 'play'

interface AdminTabProps {
  view: AdminView
  onViewChange: (view: AdminView) => void
  summary: MemberSummary
  adminState: MemberAdminState | null
  playAdmin: PlayAdminState | null
  admin: MemberAdmin
  canDelete: boolean
  onDepart: (kind: DepartureKindName) => Promise<boolean>
  onShowMessage: (body: string) => void
  onSanction: () => void
  // Role editing
  role: {
    field: FieldDefinition
    values: FormValues
    issues: MemberFile['issues']
    canEdit: boolean
    onCommit: (name: string, value: FieldValue) => Promise<boolean>
  } | null
}

/**
 * Administration & Play views of the file
 * @param {Object} props - Tab
 * @param {AdminView} props.view - Open view
 * @param {(view: AdminView) => void} props.onViewChange - Switches view
 * @param {MemberSummary} props.summary - Member summary
 * @param {MemberAdminState | null} props.adminState - Heavy gestures state
 * @param {PlayAdminState | null} props.playAdmin - Play administration
 * @param {MemberAdmin} props.admin - Heavy gestures
 * @param {boolean} props.canDelete - Viewer may delete the account
 * @param {(kind: DepartureKindName) => Promise<boolean>} props.onDepart - Records a departure
 * @param {(body: string) => void} props.onShowMessage - Shows the departure message
 * @param {() => void} props.onSanction - Opens the sanction drawer
 * @param {AdminTabProps['role']} props.role - Role section data
 * @return {JSX.Element}
 */

export const AdminTab = ({
  view,
  onViewChange,
  summary,
  adminState,
  playAdmin,
  admin,
  canDelete,
  onDepart,
  onShowMessage,
  onSanction,
  role,
}: AdminTabProps) => (
  <div className={MEMBER_MODERATION.stack}>
    {adminState && playAdmin && (
      <div className={MEMBER_MODERATION.switch}>
        <SegmentedControl
          label={PLAY_MEMBER_COPY.view}
          value={view}
          onChange={onViewChange}
          options={[
            { value: 'admin', label: PLAY_MEMBER_COPY.viewAdmin },
            { value: 'play', label: PLAY_MEMBER_COPY.viewPlay },
          ]}
        />
      </div>
    )}
    {view === 'play' && playAdmin ? (
      <PlayAdminPanel memberId={summary.id} initial={playAdmin} />
    ) : (
      adminState && (
        <MemberAdminTab
          admin={admin}
          onDepart={onDepart}
          onShowMessage={onShowMessage}
          onSanction={onSanction}
          canDelete={canDelete}
          roleSection={
            role ? (
              <Section title={MEMBER_ADMIN_COPY.sectionRole} raised>
                <EditableDetailGrid
                  stacked
                  entries={[
                    {
                      label: '',
                      field: role.field,
                      display: (
                        <span className={MEMBER_FILE.roleValue}>
                          <RoleGlyph role={summary.role} />
                          {optionLabel(role.field, role.values.role)}
                        </span>
                      ),
                    },
                  ]}
                  values={role.values}
                  issues={role.issues}
                  disabled={!role.canEdit}
                  onCommit={role.onCommit}
                />
              </Section>
            ) : null
          }
        />
      )
    )}
  </div>
)
