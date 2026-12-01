import { Button } from '@/components/elements/actions/Button'
import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { NetworkLogo, hasNetworkLogo } from '@/components/elements/display/marks/NetworkLogo'
import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { AddRow } from '@/components/structures/inline/AddRow'
import { Section } from '@/components/structures/page/Section'
import { useEditGestures } from '@/core/hooks/interaction/gestures/useEditGestures'
import { MEMBER_COPY } from '@/declarations/members/copy'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import { ACTION_COPY } from '@/declarations/ui/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { RECORD_ROW } from '@/declarations/ui/variants'
import type { MemberSocial } from '@/types/people/members'
import { cn } from '@/utils/classnames'

const ExternalIcon = ICONS.forward

interface SocialsTabProps {
  socials: MemberSocial[]
  canWrite: boolean
  onOpen: (social: MemberSocial | null) => void
  onRemove: (social: MemberSocial) => void
}

/**
 * Social accounts of the file
 * @param {Object} props - Tab
 * @param {MemberSocial[]} props.socials - Accounts
 * @param {boolean} props.canWrite - Viewer may edit accounts
 * @param {(social: MemberSocial | null) => void} props.onOpen - Opens the social drawer
 * @param {(social: MemberSocial) => void} props.onRemove - Asks to remove an account
 * @return {JSX.Element}
 */

export const SocialsTab = ({ socials, canWrite, onOpen, onRemove }: SocialsTabProps) => {
  const gestures = useEditGestures()

  return (
    <Section title={MEMBER_COPY.socialsTitle} maturity="alpha" bare>
      {socials.length === 0 ? (
        <EmptyState
          figure="settings"
          title={MEMBER_COPY.socialsEmptyTitle}
          description={MEMBER_COPY.socialsEmptyDescription}
          action={
            <Button variant="primary" icon="add" disabled={!canWrite} onClick={() => onOpen(null)}>
              {MEMBER_COPY.socialAdd}
            </Button>
          }
        />
      ) : (
        <div className={MEMBER_FILE.socialsGrid}>
          {socials.map((social) => (
            <div
              key={social.id}
              className={cn(MEMBER_FILE.social, canWrite && MEMBER_FILE.clickable)}
              {...gestures({
                canEdit: canWrite,
                label: social.label,
                onEdit: () => onOpen(social),
                onRemove: () => onRemove(social),
              })}
            >
              {hasNetworkLogo(social.label) ? (
                <span className={MEMBER_FILE.socialLogo}>
                  <NetworkLogo network={social.label} className={MEMBER_FILE.socialNetwork} />
                </span>
              ) : (
                <Avatar name={social.label} size="md" />
              )}
              <span className={RECORD_ROW.body}>
                <span className={RECORD_ROW.title}>{social.label}</span>
                <span className={RECORD_ROW.meta}>{social.handle}</span>
              </span>
              {social.url && (
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={ACTION_COPY.open}
                  title={ACTION_COPY.open}
                  className={RECORD_ROW.link}
                >
                  <ExternalIcon className={MEMBER_FILE.socialLink} aria-hidden="true" />
                </a>
              )}
            </div>
          ))}
          <AddRow
            className={MEMBER_FILE.socialAdd}
            label={MEMBER_COPY.socialAdd}
            disabled={!canWrite}
            onClick={() => onOpen(null)}
          />
        </div>
      )}
    </Section>
  )
}
