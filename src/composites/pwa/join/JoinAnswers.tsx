'use client'

import { useCopy } from '@/core/hooks/interaction/state/useCopy'
import type { useJoinTalk } from '@/core/hooks/pwa'
import { API_ROUTES } from '@/core/lib/api/routes'
import { APPLICATION_SETTINGS } from '@/declarations/configurations/settings'
import { ROUTES } from '@/declarations/navigation'
import { JOIN_ANSWERS, JOIN_COPY, JOIN_LATER_COOKIE } from '@/declarations/pwa/join'
import { JOIN_STYLES } from '@/declarations/ui/variants'

export interface JoinAnswersProps {
  talk: ReturnType<typeof useJoinTalk>
  // Offered on the dashboard only
  canPostpone: boolean
}

/**
 * Quiet the redirect for a while & leave
 * @return {void}
 */

const postpone = (): void => {
  const seconds = APPLICATION_SETTINGS.appTalkLaterHours * 3600
  document.cookie = `${JOIN_LATER_COOKIE}=1; path=/; max-age=${seconds}; samesite=lax`
  window.location.assign(ROUTES.dashboard)
}

// Discord brings the member back here
const SIGN_IN_HREF = `${API_ROUTES.signInWithDiscord}?suite=${ROUTES.app}`

/**
 * Replies under Memora's last line
 * @param {ReturnType<typeof useJoinTalk>} talk - Talk state
 * @param {boolean} canPostpone - Offers Later
 * @return {JSX.Element | null}
 */

export const JoinAnswers = ({ talk, canPostpone }: JoinAnswersProps) => {
  const copy = useCopy(JOIN_COPY.linkCopied)
  const { stage } = talk

  const reply = (label: string, onClick: () => void) => (
    <button type="button" className={JOIN_STYLES.answer} disabled={talk.isBusy} onClick={onClick}>
      {label}
    </button>
  )
  const link = (label: string, href: string) => (
    // A full load keeps the session fresh
    <a className={JOIN_STYLES.answer} href={href}>
      {label}
    </a>
  )
  const copyLink = reply(JOIN_ANSWERS.copy, () => void copy(window.location.href))

  return (
    <div className={JOIN_STYLES.answers}>
      {(stage === 'inApp' || stage === 'appleOther') && copyLink}
      {stage === 'prompt' && reply(JOIN_ANSWERS.install, () => void talk.install())}
      {(stage === 'apple' || stage === 'manual' || stage === 'appleHelp') &&
        reply(JOIN_ANSWERS.installed, () => talk.move(JOIN_ANSWERS.installed, 'open'))}
      {stage === 'apple' &&
        reply(JOIN_ANSWERS.stuck, () => talk.move(JOIN_ANSWERS.stuck, 'appleHelp'))}
      {stage === 'appleHelp' && copyLink}
      {stage === 'open' &&
        !talk.isApple &&
        talk.canPush &&
        reply(JOIN_ANSWERS.here, () => talk.move(JOIN_ANSWERS.here, 'notify'))}
      {stage === 'signIn' && link(JOIN_ANSWERS.signIn, SIGN_IN_HREF)}
      {stage === 'notify' && reply(JOIN_ANSWERS.notify, () => void talk.notify())}
      {stage === 'done' && link(JOIN_ANSWERS.open, ROUTES.dashboard)}
      {canPostpone && stage !== 'done' && reply(JOIN_ANSWERS.later, postpone)}
    </div>
  )
}
