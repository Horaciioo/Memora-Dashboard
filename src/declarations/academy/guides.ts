import { tabHref } from '@/core/lib/navigation/tabPath'
import { createRegistry } from '@/core/lib/registry'
import { ROUTES } from '@/declarations/navigation'
import type { TabSlug } from '@/declarations/navigation/tabRoutes'
import type { IconName } from '@/declarations/ui/glyphs/icons'

/**
 * Query keys of walkthrough
 * @type {{ guide: string }}
 */

export const GUIDE_PARAMS = {
  guide: 'guide',
} as const

/**
 * Beacons the walkthroughs point at
 * @type {Record<string, string>}
 */

export const GUIDE_BEACONS = {
  fsiTabs: 'fsi:tabs',
  fsiTimeline: 'fsi:timeline',
  fsiReviewAdd: 'fsi:review-add',
  fsiNoteAdd: 'fsi:note-add',
  fsiObjectiveAdd: 'fsi:objective-add',
  fsiSkills: 'fsi:skills',
  fsiTrainings: 'fsi:trainings',
  fsiEdit: 'fsi:edit',
  sessionJuniors: 'session:juniors',
  sessionLaunch: 'session:launch',
  calendarAdd: 'calendar:add',
} as const

/**
 * One mark of a walkthrough
 * @typedef {Object} GuideMark
 * @property {string} beacon - Control pointed at
 * @property {string} title - What to do
 * @property {string} body - How & why
 */

export interface GuideMark {
  beacon: string
  title: string
  body: string
}

/**
 * Page a walkthrough opens on
 * @typedef {'junior' | 'session' | 'calendar'} GuideSurface
 */

export type GuideSurface = 'junior' | 'session' | 'calendar'

/**
 * PIM step owner action
 * @typedef {Object} PimDestination
 * @property {string} label - Destination name
 * @property {IconName} icon - Glyph
 * @property {GuideSurface} surface - Page opened
 * @property {string} [tab] - Tab of the follow-up file opened
 * @property {GuideMark[]} marks - Walkthrough
 */

export interface PimDestination {
  label: string
  icon: IconName
  surface: GuideSurface
  tab?: TabSlug<'junior'>
  marks: GuideMark[]
}

// Section to hosting tab
export const FSI_TABS = {
  informations: 'overview',
  timeline: 'overview',
  sheet: 'sheet',
  absences: 'presences',
  presences: 'presences',
  trainings: 'progress',
  skills: 'progress',
  objectives: 'objectives',
  reviews: 'objectives',
  notes: 'notes',
  admin: 'admin',
  logs: 'logs',
} as const satisfies Record<string, TabSlug<'junior'>>

