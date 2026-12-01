import Link from '@/components/elements/navigation/AppLink'
import { ROUTES } from '@/declarations/navigation'
import { APP_ROW_COPY } from '@/declarations/pwa/join'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { HOME_TASKS } from '@/declarations/ui/variants'

/**
 * Install task opening the talk
 * @return {JSX.Element}
 */

export const AppInstallRow = () => {
  const SparkIcon = ICONS.spark
  const ChevronIcon = ICONS.next

  return (
    <Link href={ROUTES.intelligenceApp} className={HOME_TASKS.row}>
      <SparkIcon className={HOME_TASKS.glyph} aria-hidden="true" />
      <span className={HOME_TASKS.body}>
        <span className={HOME_TASKS.sentence}>{APP_ROW_COPY.label}</span>
      </span>
      <ChevronIcon className={HOME_TASKS.chevron} aria-hidden="true" />
    </Link>
  )
}
