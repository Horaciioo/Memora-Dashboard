'use client'

import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { Status } from '@/components/elements/display/Status'
import { EditableDetailGrid } from '@/components/structures/inline/EditableDetailGrid'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { juniorEntries } from '@/composites/academy/junior/rail/juniorEntries'
import { ACADEMY_JUNIOR_STATUS_REGISTRY } from '@/declarations/academy/registries'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import { FILE_RAIL } from '@/declarations/ui/variants'

/**
 * Identity box of a junior
 * @return {JSX.Element}
 */

export const JuniorRail = () => {
  const state = useJuniorState()
  const { file, fields, can } = state
  const { junior } = file
  const status = ACADEMY_JUNIOR_STATUS_REGISTRY.get(junior.status)

  return (
    <aside className={MEMBER_FILE.rail}>
      <div className={FILE_RAIL.head}>
        <Avatar
          name={junior.displayName}
          src={junior.avatarUrl}
          size="lg"
          className="md:h-24 md:w-24 md:text-2xl"
        />
        <div className={FILE_RAIL.identity}>
          <h1 className={FILE_RAIL.name}>{junior.displayName}</h1>
          <Status label={status.label} accent={status.accent} icon="statusDot" />
        </div>
      </div>
      <div className={MEMBER_FILE.body}>
        <EditableDetailGrid
          stacked
          entries={juniorEntries(junior, fields, state)}
          values={junior.values}
          issues={file.issues}
          disabled={!can.manage}
          onCommit={(name, value) => file.save({ ...junior.values, [name]: value })}
        />
      </div>
    </aside>
  )
}
