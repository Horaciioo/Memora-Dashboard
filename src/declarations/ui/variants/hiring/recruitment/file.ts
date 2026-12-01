import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Head of a session file
 * @type {Record<string, string>}
 */

export const FILE_HEAD = {
  root: 'flex flex-wrap items-start justify-between gap-x-6 gap-y-4',
  lead: 'flex min-w-0 items-center gap-4',
  glyph: 'size-12 shrink-0',
  // Portrait stays in the top bar on a phone
  leadDesktop: 'hidden md:contents',
  body: 'flex min-w-0 flex-col gap-1.5',
  title: 'hidden text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl md:block',
  // Left out on a phone, it only takes room
  meta: 'hidden flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--color-ink-subtle)] md:flex',
  actions: 'flex flex-wrap items-center gap-2',
} as const

/**
 * Boxes of a session overview
 * @type {Record<string, string>}
 */

export const FILE_BOX = {
  stack: 'flex flex-col gap-8',
  box: 'rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface p-4 sm:p-5',
  // Heading, box and the panel beside it
  row: 'grid grid-cols-1 gap-x-6 gap-y-3 lg:grid-cols-[minmax(0,1fr)_16rem]',
  rowTitle: 'lg:col-start-1',
  rowBox: 'min-w-0 lg:col-start-1',
  rowSide: 'flex flex-col lg:col-start-2 lg:row-start-2',
  main: 'min-w-0',
  people: 'grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2',
  person: 'flex flex-col gap-2',
  personTitle: PROPERTY_LABEL,
  personList: 'flex flex-wrap items-center gap-x-4 gap-y-2',
} as const

/**
 * Card scrolling inside the height of its box
 * @type {Record<string, string>}
 */

export const SCROLL_CARD = {
  root: 'relative min-h-40 flex-1',
  frame: 'flex max-h-96 flex-col overflow-hidden lg:absolute lg:inset-0 lg:max-h-none',
  scroll: 'flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-1 py-1',
  title: PROPERTY_LABEL,
  // Content melts away where more lies below
  fade: '[mask-image:linear-gradient(to_bottom,black_calc(100%-3rem),transparent)]',
} as const
