import { MAIL_CONSOLE_COPY } from '@/declarations/mail/copy'
import { PUSH_CONSOLE_COPY } from '@/declarations/pwa/copy'
import { NAV_COPY } from '@/declarations/ui/copy/navigation/menu'

/**
 * Breadcrumb crumb
 * @typedef {Object} Crumb
 * @property {string} label - Display label
 * @property {string} [href] - Destination when clickable
 */

export interface Crumb {
  label: string
  href?: string
}

/**
 * Labels of the first path segment
 * @type {Record<string, string>}
 */

export const SEGMENT_LABELS: Record<string, string> = {
  dashboard: NAV_COPY.home,
  members: 'Modérateurs',
  management: NAV_COPY.management,
  networks: 'Réseaux',
  notes: 'Notes',
  birthdays: 'Anniversaires',
  arrivals: 'Arrivées',
  functions: 'Fonctions',
  teams: 'Équipes',
  projects: 'Projets',
  tasks: 'Tâches',
  meetings: 'Réunions',
  communications: 'Communications',
  absences: 'Absences',
  lives: 'Lives',
  'mod-view': 'Mod. View',
  calendar: 'Calendrier',
  trainings: 'Formations',
  academy: 'Marsha Academy',
  legacy: 'Legacy',
  recruitments: 'Recrutements',
  moderation: 'Modération',
  sanctions: 'Panel Twitch',
  discord: 'Panel Discord',
  marsha: 'Marsha Bots',
  unban: 'Débannissement',
  intelligence: 'Memora Intelligence',
  app: 'Application',
  notifications: 'Notifications',
  administration: 'Console admin',
  maturity: 'Maturité',
  changelog: 'Nouveautés',
  status: 'Memora Status',
  preferences: 'Paramètres',
  settings: 'Configuration',
  access: 'Accès',
  system: 'Système',
  storage: 'Stockage',
  logs: 'Historique',
  queues: 'Files de jobs',
  probes: 'Sondes',
  push: PUSH_CONSOLE_COPY.title,
  mail: MAIL_CONSOLE_COPY.title,
  activity: 'Activité',
  health: 'Santé',
  employees: 'Employés',
  features: 'Fonctionnalités',
  pages: 'Pages privées',
  trash: 'Corbeille',
  preview: 'Aperçu',
  report: 'Bilan',
  'creator-report': 'Bilan',
}

/**
 * Stand-in until the name loads
 * @type {Record<string, string>}
 */

export const RECORD_LABELS: Record<string, string> = {
  members: 'Fiche',
  projects: 'Projet',
  tasks: 'Tâche',
  meetings: 'Réunion',
  academy: 'Session',
  trainings: 'Cours',
  legacy: 'Parcours',
  recruitments: 'Session',
  creators: 'YouTubeur',
  lives: 'Live',
  pages: 'Page',
}
