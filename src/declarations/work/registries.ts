import { FunctionNames } from '@/declarations/reference/fixed'
import { createRegistry } from '@/core/lib/registry'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import { ROUTES } from '@/declarations/navigation'
import type { OverdueFlags } from '@/types/organisation/work'
import { MeetingAudiences } from '@/utils/constants/organisation/meetings'
import type { MeetingAudienceName } from '@/utils/constants/organisation/workflow'

/**
 * Meeting audience metadata
 * @typedef {Object} MeetingAudienceOption
 * @property {string} label - Display label
 * @property {string} summary - Who is expected
 * @property {IconName} icon - Glyph shown beside it
 */

interface MeetingAudienceOption {
  label: string
  summary: string
  icon: IconName
  // Trade whose holders are expected
  functionName?: string
}

const MEETING_AUDIENCE_MAP: Record<MeetingAudienceName, MeetingAudienceOption> = {
  [MeetingAudiences.Everyone]: {
    label: 'Toute l’équipe',
    summary:
      "La totalité de l'équipe est convoquée. Elle reçoit la notification dans leur page d’accueil.",
    icon: 'members',
  },
  [MeetingAudiences.Administration]: {
    label: 'L’administration entière',
    summary:
      "Toute l'administration est convoquée. Elle reçoit la notification dans sa page d’accueil.",
    icon: 'lock',
  },
  [MeetingAudiences.Discord]: {
    label: 'Équipe Discord',
    summary:
      "Seule l'équipe Discord sera concernée et notifiée dans leur page d'Accueil respective.",
    icon: 'functionDiscord',
    functionName: FunctionNames.Discord,
  },
  [MeetingAudiences.Twitch]: {
    label: 'Équipe Twitch',
    summary:
      "Seule l'équipe Twitch sera concernée et notifiée dans leur page d'Accueil respective.",
    icon: 'functionLive',
    functionName: FunctionNames.Lives,
  },
  [MeetingAudiences.Team]: {
    label: 'L’équipe concernée',
    summary: 'Seule l’équipe concernée est attendue, elle n’apparaît que chez elle.',
    icon: 'teams',
  },
  [MeetingAudiences.Custom]: {
    label: 'Personnalisé',
    summary: 'Seules les personnes nommées sont attendues, elle n’apparaît que chez elles.',
    icon: 'lock',
  },
}

export const MEETING_AUDIENCE_REGISTRY = createRegistry(MEETING_AUDIENCE_MAP)

/**
 * Rail entry lit by each late-item flag
 * @type {Record<keyof OverdueFlags, string>}
 */

export const OVERDUE_ROUTES: Record<keyof OverdueFlags, string> = {
  projects: ROUTES.projects,
  tasks: ROUTES.tasks,
  meetings: ROUTES.meetings,
}
