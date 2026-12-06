'use client'

/* eslint-disable @next/next/no-img-element */

import type { ReactNode } from 'react'
import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { CREATOR_BOX } from '@/declarations/ui/blocks'
import { BLURRED_BACKDROP, LIVE_STAGE } from '@/declarations/ui/variants'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { cn } from '@/utils/classnames'

// Creator box input
export interface CreatorBoxProps {
  title: string
  subtitle?: string
  avatarName?: string
  avatarUrl?: string | null
  bannerUrl?: string | null
  isExpanded?: boolean
  className?: string
  onClick: () => void
  children?: ReactNode
}

/**
 * Shared creator backdrop box
 * @param {CreatorBoxProps} props - Box content & action
 * @return {JSX.Element}
 */

export const CreatorBox = ({
  title,
  subtitle,
  avatarName,
  avatarUrl,
  bannerUrl,
  isExpanded,
  className,
  onClick,
  children,
}: CreatorBoxProps) => {
  const expandable = children !== undefined
  const Chevron = ICONS.expand
  const backdrop = bannerUrl ?? avatarUrl

  return (
    <div className={cn(CREATOR_BOX.root, className)}>
      <button
        type="button"
        aria-expanded={expandable ? isExpanded : undefined}
        onClick={onClick}
        className={CREATOR_BOX.banner}
      >
        {backdrop && <img src={backdrop} alt="" loading="lazy" className={BLURRED_BACKDROP} />}
        <span className={LIVE_STAGE.wash} aria-hidden="true" />
        <Avatar
          name={avatarName ?? title}
          src={avatarUrl}
          size="md"
          className={CREATOR_BOX.portrait}
        />
        <span className={CREATOR_BOX.identity}>
          <span className={CREATOR_BOX.name}>{title}</span>
          {subtitle && <span className={CREATOR_BOX.subtitle}>{subtitle}</span>}
        </span>
        {expandable && (
          <Chevron
            className={cn(CREATOR_BOX.chevron, isExpanded && CREATOR_BOX.chevronOpen)}
            aria-hidden="true"
          />
        )}
      </button>
      {expandable && (
        <div
          className={isExpanded ? CREATOR_BOX.foldOpen : CREATOR_BOX.fold}
          aria-hidden={!isExpanded}
          inert={!isExpanded}
        >
          <div className={CREATOR_BOX.foldClip}>
            <div className={isExpanded ? CREATOR_BOX.boxOpen : CREATOR_BOX.box}>{children}</div>
          </div>
        </div>
      )}
    </div>
  )
}
