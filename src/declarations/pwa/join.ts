/**
 * Stage of the install talk
 * @type {string}
 */

export type JoinStage =
  | 'offer'
  | 'later'
  | 'inApp'
  | 'apple'
  | 'appleOther'
  | 'prompt'
  | 'manual'
  | 'appleHelp'
  | 'open'
  | 'signIn'
  | 'notify'
  | 'denied'
  | 'unsupported'
  | 'done'

/**
 * Lines Memora says per stage
 * @type {Record<JoinStage, readonly string[]>}
 */

export const JOIN_LINES: Record<JoinStage, readonly string[]> = {
  offer: [
    'Salut, j’ai constaté que tu n’as pas installé l’App Memora !',
    'Elle te serait très utile, notamment pour obtenir des notifications push directement sur ton téléphone.',
    'On l’installe maintenant ? Ceci ne te prend qu’1 minute, promis !',
  ],
  later: ['Pas de souci ! Reviens sur ce lien quand tu veux, je serai là.'],
  inApp: [
    'Super ! Petit détail : tu es dans le navigateur d’une autre application, je ne peux pas m’installer d’ici.',
    'Copie le lien, puis colle-le dans Safari sur iPhone ou Chrome sur Android.',
  ],
  apple: [
    'Super ! Touche le bouton Partager de Safari, le carré avec la flèche vers le haut.',
    'Ensuite, choisis « Sur l’écran d’accueil », puis « Ajouter ».',
  ],
  appleOther: [
    'Super ! Sur iPhone, ça se passe dans Safari.',
    'Copie le lien et ouvre-le là-bas, je t’y attends.',
  ],
  prompt: [
    'Super ! Touche « Installer Memora » juste en dessous.',
    'Ton appareil te demandera simplement de confirmer.',
  ],
  manual: [
    'Super ! Ouvre le menu de ton navigateur.',
    'Choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».',
  ],
  appleHelp: [
    'Fais défiler la liste du menu Partager, la ligne est parfois tout en bas.',
    'Si elle n’y est pas, tu n’es pas dans Safari : copie le lien et ouvre-le là-bas.',
  ],
  open: [
    'Parfait. Ouvre maintenant Memora depuis sa nouvelle icône.',
    'Connecte-toi, et je te proposerai d’activer les notifications.',
  ],
  signIn: ['Memora est installée.', 'Connecte-toi avec Discord pour que je sache à qui écrire.'],
  notify: [
    'Dernière étape : les notifications.',
    'Tu sauras quand un live démarre ou quand on attend ta réponse.',
    'Ton téléphone va te demander l’autorisation, accepte.',
  ],
  denied: [
    'Les notifications sont bloquées sur cet appareil.',
    'Autorise Memora dans les réglages de ton téléphone, puis reviens ici.',
  ],
  unsupported: ['Ce navigateur ne reçoit pas de notifications.'],
  done: ['C’est tout bon, les notifications sont activées. À très vite !'],
}

/**
 * Answers the member may give
 * @type {Record<string, string>}
 */

export const JOIN_ANSWERS = {
  yes: 'Oui',
  copy: 'Copier le lien',
  install: 'Installer Memora',
  installed: 'C’est fait',
  stuck: 'Je ne trouve pas',
  signIn: 'Me connecter avec Discord',
  notify: 'Activer les notifications',
  open: 'Ouvrir Memora',
  here: 'Activer les notifications dans ce navigateur',
  later: 'Plus tard',
} as const

// Holds the dashboard redirect back
export const JOIN_LATER_COOKIE = 'memora_app_later'

// Steps shown beside the talk
export const JOIN_STEPS = ['Installer', 'Se connecter', 'Notifications'] as const

/**
 * Step each stage belongs to
 * @type {Record<JoinStage, number>}
 */

export const JOIN_STEP_OF: Record<JoinStage, number> = {
  offer: 0,
  later: 0,
  inApp: 0,
  apple: 0,
  appleOther: 0,
  prompt: 0,
  manual: 0,
  appleHelp: 0,
  open: 1,
  signIn: 1,
  notify: 2,
  denied: 2,
  unsupported: 2,
  done: 3,
}

/**
 * Copy around the talk
 * @type {Record<string, string>}
 */

export const JOIN_COPY = {
  title: 'Installer Memora',
  description: 'Installe Memora sur ton téléphone et active les notifications.',
  steps: 'Étapes',
  linkCopied: 'Lien copié',
  askTitle: 'Active tes notifications',
  askLead: 'Memora est installée, il ne manque que les notifications.',
  askAction: 'Activer',
} as const

/**
 * Card inviting to install
 * @type {{ title: string, lead: string, action: string, promise: string, pushes: readonly { time: string, text: string }[] }}
 */

export const APP_CARD_COPY = {
  title: 'Installer l’application',
  lead: 'Ne rate plus un live : tout arrive directement sur ton téléphone.',
  action: 'J’installe',
  promise: '1 minute, promis',
  // Sample pushes on the mock phone
  pushes: [
    { time: '20:00', text: 'Michou est en Live !' },
    { time: '18:00', text: 'Seras-tu là ce soir ?' },
    { time: '19:45', text: 'Ton service commence !' },
  ],
} as const

/**
 * Home row asking to install
 * @type {{ label: string }}
 */

export const APP_ROW_COPY = {
  label: 'Tu dois installer l’Application',
} as const