const PIM_DESTINATION_MAP = {
  fsiTimeline: {
    label: 'Timeline de la fiche de suivi',
    icon: 'clock',
    surface: 'junior',
    tab: FSI_TABS.timeline,
    marks: [
      {
        beacon: GUIDE_BEACONS.fsiTimeline,
        title: 'Lis l’étape en couleur',
        body: 'C’est celle en cours. Son glyph et son texte disent exactement ce qui doit se passer maintenant.',
      },
    ],
  },
  fsiReviews: {
    label: 'Bilans vocaux',
    icon: 'confirm',
    surface: 'junior',
    tab: FSI_TABS.reviews,
    marks: [
      {
        beacon: GUIDE_BEACONS.fsiTabs,
        title: 'Les bilans sont sous cet onglet',
        body: 'Chaque bilan vocal tenu avec le junior s’écrit ici, période par période.',
      },
      {
        beacon: GUIDE_BEACONS.fsiReviewAdd,
        title: 'Rédige le bilan juste après l’appel',
        body: 'Ressenti du junior, synthèse et ton avis : suite, période bonus ou arrêt. Enregistre en brouillon, puis soumets-le au Responsable.',
      },
    ],
  },
  fsiNotes: {
    label: 'Notes de suivi',
    icon: 'note',
    surface: 'junior',
    tab: FSI_TABS.notes,
    marks: [
      {
        beacon: GUIDE_BEACONS.fsiNoteAdd,
        title: 'Garde une trace factuelle',
        body: 'Une note positive ou négative, datée, sur un fait observé pendant un live ou un ticket. Pas de jugement sur la personne, seulement ce qui s’est passé.',
      },
    ],
  },
  fsiObjectives: {
    label: 'Objectifs personnels',
    icon: 'objective',
    surface: 'junior',
    tab: FSI_TABS.objectives,
    marks: [
      {
        beacon: GUIDE_BEACONS.fsiObjectiveAdd,
        title: 'Fixe des objectifs mesurables',
        body: 'Un objectif se vérifie en fin de période : « intervenir sur trois spams sans aide » plutôt que « être plus à l’aise ».',
      },
    ],
  },
  fsiSkills: {
    label: 'Compétences',
    icon: 'skill',
    surface: 'junior',
    tab: FSI_TABS.skills,
    marks: [
      {
        beacon: GUIDE_BEACONS.fsiSkills,
        title: 'Ajuste chaque compétence',
        body: 'Saisis le pourcentage d’après ce que tu as vu, pas d’après l’impression générale.',
      },
    ],
  },
  fsiTrainings: {
    label: 'Formations',
    icon: 'academy',
    surface: 'junior',
    tab: FSI_TABS.trainings,
    marks: [
      {
        beacon: GUIDE_BEACONS.fsiTrainings,
        title: 'Vérifie les formations terminées',
        body: 'Le junior les suit seul. Celles qu’il a terminées se cochent toutes seules avec leur date.',
      },
    ],
  },
  fsiReferent: {
    label: 'Référent du junior',
    icon: 'functionReferent',
    surface: 'junior',
    tab: FSI_TABS.informations,
    marks: [
      {
        beacon: GUIDE_BEACONS.fsiEdit,
        title: 'Attribue un Référent',
        body: 'Clique sur « Attribuer un Référent » dans la timeline, choisis-le dans la liste et enregistre. Il retrouvera ses tâches sur son Accueil.',
      },
    ],
  },
  sessionLaunch: {
    label: 'Lancement de la PIM',
    icon: 'academy',
    surface: 'session',
    marks: [
      {
        beacon: GUIDE_BEACONS.sessionJuniors,
        title: 'Chaque junior a son Référent ?',
        body: 'La PIM ne se lance qu’une fois un Référent attribué à chaque junior confirmé.',
      },
      {
        beacon: GUIDE_BEACONS.sessionLaunch,
        title: 'Lance la PIM',
        body: 'Le bouton passe la session En cours : la timeline de chaque junior démarre aujourd’hui, et chaque Référent reçoit sa première tâche.',
      },
    ],
  },
  calendarEntry: {
    label: 'Calendrier',
    icon: 'meetings',
    surface: 'calendar',
    marks: [
      {
        beacon: GUIDE_BEACONS.calendarAdd,
        title: 'Pose le rendez-vous',
        body: 'Crée l’évènement avec le junior, à une heure où vous êtes tous les deux disponibles.',
      },
    ],
  },
} satisfies Record<string, PimDestination>

export type PimDestinationName = keyof typeof PIM_DESTINATION_MAP

export const PIM_DESTINATION_REGISTRY = createRegistry<PimDestinationName, PimDestination>(
  PIM_DESTINATION_MAP
)

/**
 * Address a walkthrough opens on
 * @param {PimDestinationName} name - Destination
 * @param {{ sessionId: string, juniorId: string | null }} target - Promotion & junior
 * @return {string} - Path with its query
 */

export const destinationHref = (
  name: PimDestinationName,
  target: { sessionId: string; juniorId: string | null }
): string => {
  const destination = PIM_DESTINATION_REGISTRY.get(name)
  const query = new URLSearchParams({ [GUIDE_PARAMS.guide]: name })

  const path =
    destination.surface === 'calendar'
      ? ROUTES.calendar
      : destination.surface === 'junior' && target.juniorId
        ? ROUTES.junior(target.sessionId, target.juniorId)
        : ROUTES.session(target.sessionId)

  const tab = destination.surface === 'junior' && target.juniorId ? destination.tab : undefined

  return `${tab ? tabHref(path, tab) : path}?${query.toString()}`
}
