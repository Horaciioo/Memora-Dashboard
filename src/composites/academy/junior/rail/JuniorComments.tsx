'use client'

import { CommentThread } from '@/components/structures/data/comments/CommentThread'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'

/**
 * Comments held under the identity box
 * @return {JSX.Element | null}
 */

export const JuniorComments = () => {
  const { file, fields, can, comments } = useJuniorState()

  if (!can.readNotes) return null

  return (
    <CommentThread
      comments={comments.comments}
      fields={fields.comment}
      issues={comments.issues}
      isSaving={comments.isSaving}
      canWrite={can.writeNotes}
      label={file.junior.displayName}
      onOpen={comments.clearIssues}
      onAdd={comments.add}
      onRemove={comments.remove}
    />
  )
}
