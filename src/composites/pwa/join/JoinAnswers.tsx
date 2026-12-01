'use client'

import { Button } from '@/components/elements/actions/Button'
import { useCopy } from '@/core/hooks/interaction/state/useCopy'
import type { useJoinTalk } from '@/core/hooks/pwa'
import { API_ROUTES } from '@/core/lib/api/routes'
import { APPLICATION_SETTINGS } from '@/declarations/configurations/settings'
import { ROUTES } from '@/declarations/navigation'
import { JOIN_ANSWERS, JOIN_COPY, JOIN_LATER_COOKIE } from '@/declarations/pwa/join'
import { REPLY_VARIANTS } from '@/declarations/assistant/replyTones'
import { ASSISTANT_STYLES, BUTTON_STYLES, JOIN_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'
import type { ReplyTone } from '@/types/organisation/replyTone'

export interface JoinAnswersProps {
  talk: ReturnType<typeof useJoinTalk>
  // Offered on the dashboard only
  canPostpone: boolean
}

/**
 * Postpone redirect & leave
 * @return {void}
 */

const postpone = (): void => {
  const seconds = APPLICATION_SETTINGS.appTalkLaterHours * 3600
  document.cookie = `${JOIN_LATER_COOKIE}=${Date.now()}; path=/; max-age=${seconds}; samesite=lax`
  window.location.assign(ROUTES.dashboard)
}

// Discord return address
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

  const reply = (label: string, onClick: () => void, tone: ReplyTone = 'main') => (
    <Button
      variant={REPLY_VARIANTS[tone]}
      className={ASSISTANT_STYLES.reply}
      disabled={talk.isBusy}
      onClick={onClick}
    >
      {label}
    </Button>
  )
  const link = (label: string, href: string) => (
    // Full load refreshes session
    <a
      className={cn(BUTTON_STYLES.base, BUTTON_STYLES.primary, ASSISTANT_STYLES.reply)}
      href={href}
    >
      {label}
    </a>
  )
  const copyLink = reply(JOIN_ANSWERS.copy, () => void copy(window.location.href))

  return (
    <div className={JOIN_STYLES.answers}>
      {stage === 'offer' && reply(JOIN_ANSWERS.yes, talk.accept, 'success')}
      {stage === 'offer' &&
        !canPostpone &&
        reply(JOIN_ANSWERS.later, () => talk.move(JOIN_ANSWERS.later, 'later'), 'quiet')}
      {(stage === 'inApp' || stage === 'appleOther') && copyLink}
      {stage === 'prompt' && reply(JOIN_ANSWERS.install, () => void talk.install(), 'success')}
      {(stage === 'apple' || stage === 'manual' || stage === 'appleHelp') &&
        reply(JOIN_ANSWERS.installed, () => talk.move(JOIN_ANSWERS.installed, 'open'), 'success')}
      {stage === 'apple' &&
        reply(JOIN_ANSWERS.stuck, () => talk.move(JOIN_ANSWERS.stuck, 'appleHelp'))}
      {stage === 'appleHelp' && copyLink}
      {stage === 'open' &&
        !talk.isApple &&
        talk.canPush &&
        reply(JOIN_ANSWERS.here, () => talk.move(JOIN_ANSWERS.here, 'notify'))}
      {stage === 'signIn' && link(JOIN_ANSWERS.signIn, SIGN_IN_HREF)}
      {stage === 'notify' && reply(JOIN_ANSWERS.notify, () => void talk.notify(), 'success')}
      {stage === 'done' && link(JOIN_ANSWERS.open, ROUTES.dashboard)}
      {canPostpone && stage !== 'done' && reply(JOIN_ANSWERS.later, postpone, 'quiet')}
    </div>
  )
}
