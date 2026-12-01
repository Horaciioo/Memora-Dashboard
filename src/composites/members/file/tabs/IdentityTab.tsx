import { EditableDetailGrid } from '@/components/structures/inline/EditableDetailGrid'
import { Section } from '@/components/structures/page/Section'
import type { MemberEntryBox } from '@/composites/members/file/entries'
import type { MemberFile } from '@/core/hooks/data/people/useMemberFile'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import type { FieldValue, FormValues } from '@/types/content/forms'

interface IdentityTabProps {
  boxes: MemberEntryBox[]
  values: FormValues
  issues: MemberFile['issues']
  disabled: boolean
  onCommit: (name: string, value: FieldValue) => Promise<boolean>
}

/**
 * Identity boxes of the file
 * @param {Object} props - Tab
 * @param {MemberEntryBox[]} props.boxes - Boxes to draw
 * @param {FormValues} props.values - Identity values
 * @param {MemberFile['issues']} props.issues - Form issues
 * @param {boolean} props.disabled - Editing is closed
 * @param {(name: string, value: FieldValue) => Promise<boolean>} props.onCommit - Saves a field
 * @return {JSX.Element}
 */

export const IdentityTab = ({ boxes, values, issues, disabled, onCommit }: IdentityTabProps) => (
  <div className={MEMBER_FILE.main}>
    {boxes.map((box) => (
      <Section key={box.title} title={box.title} raised>
        <EditableDetailGrid
          entries={box.entries}
          values={values}
          issues={issues}
          disabled={disabled}
          onCommit={onCommit}
        />
      </Section>
    ))}
  </div>
)
