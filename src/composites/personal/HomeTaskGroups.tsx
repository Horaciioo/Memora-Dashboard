import Link from '@/components/elements/navigation/AppLink'

import { HOME_SETTINGS } from '@/declarations/configurations/settings'
import { ROUTES } from '@/declarations/navigation'
import { PERSONAL_COPY } from '@/declarations/personal/copy'
import { BOARD_TASK_KINDS, TASK_GROUPS } from '@/declarations/personal/groups'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { HOME_TASKS } from '@/declarations/ui/variants'
import type { HomeEntry } from '@/types/people/personal'

export interface HomeTaskGroupsProps {
  entries: HomeEntry[]
  // Memora talks one group through
  onWalk: (group: string) => void
}

/**
 * One line per kind of task: "Tu as 3 absences à voir". A lone task leading only to a page
 * goes straight there, anything else is talked through by Memora
 * @param {HomeEntry[]} entries - Whole queue
 * @param {(group: string) => void} onWalk - Talks one group through
 * @return {JSX.Element}
 */

export const HomeTaskGroups = ({ entries, onWalk }: HomeTaskGroupsProps) => {
  const ChevronIcon = ICONS.next
  const groups = Object.entries(Object.groupBy(entries, (entry) => entry.group))
  // Too many on the board: the rest is read there, on the tasks of the member
  const onBoard = entries.filter((entry) =>
    (BOARD_TASK_KINDS as readonly string[]).includes(entry.group)
  ).length

  return (
    <div className={HOME_TASKS.list}>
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
