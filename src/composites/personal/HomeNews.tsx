'use client'

import { useSyncExternalStore } from 'react'

import Link from '@/components/elements/navigation/AppLink'

import { useFreshRelease } from '@/core/hooks/data/system/useFreshRelease'
import { CHANGELOG_COPY } from '@/declarations/changelog/copy'
import { changelogPath } from '@/declarations/changelog/versions'
import { PERSONAL_COPY } from '@/declarations/personal/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { HOME_FLOW } from '@/declarations/ui/variants'

/**
 * Latest unread note, one gold line
 * @return {JSX.Element | null}
 */

export const HomeNews = () => {
  const { release, isFresh } = useFreshRelease()

  // Server and hydration render nothing
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  // Gone once read
  if (!isClient || !release || !isFresh) return null

  const StarIcon = ICONS.news

  return (
    <Link href={changelogPath(release.version)} className={HOME_FLOW.news}>
      <span className={HOME_FLOW.newsSheen} aria-hidden="true" />
      <StarIcon className={HOME_FLOW.newsStar} aria-hidden="true" />
      <span className={HOME_FLOW.newsBody}>
        <span className={HOME_FLOW.newsKicker}>{CHANGELOG_COPY.versionLabel(release.version)}</span>
        <span className={HOME_FLOW.newsTitle}>{release.title}</span>
      </span>
      <span className={HOME_FLOW.newsCta}>{PERSONAL_COPY.newsOpen}</span>
    </Link>
  )
}
