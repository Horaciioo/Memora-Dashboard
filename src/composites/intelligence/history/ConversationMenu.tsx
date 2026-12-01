import { HISTORY_COPY } from '@/declarations/intelligence/history'
import { HISTORY_STYLES, MENU_STYLES } from '@/declarations/ui/variants'
import type { ConversationHistory } from '@/core/hooks/data/system/useConversationHistory'
import { cn } from '@/utils/classnames'
import { formatShortAge } from '@/utils/format/time/age'

export interface ConversationMenuProps {
  history: ConversationHistory
  // Row picked
  onPick: (id: string) => void
}

/**
 * Latest conversations with their age
 * @param {ConversationHistory} history - Kept conversations
 * @param {(id: string) => void} onPick - Opens one
 * @return {JSX.Element}
 */

export const ConversationMenu = ({ history, onPick }: ConversationMenuProps) => (
  <nav className={cn(MENU_STYLES.panel, HISTORY_STYLES.panel)} aria-label={HISTORY_COPY.title}>
    <div className={MENU_STYLES.scroll}>
      {history.entries.length === 0 && <p className={MENU_STYLES.empty}>{HISTORY_COPY.empty}</p>}
      {history.entries.map((entry) => (
        <button
          key={entry.id}
          type="button"
          aria-current={entry.id === history.id || undefined}
          title={entry.isArchived ? HISTORY_COPY.archived : undefined}
          onClick={() => onPick(entry.id)}
          className={cn(
            MENU_STYLES.item,
            HISTORY_STYLES.row,
            entry.id === history.id && HISTORY_STYLES.rowCurrent,
            entry.isArchived && HISTORY_STYLES.rowArchived
          )}
        >
          <span className="min-w-0 truncate">{entry.title}</span>
          {entry.isArchived && <span className="sr-only">{HISTORY_COPY.archived}</span>}
          <span className={HISTORY_STYLES.age} suppressHydrationWarning>
            {formatShortAge(entry.updatedAt)}
          </span>
        </button>
      ))}
    </div>
  </nav>
)
