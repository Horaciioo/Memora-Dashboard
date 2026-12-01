import { ActionRow } from '@/composites/pwa/join/guide/ios/ActionRow'
import { ShareSheet } from '@/composites/pwa/join/guide/ios/ShareSheet'
import { IOS_LABELS } from '@/declarations/pwa/guides/labels/ios'

const [COPY, FAVOURITE, BOOKMARK] = IOS_LABELS.actions

/**
 * Add to home line
 * @return {JSX.Element}
 */

export const IosShare = () => (
  <ShareSheet>
    <span className="ios-card">
      <ActionRow label={COPY} glyph="copy" />
    </span>
    <span className="ios-card">
      <ActionRow label={FAVOURITE} glyph="star" />
      <ActionRow label={IOS_LABELS.addHome} glyph="plusSquare" isTarget />
    </span>
  </ShareSheet>
)

/**
 * See more line
 * @return {JSX.Element}
 */

export const IosMore = () => (
  <ShareSheet>
    <span className="ios-card">
      <ActionRow label={COPY} glyph="copy" />
      <ActionRow label={BOOKMARK} glyph="book" />
      <ActionRow label={IOS_LABELS.more} glyph="more" isTarget />
    </span>
  </ShareSheet>
)

/**
 * Edit actions line
 * @return {JSX.Element}
 */

export const IosEdit = () => (
  <ShareSheet>
    <span className="ios-card">
      <ActionRow label={FAVOURITE} glyph="star" />
      <ActionRow label={IOS_LABELS.find} glyph="find" />
    </span>
    <span className="ios-card">
      <ActionRow label={IOS_LABELS.edit} glyph="list" isTarget />
    </span>
  </ShareSheet>
)
