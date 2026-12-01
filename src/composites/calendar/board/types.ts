import type { FieldDefinition, FieldOption, FormValues } from '@/types/content/forms'
import type { CalendarEntry } from '@/types/organisation/calendar'
import type { CalendarLayerName } from '@/utils/constants/organisation/workflow'

export interface CalendarBoardProps {
  // Form opened on arrival
  startWith?: FormValues
  initialEntries: CalendarEntry[]
  // Creators in perimeter
  youtubers?: FieldOption[]
  fields: FieldDefinition[]
  anchor: string
  canManage: boolean
  sessionId?: string
  // Opens straight on this entry's detail
  focusEntryId?: string
  // Calendar left on alone
  onlyLayer?: CalendarLayerName
}
