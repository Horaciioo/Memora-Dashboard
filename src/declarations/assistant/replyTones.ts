import type { ButtonVariant } from '@/declarations/ui/variants'
import type { ReplyTone } from '@/types/organisation/replyTone'

/**
 * Central button of each nature
 * @type {Record<ReplyTone, ButtonVariant>}
 */

export const REPLY_VARIANTS: Record<ReplyTone, ButtonVariant> = {
  success: 'success',
  danger: 'danger',
  main: 'primary',
  // Postponing needs no box
  quiet: 'ghost',
}

/**
 * Nature read from stored value
 * @type {Readonly<Record<string, ReplyTone>>}
 */

export const REPLY_TONES: Readonly<Record<string, ReplyTone>> = {
  yes: 'success',
  go: 'success',
  publish: 'success',
  attended: 'success',
  no: 'danger',
  delete: 'danger',
  later: 'quiet',
  skip: 'quiet',
  stop: 'quiet',
  back: 'quiet',
  done: 'quiet',
  nothing: 'quiet',
  none: 'quiet',
}
