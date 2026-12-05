'use client'

import { useState } from 'react'

import { ConfirmDialog } from '@/components/structures/overlays/ConfirmDialog'
import { Section } from '@/components/structures/page/Section'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { AdminCell } from '@/composites/shared/AdminCell'
import { PARKOUR_COPY } from '@/declarations/academy/parkour'
import { MEMBER_ADMIN } from '@/declarations/ui/variants'

/**
 * Administration of the junior path
 * @return {JSX.Element}
 */

export const ResignTab = () => {
  const { actions } = useJuniorState()
  const [isAsking, setAsking] = useState(false)

  return (
    <Section title={PARKOUR_COPY.departureTitle} raised>
      <div className={MEMBER_ADMIN.split}>
        <AdminCell
          variant="danger"
          label={PARKOUR_COPY.resign}
          note={PARKOUR_COPY.resignNote}
          onClick={() => setAsking(true)}
        />
      </div>
      <ConfirmDialog
        open={isAsking}
        title={PARKOUR_COPY.resignTitle}
        description={PARKOUR_COPY.resignDescription}
        tone="danger"
        pending={actions.isSaving}
        onCancel={() => setAsking(false)}
        onConfirm={async () => {
          await actions.resign()
          setAsking(false)
        }}
      />
    </Section>
  )
}
