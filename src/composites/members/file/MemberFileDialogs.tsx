import { ConfirmDialog } from '@/components/structures/overlays/ConfirmDialog'
import { FormDrawer } from '@/components/structures/overlays/FormDrawer'
import type { MemberFileDialogsState } from '@/composites/members/file/hooks/useMemberFileDialogs'
import type { MemberFile } from '@/core/hooks/data/people/useMemberFile'
import { MEMBER_COPY } from '@/declarations/members/copy'
import { ACTION_COPY } from '@/declarations/ui/copy'
import { FORM_SUBJECTS } from '@/declarations/ui/subjects'
import type { FieldDefinition, FormValues } from '@/types/content/forms'

interface MemberFileDialogsProps {
  state: MemberFileDialogsState
  file: MemberFile
  title: string
  values: FormValues
  identityFields: FieldDefinition[]
  noteFields: FieldDefinition[]
  socialFields: FieldDefinition[]
  absenceFields: FieldDefinition[]
  onSaveIdentity: (patch: FormValues) => Promise<boolean>
}

/**
 * Drawers & confirmations of one file
 * @param {Object} props - Dialogs
 * @param {MemberFileDialogsState} props.state - Open dialogs
 * @param {MemberFile} props.file - File actions
 * @param {string} props.title - Name of the member
 * @param {FormValues} props.values - Identity values
 * @param {FieldDefinition[]} props.identityFields - Fields of the identity form
 * @param {FieldDefinition[]} props.noteFields - Fields of the note form
 * @param {FieldDefinition[]} props.socialFields - Fields of the social form
 * @param {FieldDefinition[]} props.absenceFields - Fields of the absence form
 * @param {(patch: FormValues) => Promise<boolean>} props.onSaveIdentity - Saves identity
 * @return {JSX.Element}
 */

export const MemberFileDialogs = ({
  state,
  file,
  title,
  values,
  identityFields,
  noteFields,
  socialFields,
  absenceFields,
  onSaveIdentity,
}: MemberFileDialogsProps) => {
  const { dialog, closeDialog, editingAbsence, editingSocial } = state

  return (
    <>
      <FormDrawer
        subject={FORM_SUBJECTS.member}
        open={dialog === 'identity'}
        title={`${ACTION_COPY.edit} ${title}`}
        fields={identityFields}
        initialValues={values}
        issues={file.issues}
        isSaving={file.isSaving}
        onSubmit={onSaveIdentity}
        onClose={closeDialog}
      />

      <FormDrawer
        subject={FORM_SUBJECTS.note}
        open={dialog === 'note'}
        title={MEMBER_COPY.noteAdd}
        fields={noteFields}
        issues={file.issues}
        isSaving={file.isSaving}
        onSubmit={file.addNote}
        onClose={closeDialog}
      />

      <FormDrawer
        subject={FORM_SUBJECTS.absence}
        open={dialog === 'absence'}
        recordId={editingAbsence?.id}
        title={editingAbsence ? MEMBER_COPY.absenceEdit : MEMBER_COPY.absenceAdd}
        fields={absenceFields}
        initialValues={
          editingAbsence
            ? {
                dates: [editingAbsence.startDate.slice(0, 10), editingAbsence.endDate.slice(0, 10)],
                kind: editingAbsence.kind,
                theme: editingAbsence.theme,
                reason: editingAbsence.reason ?? '',
              }
            : undefined
        }
        issues={file.issues}
        isSaving={file.isSaving}
        onSubmit={(next) =>
          editingAbsence ? file.updateAbsence(editingAbsence.id, next) : file.addAbsence(next)
        }
        onClose={closeDialog}
      />

      <FormDrawer
        subject={FORM_SUBJECTS.social}
        open={dialog === 'socials'}
        title={editingSocial ? MEMBER_COPY.socialEdit : MEMBER_COPY.socialAdd}
        fields={socialFields}
        initialValues={
          editingSocial
            ? { networkId: editingSocial.networkId, handle: editingSocial.handle }
            : undefined
        }
        issues={file.issues}
        isSaving={file.isSaving}
        onSubmit={(next) =>
          editingSocial ? file.updateSocial(editingSocial.id, next) : file.addSocial(next)
        }
        onClose={closeDialog}
      />

      <ConfirmDialog
        open={state.pendingAbsence !== null}
        title={MEMBER_COPY.absenceDeleteTitle}
        description={MEMBER_COPY.absenceDeleteDescription}
        pending={file.isSaving}
        onCancel={() => state.setPendingAbsence(null)}
        onConfirm={async () => {
          await file.removeAbsence(state.pendingAbsence!.id)
          state.setPendingAbsence(null)
        }}
      />

      <ConfirmDialog
        open={state.pendingSocial !== null}
        title={MEMBER_COPY.socialDeleteTitle}
        description={MEMBER_COPY.socialDeleteDescription}
        pending={file.isSaving}
        onCancel={() => state.setPendingSocial(null)}
        onConfirm={async () => {
          await file.removeSocial(state.pendingSocial!.id)
          state.setPendingSocial(null)
        }}
      />

      <ConfirmDialog
        open={state.pendingNote !== null}
        title={ACTION_COPY.delete}
        description={MEMBER_COPY.notesLead}
        pending={file.isSaving}
        onCancel={() => state.setPendingNote(null)}
        onConfirm={async () => {
          await file.removeNote(state.pendingNote!)
          state.setPendingNote(null)
        }}
      />
    </>
  )
}
