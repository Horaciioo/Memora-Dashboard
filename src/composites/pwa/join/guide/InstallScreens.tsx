import { GUIDE_VIEWS } from '@/composites/pwa/join/guide/views'
import { GUIDE_STYLES } from '@/declarations/ui/variants'
import type { InstallGuide } from '@/types/system/installGuide'

/**
 * Numbered screens under a line
 * @param {InstallGuide} guide - Steps drawn
 * @return {JSX.Element}
 */

export const InstallScreens = ({ guide }: { guide: InstallGuide }) => (
  <ol className={GUIDE_STYLES.list}>
    {guide.screens.map(({ view, caption }, index) => {
      const Screen = GUIDE_VIEWS[view]

      return (
        <li
          key={view}
          className={view.startsWith('desk') ? GUIDE_STYLES.wideStep : GUIDE_STYLES.phoneStep}
        >
          <Screen />
          <span className={GUIDE_STYLES.caption}>
            {guide.screens.length > 1 && (
              <span className={GUIDE_STYLES.number} aria-hidden="true">
                {index + 1}
              </span>
            )}
            {caption}
          </span>
        </li>
      )
    })}
  </ol>
)
