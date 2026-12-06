'use client'

import { RecordId } from '@/components/elements/display/RecordId'
import { FileOverview } from '@/components/structures/page/file/FileOverview'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { ACADEMY_COPY, ACADEMY_FIELD_COPY } from '@/declarations/academy/copy'
import { AcademyStages } from '@/utils/constants/training/academy'
import { formatDay } from '@/utils/format/time/dates'

/**
 * Detailed properties of the junior
 * @return {JSX.Element}
 */

export const SheetTab = () => {
  const { file, fields, can } = useJuniorState()
  const { junior } = file
  const bonus = fields.junior.find((field) => field.name === 'bonusLives')!

  return (
    <FileOverview
      values={junior.values}
      issues={file.issues}
      disabled={!can.manage}
      onCommit={(name, value) => file.save({ ...junior.values, [name]: value })}
      groups={[
        {
          id: 'follow',
          title: ACADEMY_COPY.sheetFollow,
          entries: [
            { label: ACADEMY_FIELD_COPY.junior, display: <RecordId id={junior.id} /> },
            {
              label: ACADEMY_COPY.validatedOn,
              display: junior.validatedAt ? formatDay(junior.validatedAt) : null,
            },
            // Optional third period target
            ...(junior.stage === AcademyStages.Bonus
              ? [
                  {
                    label: ACADEMY_FIELD_COPY.bonusLives,
                    field: bonus,
                    display: junior.bonusLives > 0 ? junior.bonusLives : null,
                  },
                ]
              : []),
          ],
        },
      ]}
    />
  )
}
