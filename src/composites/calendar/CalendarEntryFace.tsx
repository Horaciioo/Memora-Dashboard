import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'
import type { AvatarSize } from '@/declarations/ui/variants/surfaces'
import type { CalendarFace } from '@/types/organisation/calendar'
import { cn } from '@/utils/classnames'

export interface CalendarEntryFaceProps {
  face: CalendarFace
  // Chip sized when left out
  size?: AvatarSize
  className?: string
}

/**
 * Small portrait of who an entry concerns
 * @param {CalendarFace} face - Name and portrait
 * @param {AvatarSize} [size] - Larger portrait
 * @param {string} [className] - Visibility classes
 * @return {JSX.Element}
 */

export const CalendarEntryFace = ({ face, size, className }: CalendarEntryFaceProps) => (
  <Avatar
    name={face.name}
    src={face.image}
    size={size ?? 'xs'}
    title=""
    className={cn(size ? 'shrink-0' : CALENDAR_STYLES.face, className)}
  />
)
