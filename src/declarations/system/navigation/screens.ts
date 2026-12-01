import { VIEW_COPY } from '@/declarations/access/copy'
import { SYSTEM_COPY } from '@/declarations/system/copy'
import { FEATURE_COPY } from '@/declarations/features/copy'
import { PAGE_REGISTRY_COPY } from '@/declarations/pages/copy'
import { MAIL_CONSOLE_COPY } from '@/declarations/mail/copy'
import { PUSH_CONSOLE_COPY } from '@/declarations/pwa/copy'
import type { MaturityName } from '@/declarations/maturity/registries'
import type { IconName } from '@/declarations/ui/glyphs/icons'

/**
 * Route key one system screen answers on
 * @type {'storage' | 'journal' | 'queues' | 'push' | 'mail' | 'probes' | 'analytics' | 'health' | 'privileged' | 'administration' | 'systemPages'}
 */

export type SystemRouteKey =
  | 'storage'
  | 'journal'
  | 'queues'
  | 'push'
  | 'mail'
  | 'probes'
  | 'analytics'
  | 'health'
  | 'privileged'
  | 'administration'
  | 'systemPages'
  | 'features'

/**
 * Hub groups
 * @type {'monitoring' | 'data' | 'administration'}
 */

export type SystemGroupKey = 'monitoring' | 'data' | 'administration'

/**
 * Hub groups in display order
 * @type {{ key: SystemGroupKey, label: string }[]}
 */

export const SYSTEM_GROUPS: { key: SystemGroupKey; label: string }[] = [
  { key: 'monitoring', label: SYSTEM_COPY.groupMonitoring },
  { key: 'data', label: SYSTEM_COPY.groupData },
  { key: 'administration', label: SYSTEM_COPY.groupAdministration },
]

/**
 * Screen of the system section
 * @typedef {Object} SystemScreen
 * @property {SystemRouteKey} route - Route key
 * @property {SystemGroupKey} group - Hub group
 * @property {string} label - Display label
 * @property {string} description - What the screen opens
 * @property {IconName} icon - Icon key
 * @property {MaturityName} [maturity] - Lifecycle stage shown as a tag
 * @property {boolean} [rootOnly] - Listed for the root administrator alone
 */

export interface SystemScreen {
  route: SystemRouteKey
  group: SystemGroupKey
  label: string
  description: string
  icon: IconName
  maturity?: MaturityName
  rootOnly?: boolean
}

/**
 * System screens in display order
 * @type {SystemScreen[]}
 */

export const SYSTEM_SCREENS: SystemScreen[] = [
  {
    route: 'storage',
    group: 'data',
    label: SYSTEM_COPY.storageTitle,
    description: SYSTEM_COPY.storageLead,
    icon: 'storage',
  },
  {
    route: 'journal',
    group: 'data',
    label: SYSTEM_COPY.journalTitle,
    description: SYSTEM_COPY.journalLead,
    icon: 'journal',
  },
  {
    route: 'systemPages',
    group: 'data',
    label: PAGE_REGISTRY_COPY.title,
    description: PAGE_REGISTRY_COPY.lead,
    icon: 'page',
  },
  {
    route: 'queues',
    group: 'data',
    label: SYSTEM_COPY.queuesTitle,
    description: SYSTEM_COPY.queuesLead,
    icon: 'queue',
  },
  {
    route: 'push',
    group: 'monitoring',
    label: PUSH_CONSOLE_COPY.title,
    description: PUSH_CONSOLE_COPY.lead,
    icon: 'bell',
  },
  {
    route: 'mail',
    group: 'monitoring',
    label: MAIL_CONSOLE_COPY.title,
    description: MAIL_CONSOLE_COPY.lead,
    icon: 'mail',
  },
  {
    route: 'probes',
    group: 'monitoring',
    label: SYSTEM_COPY.probesTitle,
    description: SYSTEM_COPY.probesLead,
    icon: 'scan',
  },
  {
    route: 'analytics',
    group: 'monitoring',
    label: SYSTEM_COPY.analyticsTitle,
    description: SYSTEM_COPY.analyticsLead,
    icon: 'analytics',
  },
  {
    route: 'health',
    group: 'monitoring',
    label: SYSTEM_COPY.healthTitle,
    description: SYSTEM_COPY.healthLead,
    icon: 'metrics',
  },
  {
    route: 'features',
    group: 'administration',
    label: FEATURE_COPY.title,
    description: FEATURE_COPY.lead,
    icon: 'settings',
    rootOnly: true,
  },
  {
    route: 'privileged',
    group: 'administration',
    label: SYSTEM_COPY.privilegedTitle,
    description: SYSTEM_COPY.privilegedLead,
    icon: 'employee',
  },
  {
    route: 'administration',
    group: 'administration',
    label: VIEW_COPY.adminTitle,
    description: VIEW_COPY.adminLead,
    icon: 'console',
  },
]

/**
 * Screens of one hub group
 * @param {SystemGroupKey} group - Hub group
 * @param {boolean} [isRoot] - Viewer is the root administrator
 * @return {SystemScreen[]} - Screens in display order
 */

export const systemScreensOfGroup = (group: SystemGroupKey, isRoot = false): SystemScreen[] =>
  SYSTEM_SCREENS.filter((screen) => screen.group === group && (isRoot || !screen.rootOnly))
