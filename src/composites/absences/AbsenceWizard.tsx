'use client'

import { useMemo, useState } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { Textarea } from '@/components/elements/forms/inputs/Textarea'
import { AbsenceCalendar, type AbsenceSpan } from '@/composites/absences/AbsenceCalendar'
import { AbsenceChoices } from '@/composites/absences/AbsenceChoices'
import { AbsenceTimeline } from '@/composites/absences/AbsenceTimeline'
import { useAbsenceAutopilot } from '@/core/hooks/interaction/state/useAbsenceAutopilot'
import { demoSpan } from '@/core/lib/absences/demo'
import { ABSENCE_KIND_CHOICES, ABSENCE_THEME_CHOICES } from '@/declarations/absences/choices'
import { ABSENCE_COPY, ABSENCE_FIELD_COPY } from '@/declarations/absences/copy'
import type { AbsenceAutopilot } from '@/declarations/absences/demo'
import { FORM_SETTINGS } from '@/declarations/configurations/settings'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { ABSENCE_WIZARD } from '@/declarations/ui/variants'
import type { FieldIssue, FormValues } from '@/types/content/forms'
import { AbsenceThemes } from '@/utils/constants/organisation/workflow'
import type { AbsenceKindName, AbsenceThemeName } from '@/utils/constants/organisation/workflow'
import { cn } from '@/utils/classnames'
import { absenceSentence } from '@/utils/format/domains/absences'
import { countDays } from '@/utils/format/time/dates'

// Steps of a declaration
const STEPS = [
  { number: 1, label: ABSENCE_COPY.stepPeriod, top: 11 },
  { number: 2, label: ABSENCE_COPY.stepKind, top: 30.5 },
  { number: 3, label: ABSENCE_COPY.stepTheme, top: 50 },
  { number: 4, label: ABSENCE_COPY.stepReason, top: 69.5 },
  { number: 5, label: ABSENCE_COPY.stepDone, top: 89 },
] as const

export interface AbsenceWizardProps {
  booked: AbsenceSpan[]
  // Days an absence must exceed to be declared
  thresholdDays: number
  isSaving: boolean
  issues: FieldIssue[]
  onSubmit: (values: FormValues) => Promise<boolean>
  onEdit: () => void
  onClose: () => void
  // Fills the declaration by itself, to show how it is done
  autopilot?: AbsenceAutopilot
}

/**
 * Declaring an absence in five steps drawn as a vertical timeline
 * @param {AbsenceWizardProps} props - Absences in the way
 * @return {JSX.Element}
 */

