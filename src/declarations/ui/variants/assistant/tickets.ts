/**
 * Ticket starters of Intelligence
 * @type {Record<string, string>}
 */

export const TICKET_STYLES = {
  row: 'flex w-full flex-row flex-wrap items-start justify-center gap-x-10 gap-y-6 pb-3',
  book: 'relative w-36',
  // Paper block peeks under cover
  sheet:
    'pointer-events-none absolute inset-0 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)]',
  sheetNear: 'translate-x-1.5 translate-y-1.5 rotate-2',
  sheetFar: 'translate-x-3 translate-y-3 rotate-4 opacity-60',
  cover:
    'relative flex h-12 w-full cursor-pointer flex-col justify-end overflow-hidden rounded-[var(--radius-xl)] px-3 pb-2 text-left text-base font-extrabold tracking-tight text-[var(--color-on-brand)] shadow-[var(--shadow-md)] transition-transform duration-300 ease-[var(--motion-ease-spring)] hover:-translate-y-1 hover:-rotate-1',
  // Rose for the recap
  coverRecap: 'bg-[image:linear-gradient(135deg,var(--color-brand-300),var(--color-brand-500))]',
  // Sky blue for the absences
  coverAbsence: 'bg-[image:linear-gradient(135deg,var(--color-sky-300),var(--color-sky-500))]',
} as const
