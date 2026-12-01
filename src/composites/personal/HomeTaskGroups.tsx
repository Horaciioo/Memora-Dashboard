import Link from '@/components/elements/navigation/AppLink'

import { AppInstallRow } from '@/composites/personal/app/AppInstallRow'
import { HOME_SETTINGS } from '@/declarations/configurations/settings'
import { ROUTES } from '@/declarations/navigation'
import { PERSONAL_COPY } from '@/declarations/personal/copy'
import { BOARD_TASK_KINDS, TASK_GROUPS } from '@/declarations/personal/groups'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { HOME_TASKS } from '@/declarations/ui/variants'
import type { HomeEntry } from '@/types/people/personal'

export interface HomeTaskGroupsProps {
  entries: HomeEntry[]
  // No device hears Memora
  needsApp: boolean
  // Memora talks one group through
  onWalk: (group: string) => void
}

/**
 * Task kind line goes to page
 * @param {HomeEntry[]} entries - Whole queue
 * @param {boolean} needsApp - App still missing
 * @param {(group: string) => void} onWalk - Talks one group through
 * @return {JSX.Element}
 */

export const HomeTaskGroups = ({ entries, needsApp, onWalk }: HomeTaskGroupsProps) => {
  const ChevronIcon = ICONS.next
  const groups = Object.entries(Object.groupBy(entries, (entry) => entry.group))
  // Too many on board read there
  const onBoard = entries.filter((entry) =>
    (BOARD_TASK_KINDS as readonly string[]).includes(entry.group)
  ).length

  return (
    <div className={HOME_TASKS.list}>
      {needsApp && <AppInstallRow />}
      {groups.map(([key, items = []]) => {
        const option = TASK_GROUPS[key]
        if (!option) return null

        const Icon = ICONS[option.icon]
        const count = items.length
        const sentence = (count === 1 ? option.one : option.other).split('{n}')
        const href = count === 1 ? items[0]?.href : null

        const body = (
          <>
            <Icon className={HOME_TASKS.glyph} aria-hidden="true" />
            <span className={HOME_TASKS.body}>
              <span className={HOME_TASKS.sentence}>
                {sentence[0]}
                <strong className={HOME_TASKS.number}>{count}</strong>
                {sentence[1]}
              </span>
            </span>
            <ChevronIcon className={HOME_TASKS.chevron} aria-hidden="true" />
          </>
        )

        return href ? (
          <Link key={key} href={href} className={HOME_TASKS.row}>
            {body}
          </Link>
        ) : (
          <button key={key} type="button" className={HOME_TASKS.row} onClick={() => onWalk(key)}>
            {body}
          </button>
        )
      })}
      {onBoard > HOME_SETTINGS.taskMax && (
        <Link href={`${ROUTES.tasks}?owner=me`} className={HOME_TASKS.row}>
          <span className={HOME_TASKS.body}>
            <span className={HOME_TASKS.sentence}>
              {PERSONAL_COPY.allTasks.replace('{n}', String(onBoard))}
            </span>
          </span>
          <ChevronIcon className={HOME_TASKS.chevron} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