export const AbsenceWizard = ({
  booked,
  thresholdDays,
  isSaving,
  issues,
  onSubmit,
  onEdit,
  onClose,
  autopilot,
}: AbsenceWizardProps) => {
  const [step, setStep] = useState(1)
  const [start, setStart] = useState<string | null>(null)
  const [end, setEnd] = useState<string | null>(null)
  const [kind, setKind] = useState<AbsenceKindName | null>(null)
  const [theme, setTheme] = useState<AbsenceThemeName | null>(null)
  const [reason, setReason] = useState('')
  const [sentReason, setSentReason] = useState<string | null>(null)

  const Success = ICONS.success
  const Warning = ICONS.warning

  const days = start && end ? countDays(start, end) : 0
  const isShort = Boolean(start && end) && days <= thresholdDays
  const rejection = issues.find((issue) => issue.field === 'dates')?.message
  const canContinue = Boolean(start && end) && !isShort

  const send = async () => {
    if (!start || !end) return

    if (await onSubmit({ dates: [start, end], kind, theme, reason })) {
      setSentReason(reason.trim() || null)
      setStep(STEPS.length)
    }
  }

  // The example's days, picked on the calendar by Memora
  const span = useMemo(
    () => (autopilot ? demoSpan(new Date(), thresholdDays, autopilot) : null),
    [autopilot, thresholdDays]
  )
  useAbsenceAutopilot(autopilot, span, {
    pickStart: (day) => setStart(day),
    pickEnd: (day) => setEnd(day),
    pickKind: setKind,
    pickTheme: setTheme,
    goTo: setStep,
    write: setReason,
    send: () => {
      if (!autopilot || !span) return

      const { kind, theme, reason } = autopilot
      void onSubmit({ dates: [span.start, span.end], kind, theme, reason })
      setSentReason(reason)
      setStep(STEPS.length)
    },
  })

  const current = STEPS[Math.min(step, STEPS.length) - 1]!

  return (
    <section className={ABSENCE_WIZARD.root}>
      <AbsenceTimeline steps={STEPS} step={step} />

      <div className={ABSENCE_WIZARD.stageBox}>
        <span
          className={ABSENCE_WIZARD.tail}
          style={{ top: `${current.top}%` }}
          aria-hidden="true"
        />
        <div key={step} className={ABSENCE_WIZARD.stage}>
          {step === 1 && (
            <>
              <div>
                <h2 className={ABSENCE_WIZARD.stageTitle}>{ABSENCE_COPY.stepPeriod}</h2>
                <p className={ABSENCE_WIZARD.hint}>{ABSENCE_COPY.stepPeriodHint}</p>
              </div>
              <AbsenceCalendar
                focusDay={span?.start}
                start={start}
                end={end}
                booked={booked}
                onChange={(nextStart, nextEnd) => {
                  onEdit()
                  setStart(nextStart)
                  setEnd(nextEnd)
                }}
              />
              <div className={ABSENCE_WIZARD.summary} aria-live="polite">
                {start && end && (
                  <>
                    <p className={ABSENCE_WIZARD.sentence}>{absenceSentence(start, end)}</p>
                    <p className={ABSENCE_WIZARD.duration}>
                      {days === 1
                        ? ABSENCE_COPY.durationOne
                        : ABSENCE_COPY.duration.replace('{days}', String(days))}
                    </p>
                    {(isShort || rejection) && (
                      <p className={ABSENCE_WIZARD.warning}>
                        {isShort
                          ? ABSENCE_COPY.tooShort.replace('{min}', String(thresholdDays + 1))
                          : rejection}
                      </p>
                    )}
                  </>
                )}
              </div>
              <div className={ABSENCE_WIZARD.actions}>
                <Button variant="primary" disabled={!canContinue} onClick={() => setStep(2)}>
                  {ABSENCE_COPY.next}
                </Button>
                <Button variant="ghost" onClick={onClose}>
                  {ABSENCE_COPY.cancelDeclaration}
                </Button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className={ABSENCE_WIZARD.stageTitle}>{ABSENCE_COPY.stepKind}</h2>
              <AbsenceChoices
                label={ABSENCE_COPY.stepKind}
                choices={ABSENCE_KIND_CHOICES}
                picked={kind}
                onPick={(value) => {
                  onEdit()
                  setKind(value)
                }}
              />
              <div className={ABSENCE_WIZARD.actions}>
                <Button variant="primary" disabled={!kind} onClick={() => setStep(3)}>
                  {ABSENCE_COPY.next}
                </Button>
                <Button variant="ghost" onClick={() => setStep(1)}>
                  {ABSENCE_COPY.back}
                </Button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className={ABSENCE_WIZARD.stageTitle}>{ABSENCE_COPY.stepTheme}</h2>
              <AbsenceChoices
                label={ABSENCE_COPY.stepTheme}
                choices={ABSENCE_THEME_CHOICES}
                picked={theme}
                onPick={setTheme}
              />
              <p
                className={cn(
                  ABSENCE_WIZARD.notice,
                  theme !== AbsenceThemes.Christmas && ABSENCE_WIZARD.noticeHidden
                )}
                aria-live="polite"
              >
                <Warning className={ABSENCE_WIZARD.noticeGlyph} aria-hidden="true" />
                {ABSENCE_COPY.christmasNotice}
              </p>
              <div className={ABSENCE_WIZARD.actions}>
                <Button variant="primary" disabled={!theme} onClick={() => setStep(4)}>
                  {ABSENCE_COPY.next}
                </Button>
                <Button variant="ghost" onClick={() => setStep(2)}>
                  {ABSENCE_COPY.back}
                </Button>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h2 className={ABSENCE_WIZARD.stageTitle}>{ABSENCE_COPY.stepReason}</h2>
              <div>
                <label htmlFor="absence-reason" className="sr-only">
                  {ABSENCE_FIELD_COPY.reason}
                </label>
                <Textarea
                  id="absence-reason"
                  rows={6}
                  value={reason}
                  maxLength={FORM_SETTINGS.shortTextMaxLength}
                  className={ABSENCE_WIZARD.placeholder}
                  placeholder={ABSENCE_COPY.reasonPlaceholder}
                  onChange={(event) => setReason(event.target.value)}
                />
              </div>
              <div className={ABSENCE_WIZARD.actions}>
                <Button variant="primary" isLoading={isSaving} onClick={send}>
                  {ABSENCE_COPY.send}
                </Button>
                <Button variant="ghost" disabled={isSaving} onClick={() => setStep(3)}>
                  {ABSENCE_COPY.back}
                </Button>
              </div>
            </>
          )}

          {step === STEPS.length && (
            <div className={ABSENCE_WIZARD.success} aria-live="polite">
              <Success className={ABSENCE_WIZARD.successGlyph} aria-hidden="true" />
              <h2 className={ABSENCE_WIZARD.thanks}>{ABSENCE_COPY.thanks}</h2>
              {sentReason && (
                <div className={ABSENCE_WIZARD.reasonBlock}>
                  <p className={ABSENCE_WIZARD.reasonLabel}>{ABSENCE_COPY.reasonLabel}</p>
                  <p className={ABSENCE_WIZARD.reasonBox}>{sentReason}</p>
                </div>
              )}
              <Button variant="primary" onClick={onClose}>
                {ABSENCE_COPY.finish}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
