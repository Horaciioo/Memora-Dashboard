import { BrainMark } from '@/components/elements/display/marks/BrainMark'
import Link from '@/components/elements/navigation/AppLink'
import { ROUTES } from '@/declarations/navigation'
import { APP_CARD_COPY } from '@/declarations/pwa/join'
import { APP_CARD } from '@/declarations/ui/variants'

/**
 * Install invite with missed pushes
 * @return {JSX.Element}
 */

export const AppInstallCard = () => (
  <Link href={ROUTES.intelligenceApp} className={APP_CARD.card}>
    <span className={APP_CARD.wash} aria-hidden="true" />
    <span className={APP_CARD.body}>
      <span className={APP_CARD.title}>{APP_CARD_COPY.title}</span>
      <span className={APP_CARD.lead}>{APP_CARD_COPY.lead}</span>
      <span className={APP_CARD.action}>{APP_CARD_COPY.action}</span>
      <span className={APP_CARD.promise}>{APP_CARD_COPY.promise}</span>
    </span>
    <span className={APP_CARD.phone} aria-hidden="true">
      <span className={APP_CARD.island} />
      {APP_CARD_COPY.pushes.map((push) => (
        <span key={push.text} className={APP_CARD.push}>
          <BrainMark className={APP_CARD.pushMark} />
          <span className={APP_CARD.pushBody}>
            <span className={APP_CARD.pushTime}>{push.time}</span>
            <span className={APP_CARD.pushText}>{push.text}</span>
          </span>
        </span>
      ))}
    </span>
  </Link>
)
