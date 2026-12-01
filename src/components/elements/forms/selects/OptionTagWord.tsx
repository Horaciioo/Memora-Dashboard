import { SELECT_MENU_STYLES } from '@/declarations/ui/variants'
import type { OptionTag } from '@/types/content/forms'
import { cn } from '@/utils/classnames'

/**
 * Flat word trailing an option
 * @param {Object} props - Tag props
 * @param {OptionTag} props.tag - Word and ink
 * @return {JSX.Element}
 */

export const OptionTagWord = ({ tag }: { tag: OptionTag }) => (
  <span className={cn(SELECT_MENU_STYLES.tag, tag.className)}>{tag.label}</span>
)
