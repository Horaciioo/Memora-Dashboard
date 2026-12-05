import { Section } from '@/components/structures/page/Section'
import { LIVE_PLATFORM_REGISTRY } from '@/declarations/lives/registries'
import { MEMBER_COPY } from '@/declarations/members/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { HOME_STYLES, RECORD_CARDS } from '@/declarations/ui/variants'
import type { ModeratingNowView } from '@/types/live/moderation'

/**
 * Line naming the moderated live
 * @param {ModeratingNowView} live - Live moderated
 * @return {JSX.Element}
 */

export const ModeratingNow = ({ live }: { live: ModeratingNowView }) => {
  const Logo = ICONS[LIVE_PLATFORM_REGISTRY.get(live.platform).icon]

  return (
    <Section raised>
      <p className={HOME_STYLES.line}>
        <span className={RECORD_CARDS.lead}>{MEMBER_COPY.moderatingNow}</span>
        <Logo className={RECORD_CARDS.glyph} aria-hidden="true" />
        <span className={RECORD_CARDS.title}>{live.title}</span>
      </p>
    </Section>
  )
}
