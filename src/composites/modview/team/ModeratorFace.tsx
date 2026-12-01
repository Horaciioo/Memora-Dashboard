'use client'

import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { Tip } from '@/components/elements/feedback/Tip'
import { useAvatar } from '@/core/hooks/data/lives/chat/useAvatars'
import { MODVIEW_USER } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface ModeratorFaceProps {
  name: string
  // Memora portrait, if any
  src?: string | null
  // Platform account, for the others
  platformId?: string | null
  className?: string
}

/**
 * Portrait of who made a gesture, their name on hover or tap
 * @param {ModeratorFaceProps} props - Face props
 * @return {JSX.Element}
 */

export const ModeratorFace = ({ name, src, platformId, className }: ModeratorFaceProps) => {
  const platformSrc = useAvatar(src ? '' : (platformId ?? ''))

  return (
    <Tip floating label={name} className={cn(MODVIEW_USER.face, className)}>
      <span tabIndex={0} role="img" aria-label={name} className={MODVIEW_USER.faceTarget}>
        <Avatar name={name} src={src ?? platformSrc} size="xs" title="" />
      </span>
    </Tip>
  )
}
